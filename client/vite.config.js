import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function dynamicSitemapPlugin() {
  return {
    name: 'arastu-dynamic-sitemap',
    async writeBundle(options) {
      // On Vercel, /sitemap.xml is routed dynamically to the Express service
      if (process.env.VERCEL === '1') {
        return;
      }

      const outDir = options.dir || 'dist';
      const siteUrl = (process.env.VITE_SITE_URL || 'https://arastulaw.com').replace(/\/+$/, '');
      const apiBase = (process.env.VITE_API_URL || 'http://127.0.0.1:5001/api').replace(/\/+$/, '');
      const backendOrigin = apiBase.replace(/\/api$/, '');

      try {
        const response = await fetch(`${backendOrigin}/sitemap.xml`);
        if (response.ok) {
          const xml = await response.text();
          if (xml.includes('<urlset')) {
            writeFileSync(resolve(outDir, 'sitemap.xml'), xml, 'utf-8');
            return;
          }
        }
      } catch {
        // Fallback when backend is offline during build
      }

      const today = new Date().toISOString();
      const routes = [
        { path: '/', priority: '1.0', changefreq: 'weekly' },
        { path: '/about', priority: '0.8', changefreq: 'monthly' },
        { path: '/blog', priority: '0.9', changefreq: 'daily' },
        { path: '/internship', priority: '0.8', changefreq: 'monthly' },
        { path: '/contact', priority: '0.7', changefreq: 'monthly' },
        { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
      ];
      const urlNodes = routes
        .map(
          (r) => `  <url>
    <loc>${siteUrl}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
        )
        .join('\n');

      const fallbackXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
      writeFileSync(resolve(outDir, 'sitemap.xml'), fallbackXml, 'utf-8');
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), dynamicSitemapPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/sitemap.xml': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
});
