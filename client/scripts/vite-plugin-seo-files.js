/**
 * Generates sitemap.xml and robots.txt at build time from the public routes,
 * and injects VITE_SITE_URL into index.html (canonical + Open Graph URLs).
 */
const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/our-coffee', priority: '0.9', changefreq: 'weekly' },
  { path: '/experience-center', priority: '0.9', changefreq: 'weekly' },
  { path: '/gallery', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
];

export default function seoFiles({ siteUrl }) {
  const origin = siteUrl.replace(/\/$/, '');
  return {
    name: 'cafe-milano-seo-files',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = ROUTES.map(
        (r) => `  <url>\n    <loc>${origin}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
      ).join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${origin}/sitemap.xml\n`,
      });
    },
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', origin);
    },
  };
}
