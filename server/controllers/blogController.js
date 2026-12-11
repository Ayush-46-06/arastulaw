import slugify from 'slugify';
import sanitizeHtml from 'sanitize-html';
import { Blog, BLOG_CATEGORIES } from '../models/Blog.js';
import { AppError, asyncHandler } from '../middleware/errorMiddleware.js';
import {
  uploadImageBuffer,
  deleteCloudinaryImage,
} from '../services/cloudinaryService.js';

function sanitizeBlogContent(rawHtml) {
  return sanitizeHtml(String(rawHtml || ''), {
    allowedTags: [
      'h1',
      'h2',
      'h3',
      'h4',
      'p',
      'br',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'blockquote',
      'ul',
      'ol',
      'li',
      'a',
      'img',
      'hr',
      'code',
      'pre',
      'figure',
      'figcaption',
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'class'],
      '*': ['class'],
    },
    allowedSchemes: ['http', 'https'],
    allowedSchemesByTag: {
      img: ['https', 'http'],
      a: ['https', 'http', 'mailto'],
    },
    transformTags: {
      a: sanitizeHtml.simpleTransform('a', {
        target: '_blank',
        rel: 'noopener noreferrer',
      }),
    },
  });
}

function computeReadTime(html) {
  const plainText = String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;
  return Math.max(1, Math.ceil(wordCount / 200));
}

async function generateUniqueSlug(title, excludeId = null) {
  const baseSlug = slugify(title, { lower: true, strict: true }) || 'article';
  let candidate = baseSlug;
  let suffix = 1;

  while (true) {
    const query = excludeId
      ? { slug: candidate, _id: { $ne: excludeId } }
      : { slug: candidate };
    const exists = await Blog.exists(query);
    if (!exists) return candidate;
    suffix += 1;
    candidate = `${baseSlug}-${suffix}`;
  }
}

function parseListField(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(raw)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseJsonField(value, fallback = null) {
  if (!value) return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export const getPublishedBlogs = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(24, Math.max(1, Number.parseInt(req.query.limit, 10) || 9));
  const category = req.query.category ? String(req.query.category).trim() : '';
  const search = req.query.q ? String(req.query.q).trim().slice(0, 100) : '';

  const filter = { status: 'published' };
  if (category && category !== 'All' && BLOG_CATEGORIES.includes(category)) {
    filter.category = category;
  }

  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    filter.$or = [
      { title: regex },
      { excerpt: regex },
      { tags: regex },
      { seoKeywords: regex },
      { author: regex },
      { category: regex },
    ];
  }

  const [blogs, total, latestBlogs] = await Promise.all([
    Blog.find(filter)
      .select('-content')
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Blog.countDocuments(filter),
    Blog.find({ status: 'published' })
      .select('title slug category coverImage publishedAt createdAt readTimeMinutes author')
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(4)
      .lean(),
  ]);

  res.json({
    success: true,
    blogs,
    latestBlogs,
    categories: BLOG_CATEGORIES,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});

export const getBlogBySlug = asyncHandler(async (req, res) => {
  const slug = String(req.params.slug || '').trim().toLowerCase();
  const blog = await Blog.findOne({
    slug,
    status: 'published',
  }).lean();

  if (!blog) {
    throw new AppError('Article not found.', 404);
  }

  // Prioritize similar blogs matching the same category or overlapping tags
  const similarityConditions = [{ category: blog.category }];
  if (blog.tags?.length) {
    similarityConditions.push({ tags: { $in: blog.tags } });
  }

  const similarCandidates = await Blog.find({
    _id: { $ne: blog._id },
    status: 'published',
    $or: similarityConditions,
  })
    .select('-content')
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(6)
    .lean();

  // Rank candidates sharing both category + tags ahead of single-signal matches
  const blogTags = new Set((blog.tags || []).map((t) => t.toLowerCase()));
  const rankedSimilar = similarCandidates
    .map((candidate) => {
      const sameCategory = candidate.category === blog.category ? 2 : 0;
      const sharedTags = (candidate.tags || []).filter((t) =>
        blogTags.has(t.toLowerCase())
      ).length;
      return { candidate, score: sameCategory + sharedTags };
    })
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.candidate);

  // Fetch recent articles across the firm
  const latestPool = await Blog.find({
    _id: { $ne: blog._id },
    status: 'published',
  })
    .select('-content')
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(8)
    .lean();

  const similar = [...rankedSimilar.slice(0, 3)];
  const similarIds = new Set(similar.map((item) => String(item._id)));

  // Top up similar recommendations up to 3 if the current category has fewer posts
  for (const candidate of latestPool) {
    if (similar.length >= 3) break;
    if (!similarIds.has(String(candidate._id))) {
      similar.push(candidate);
      similarIds.add(String(candidate._id));
    }
  }

  const distinctLatest = latestPool.filter((item) => !similarIds.has(String(item._id)));
  const latest = (distinctLatest.length > 0 ? distinctLatest : latestPool).slice(0, 3);

  res.json({
    success: true,
    blog,
    similar,
    latest,
    related: similar,
  });
});

export const getAllBlogsAdmin = asyncHandler(async (_req, res) => {
  const blogs = await Blog.find()
    .select('-content')
    .sort({ updatedAt: -1 })
    .lean();

  res.json({
    success: true,
    blogs,
    categories: BLOG_CATEGORIES,
  });
});

export const getBlogByIdAdmin = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id).lean();
  if (!blog) {
    throw new AppError('Blog post not found.', 404);
  }
  res.json({ success: true, blog });
});

export const uploadInlineOrCoverImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('Please select an image file to upload.', 400);
  }
  const uploaded = await uploadImageBuffer(req.file.buffer);
  res.status(201).json({
    success: true,
    image: uploaded,
  });
});

export const createBlog = asyncHandler(async (req, res) => {
  const {
    title,
    excerpt,
    content,
    category,
    tags,
    author,
    status,
    coverImageAlt,
    metaTitle,
    metaDescription,
    seoKeywords,
  } = req.body;

  if (!title || !excerpt || !content) {
    throw new AppError('Title, excerpt, and article content are required.', 400);
  }

  let coverImage = parseJsonField(req.body.coverImage, null);
  if (req.file) {
    const uploaded = await uploadImageBuffer(req.file.buffer);
    coverImage = {
      url: uploaded.url,
      publicId: uploaded.publicId,
      alt: coverImageAlt || title,
    };
  } else if (coverImage?.url) {
    coverImage = {
      url: String(coverImage.url).trim(),
      publicId: String(coverImage.publicId || '').trim(),
      alt: coverImageAlt || coverImage.alt || title,
    };
  }

  const sanitizedContent = sanitizeBlogContent(content);
  const inlineImages = parseJsonField(req.body.inlineImages, []) || [];
  const nextStatus = status === 'draft' ? 'draft' : 'published';
  const slug = await generateUniqueSlug(title);

  const blog = await Blog.create({
    title: String(title).trim(),
    slug,
    excerpt: String(excerpt).trim(),
    content: sanitizedContent,
    coverImage,
    inlineImages,
    category: BLOG_CATEGORIES.includes(category) ? category : 'Legal Updates',
    tags: parseListField(tags),
    metaTitle: metaTitle ? String(metaTitle).trim().slice(0, 100) : '',
    metaDescription: metaDescription ? String(metaDescription).trim().slice(0, 260) : '',
    seoKeywords: parseListField(seoKeywords),
    author: author ? String(author).trim() : 'Arastu Law Editorial',
    readTimeMinutes: computeReadTime(sanitizedContent),
    status: nextStatus,
    publishedAt: nextStatus === 'published' ? new Date() : null,
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    blog,
  });
});

export const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    throw new AppError('Blog post not found.', 404);
  }

  const {
    title,
    excerpt,
    content,
    category,
    tags,
    author,
    status,
    coverImageAlt,
    removeCoverImage,
    metaTitle,
    metaDescription,
    seoKeywords,
  } = req.body;

  const previousCoverPublicId = blog.coverImage?.publicId || '';
  let nextCoverImage = blog.coverImage;

  if (req.file) {
    const uploaded = await uploadImageBuffer(req.file.buffer);
    nextCoverImage = {
      url: uploaded.url,
      publicId: uploaded.publicId,
      alt: coverImageAlt || title || blog.title,
    };
    if (previousCoverPublicId && previousCoverPublicId !== uploaded.publicId) {
      await deleteCloudinaryImage(previousCoverPublicId);
    }
  } else if (removeCoverImage === 'true' || removeCoverImage === true) {
    if (previousCoverPublicId) {
      await deleteCloudinaryImage(previousCoverPublicId);
    }
    nextCoverImage = null;
  } else if (req.body.coverImage) {
    const parsed = parseJsonField(req.body.coverImage, null);
    if (parsed?.url) {
      if (previousCoverPublicId && parsed.publicId !== previousCoverPublicId) {
        await deleteCloudinaryImage(previousCoverPublicId);
      }
      nextCoverImage = {
        url: String(parsed.url).trim(),
        publicId: String(parsed.publicId || '').trim(),
        alt: coverImageAlt || parsed.alt || title || blog.title,
      };
    }
  } else if (nextCoverImage && coverImageAlt !== undefined) {
    nextCoverImage = {
      url: nextCoverImage.url,
      publicId: nextCoverImage.publicId,
      alt: coverImageAlt,
    };
  }

  if (title && String(title).trim() !== blog.title) {
    blog.title = String(title).trim();
    blog.slug = await generateUniqueSlug(blog.title, blog._id);
  }
  if (excerpt !== undefined) blog.excerpt = String(excerpt).trim();
  if (content !== undefined) {
    blog.content = sanitizeBlogContent(content);
    blog.readTimeMinutes = computeReadTime(blog.content);
  }
  if (category && BLOG_CATEGORIES.includes(category)) {
    blog.category = category;
  }
  if (tags !== undefined) blog.tags = parseListField(tags);
  if (metaTitle !== undefined) blog.metaTitle = String(metaTitle).trim().slice(0, 100);
  if (metaDescription !== undefined) {
    blog.metaDescription = String(metaDescription).trim().slice(0, 260);
  }
  if (seoKeywords !== undefined) blog.seoKeywords = parseListField(seoKeywords);
  if (author !== undefined) {
    blog.author = String(author).trim() || 'Arastu Law Editorial';
  }
  if (req.body.inlineImages !== undefined) {
    const incomingInline = parseJsonField(req.body.inlineImages, []) || [];
    const incomingIds = new Set(incomingInline.map((img) => img.publicId).filter(Boolean));
    for (const oldImg of blog.inlineImages || []) {
      if (oldImg.publicId && !incomingIds.has(oldImg.publicId)) {
        await deleteCloudinaryImage(oldImg.publicId);
      }
    }
    blog.inlineImages = incomingInline;
  }

  blog.coverImage = nextCoverImage;

  if (status === 'draft' || status === 'published') {
    blog.status = status;
    if (status === 'published' && !blog.publishedAt) {
      blog.publishedAt = new Date();
    }
  }

  await blog.save();
  res.json({ success: true, blog });
});

export const toggleBlogStatus = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    throw new AppError('Blog post not found.', 404);
  }

  blog.status = blog.status === 'published' ? 'draft' : 'published';
  if (blog.status === 'published' && !blog.publishedAt) {
    blog.publishedAt = new Date();
  }
  await blog.save();

  res.json({ success: true, blog });
});

export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    throw new AppError('Blog post not found.', 404);
  }

  if (blog.coverImage?.publicId) {
    await deleteCloudinaryImage(blog.coverImage.publicId);
  }
  for (const inlineImg of blog.inlineImages || []) {
    if (inlineImg.publicId) {
      await deleteCloudinaryImage(inlineImg.publicId);
    }
  }

  await blog.deleteOne();
  res.json({ success: true, message: 'Blog post deleted.' });
});
