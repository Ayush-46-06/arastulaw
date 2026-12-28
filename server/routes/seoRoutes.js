import { Router } from 'express';
import { Blog } from '../models/Blog.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

const router = Router();

function getSiteOrigin(req) {
  const configured = (process.env.SITE_URL || process.env.CLIENT_URL || '')
    .split(',')[0]
    .trim()
    .replace(/\/+$/, '');
  if (configured) return configured;
  return `${req.protocol}://${req.get('host')}`;
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

router.get('/robots.txt', (req, res) => {
  const origin = getSiteOrigin(req);
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /admin/*',
      'Disallow: /api/',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
    ].join('\n')
  );
});

const handleSitemap = asyncHandler(async (req, res) => {
  const origin = getSiteOrigin(req);
  const nowIso = new Date().toISOString();

  const staticPaths = [
    { loc: '/', priority: '1.0', changefreq: 'weekly' },
    { loc: '/about', priority: '0.8', changefreq: 'monthly' },
    { loc: '/blog', priority: '0.9', changefreq: 'daily' },
    { loc: '/internship', priority: '0.8', changefreq: 'monthly' },
    { loc: '/contact', priority: '0.7', changefreq: 'monthly' },
    { loc: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
  ];

  const blogs = await Blog.find({ status: 'published' })
    .select('slug title coverImage updatedAt publishedAt')
    .sort({ publishedAt: -1 })
    .lean();

  const staticUrls = staticPaths
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(`${origin}${entry.loc}`)}</loc>
    <lastmod>${nowIso}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const blogUrls = blogs
    .map((post) => {
      const lastMod = (post.updatedAt || post.publishedAt || new Date()).toISOString();
      const imageBlock = post.coverImage?.url
        ? `\n    <image:image>
      <image:loc>${escapeXml(post.coverImage.url)}</image:loc>
      <image:title>${escapeXml(post.coverImage.alt || post.title || 'Arastu Law Article')}</image:title>
    </image:image>`
        : '';

      return `  <url>
    <loc>${escapeXml(`${origin}/blog/${post.slug}`)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>${imageBlock}
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticUrls}
${blogUrls}
</urlset>`;

  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.type('application/xml').send(xml);
});

router.get('/sitemap.xml', handleSitemap);
router.get('/api/sitemap.xml', handleSitemap);

export default router;
