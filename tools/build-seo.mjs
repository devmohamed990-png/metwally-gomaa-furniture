// Generates robots.txt and sitemap.xml from js/config.js + js/data/products.js.
// Run: npm run build:seo   (sitemap.xml needs CONFIG.siteUrl to be set)
import { writeFileSync, rmSync, existsSync } from 'node:fs';
import { CONFIG } from '../js/config.js';
import { PRODUCTS } from '../js/data/products.js';

const raw = process.env.SITE_URL || CONFIG.siteUrl; // SITE_URL env var overrides config
const site = raw ? raw.replace(/\/$/, '') : null;

writeFileSync('robots.txt', `User-agent: *\nAllow: /\nDisallow: /tools/\nDisallow: /node_modules/\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`);
console.log('Wrote robots.txt');

if (!site) {
  if (existsSync('sitemap.xml')) rmSync('sitemap.xml');
  console.log('CONFIG.siteUrl is null — skipped sitemap.xml (set it after deployment and re-run).');
} else {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [
    ['', '1.0', 'weekly'],
    ['products.html', '0.9', 'weekly'],
    ['about.html', '0.6', 'monthly'],
    ['contact.html', '0.7', 'monthly'],
    ...PRODUCTS.filter((p) => p.visible !== false).map((p) => [`product-details.html?product=${encodeURIComponent(p.slug)}`, '0.8', 'monthly']),
  ];
  const xmlEsc = (s) => s.replace(/&/g, '&amp;');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([path, priority, freq]) => `  <url><loc>${xmlEsc(`${site}/${path}`)}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`).join('\n')}
</urlset>
`;
  writeFileSync('sitemap.xml', xml);
  console.log(`Wrote sitemap.xml (${pages.length} URLs)`);
}
