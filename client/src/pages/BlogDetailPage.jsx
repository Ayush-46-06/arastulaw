import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ListTree,
  Printer,
  Share2,
  Tag,
  Type,
  User,
} from 'lucide-react';
import { api } from '../api/client';
import { SITE_CONFIG } from '../data/siteConfig';
import BlogCard from '../components/blog/BlogCard';
import ShareButtons from '../components/blog/ShareButtons';
import Loader from '../components/common/Loader';
import AlertBanner from '../components/common/AlertBanner';
import Reveal from '../components/common/Reveal';
import SeoHead from '../components/common/SeoHead';

function formatDate(dateValue) {
  if (!dateValue) return '';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function slugifyHeading(text, index) {
  const base = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
  return base ? `${base}-${index}` : `section-${index}`;
}

/**
 * Extract H2/H3 table of contents and inject matching anchor IDs into sanitized HTML.
 */
function buildArticleWithToc(rawHtml) {
  if (!rawHtml || typeof DOMParser === 'undefined') {
    return { html: rawHtml || '', headings: [] };
  }

  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  const headingNodes = Array.from(doc.body.querySelectorAll('h2, h3'));
  const headings = headingNodes
    .map((node, index) => {
      const text = (node.textContent || '').trim();
      if (!text) return null;
      const id = node.id || slugifyHeading(text, index + 1);
      node.id = id;
      node.classList.add('scroll-mt-28');
      return {
        id,
        text,
        level: node.tagName.toLowerCase(),
      };
    })
    .filter(Boolean);

  return {
    html: doc.body.innerHTML,
    headings,
  };
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    let active = true;
    window.scrollTo({ top: 0, behavior: 'auto' });

    async function fetchArticle() {
      setLoading(true);
      setError('');
      try {
        const { data } = await api.get(`/blogs/${slug}`);
        if (!active) return;
        setBlog(data.blog);
        setSimilar(data.similar || data.related || []);
        setLatest(data.latest || []);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchArticle();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    function handleScroll() {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(
        Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100))
      );
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parsedContent = useMemo(
    () => buildArticleWithToc(blog?.content || ''),
    [blog?.content]
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20">
        <Loader label="Loading article..." />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 space-y-6">
        <SeoHead title="Article Not Found" noindex />
        <AlertBanner type="error" message={error || 'Article not found.'} />
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#1B2B48] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const articleUrl = `${origin}/blog/${blog.slug}`;
  const seoTitle = blog.metaTitle || blog.title;
  const seoDescription = blog.metaDescription || blog.excerpt;
  const seoKeywords =
    blog.seoKeywords?.length > 0
      ? blog.seoKeywords
      : [...(blog.tags || []), blog.category, 'Arastu Law', 'Indian Law'];

  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: blog.title,
        description: seoDescription,
        image: blog.coverImage?.url ? [blog.coverImage.url] : undefined,
        datePublished: blog.publishedAt || blog.createdAt,
        dateModified: blog.updatedAt || blog.publishedAt || blog.createdAt,
        author: {
          '@type': 'Person',
          name: blog.author || 'Arastu Law Editorial',
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.legalName,
        },
        articleSection: blog.category,
        keywords: seoKeywords.join(', '),
        mainEntityOfPage: articleUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
          { '@type': 'ListItem', position: 3, name: blog.title, item: articleUrl },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-up">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        canonicalPath={`/blog/${blog.slug}`}
        image={blog.coverImage?.url}
        type="article"
        publishedTime={blog.publishedAt || blog.createdAt}
        modifiedTime={blog.updatedAt || blog.publishedAt || blog.createdAt}
        section={blog.category}
        author={blog.author || 'Arastu Law Editorial'}
        structuredData={articleStructuredData}
      />

      {/* Top reading progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-14 sm:top-[74px] lg:top-[107px] left-0 z-30 h-[3px] bg-[#9A7B4F] transition-[width] duration-150 print:hidden"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#64748B] print:hidden"
      >
        <Link to="/" className="hover:text-[#1B2B48]">
          Home
        </Link>
        <span>/</span>
        <Link to="/blog" className="hover:text-[#1B2B48]">
          Blog
        </Link>
        <span>/</span>
        <Link
          to={`/blog?category=${encodeURIComponent(blog.category)}`}
          className="text-[#9A7B4F] hover:underline"
        >
          {blog.category}
        </Link>
      </nav>

      {/* Main Reading Grid: Article Body (left 8 cols) + Sticky Reader Sidebar (right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-8 min-w-0">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mb-4">
              <Link
                to={`/blog?category=${encodeURIComponent(blog.category)}`}
                className="rounded-full bg-white border border-[#E2E8F0] px-3 py-1 font-medium text-[#9A7B4F] hover:border-[#9A7B4F] transition-colors"
              >
                {blog.category}
              </Link>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(blog.publishedAt || blog.createdAt)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {blog.readTimeMinutes || 3} min read
              </span>
            </div>

            <h1 className="font-serif-brand text-[28px] sm:text-4xl lg:text-5xl font-semibold text-[#1B2B48] leading-tight">
              {blog.title}
            </h1>

            <p className="mt-4 text-[15px] sm:text-lg text-[#5A6577] leading-relaxed prose-mobile-justify">
              {blog.excerpt}
            </p>

            {/* Author + Quick Share & Reading Tools Bar */}
            <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#1B2B48]">
                <div className="h-8 w-8 rounded-full bg-[#1B2B48]/10 text-[#1B2B48] flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <span>By {blog.author || 'Arastu Law Editorial'}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => setLargeText((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11.5px] sm:text-xs font-medium transition-colors cursor-pointer ${largeText
                      ? 'bg-[#1B2B48] text-white border-[#1B2B48]'
                      : 'bg-white text-[#2C3545] border-[#E2E8F0] hover:border-[#1B2B48]'
                    }`}
                  title="Toggle comfortable reading font size"
                >
                  <Type className="h-3.5 w-3.5" />
                  {largeText ? 'Standard Text' : 'Larger Text'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11.5px] sm:text-xs font-medium text-[#2C3545] hover:border-[#1B2B48] transition-colors cursor-pointer"
                  title="Print or save article as PDF"
                >
                  <Printer className="h-3.5 w-3.5 text-[#9A7B4F]" />
                  Print / PDF
                </button>
              </div>
            </div>
          </header>

          {blog.coverImage?.url && (
            <figure className="mt-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
              <img
                src={blog.coverImage.url}
                alt={blog.coverImage.alt || blog.title}
                className="w-full max-h-[500px] object-cover"
              />
            </figure>
          )}

          {/* Article Prose */}
          <div className="mt-8 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-10 shadow-xs">
            <div
              className={`prose prose-slate max-w-none prose-headings:font-serif-brand prose-headings:text-[#1B2B48] prose-a:text-[#1B2B48] prose-p:text-justify prose-li:text-justify hyphens-auto prose-img:rounded-xl prose-img:border prose-img:border-[#E2E8F0] ${largeText ? 'prose-base sm:prose-lg' : 'prose-sm sm:prose-base'
                }`}
              dangerouslySetInnerHTML={{ __html: parsedContent.html }}
            />

            {blog.tags?.length > 0 && (
              <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2">
                <Tag className="h-4 w-4 text-[#9A7B4F] mr-1" />
                {blog.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/blog?q=${encodeURIComponent(tag)}`}
                    className="rounded-full bg-[#FAF9F6] border border-[#E2E8F0] px-3 py-1 text-xs text-[#2C3545] hover:border-[#9A7B4F] transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Share Box */}
          <div className="mt-8 rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                Share This Article
              </p>
              <p className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-0.5">
                Found this legal insight useful?
              </p>
            </div>
            <ShareButtons title={blog.title} url={articleUrl} />
          </div>

          <div className="mt-6 rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] p-5 text-xs text-[#64748B] leading-relaxed prose-mobile-justify">
            <strong className="text-[#1B2B48]">Disclaimer:</strong> This article is published
            strictly for general informational and educational purposes and does not constitute
            legal advice or solicitation.
          </div>
        </div>

        {/* Sticky Reading Sidebar  Visible While Reading */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-32 print:hidden">
          {/* Table of Contents (auto-extracted when headings exist) */}
          {parsedContent.headings.length > 0 && (
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A7B4F] mb-3">
                <ListTree className="h-4 w-4" />
                <span>In This Article</span>
              </div>
              <ul className="space-y-2 text-sm">
                {parsedContent.headings.map((item) => (
                  <li
                    key={item.id}
                    className={item.level === 'h3' ? 'pl-4' : ''}
                  >
                    <a
                      href={`#${item.id}`}
                      className="block text-[#5A6577] hover:text-[#1B2B48] hover:translate-x-0.5 transition-all leading-snug"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Share Sidebar Card */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
              <Share2 className="h-4 w-4" />
              <span>Share Article</span>
            </div>
            <p className="mt-1.5 text-xs text-[#5A6577] mb-4">
              Share this post directly on WhatsApp, LinkedIn, X, Email, or copy the link.
            </p>
            <ShareButtons title={blog.title} url={articleUrl} />
          </div>

          {/* Similar Blogs Sidebar Card (desktop sticky; mobile displays full cards below) */}
          {similar.length > 0 && (
            <div className="hidden lg:block rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                Keep Reading
              </p>
              <h2 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1 mb-4">
                Similar Articles
              </h2>
              <ul className="divide-y divide-[#F1F5F9]">
                {similar.map((item) => (
                  <li key={item._id} className="py-3.5 first:pt-0 last:pb-0">
                    <Link
                      to={`/blog/${item.slug}`}
                      className="group flex items-start gap-3"
                    >
                      {item.coverImage?.url ? (
                        <img
                          src={item.coverImage.url}
                          alt={item.coverImage.alt || item.title}
                          className="h-14 w-16 rounded-md object-cover border border-[#E2E8F0] shrink-0"
                          loading="lazy"
                        />
                      ) : (
                        <div className="h-14 w-16 rounded-md bg-[#FAF9F6] border border-[#E2E8F0] flex items-center justify-center shrink-0 text-[#9A7B4F]">
                          <BookOpen className="h-4 w-4" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <span className="text-[11px] font-medium text-[#9A7B4F]">
                          {item.category}
                        </span>
                        <p className="text-sm font-medium text-[#1B2B48] group-hover:text-[#9A7B4F] transition-colors line-clamp-2 leading-snug">
                          {item.title}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Latest Articles Sidebar Card (desktop sticky; mobile displays full cards below) */}
          {latest.length > 0 && (
            <div className="hidden lg:block rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-xs">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
                Fresh Updates
              </p>
              <h2 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1 mb-4">
                Latest Articles
              </h2>
              <ul className="space-y-3">
                {latest.map((item) => (
                  <li key={item._id}>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="group block text-sm font-medium text-[#1B2B48] hover:text-[#9A7B4F] transition-colors leading-snug"
                    >
                      {item.title}
                      <span className="block text-[11px] font-normal text-[#64748B] mt-0.5">
                        {item.category} &middot; {item.readTimeMinutes || 3} min read
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Practice Inquiry Box */}
          <div className="rounded-2xl bg-[#FAF9F6] border border-[#E2E8F0] p-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B4F]">
              Arastu Law Desk
            </p>
            <h3 className="font-serif-brand text-2xl font-semibold text-[#1B2B48] mt-1">
              Questions on {blog.category}?
            </h3>
            <p className="mt-2 text-xs text-[#5A6577] leading-relaxed">
              Reach out to our New Delhi legal team for general inquiries or to schedule a
              consultation.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1B2B48] px-4 py-2 text-xs font-medium text-white hover:bg-[#121E33] transition-colors"
            >
              Contact Arastu Law <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Bottom Full-Width Similar Blogs Grid */}
      {similar.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E2E8F0] print:hidden">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B4F]">
                  Related Reading
                </p>
                <h2 className="font-serif-brand text-[25px] sm:text-3xl font-semibold text-[#1B2B48] mt-1">
                  Similar Articles
                </h2>
              </div>
              <Link
                to={`/blog?category=${encodeURIComponent(blog.category)}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2B48] hover:text-[#9A7B4F]"
              >
                Explore {blog.category} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similar.map((post, idx) => (
              <Reveal key={post._id} delay={idx * 70}>
                <BlogCard blog={post} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Full-Width Latest Articles Grid */}
      {latest.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E2E8F0] print:hidden">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7B4F]">
                  Fresh Off the Desk
                </p>
                <h2 className="font-serif-brand text-[25px] sm:text-3xl font-semibold text-[#1B2B48] mt-1">
                  Latest Legal Insights
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2B48] hover:text-[#9A7B4F]"
              >
                All Articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latest.map((post, idx) => (
              <Reveal key={post._id} delay={idx * 70}>
                <BlogCard blog={post} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
