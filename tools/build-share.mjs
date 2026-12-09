// Per-product share pages so WhatsApp shows the PRODUCT PHOTO as a link preview.
//
// WhatsApp can't attach images through wa.me links — only text. But when the
// message contains a link, WhatsApp fetches that page's Open Graph tags and shows
// its og:image as a preview card. WhatsApp doesn't run JavaScript, so each
// product gets a tiny static page with its own og:image that then redirects to
// the real product page:
//
//   p/<slug>.html                      → OG tags + redirect to product-details.html?product=<slug>
//   assets/images/share/<slug>.jpg     → 1200×630 JPEG preview (WhatsApp-friendly, < 300 KB)
//
// og:image must be an ABSOLUTE URL, so set CONFIG.siteUrl (or SITE_URL env var)
// before deploying and re-run: npm run build:share
import { mkdirSync, writeFileSync, existsSync, readdirSync, rmSync } from 'node:fs';
import sharp from 'sharp';
import { CONFIG } from '../js/config.js';
import { PRODUCTS } from '../js/data/products.js';

const raw = process.env.SITE_URL || CONFIG.siteUrl;
const site = raw ? raw.replace(/\/$/, '') : null;
const abs = (p) => (site ? `${site}/${p}` : `../${p}`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

mkdirSync('p', { recursive: true });
mkdirSync('assets/images/share', { recursive: true });
const keep = new Set();

for (const p of PRODUCTS) {
  if (p.visible === false) continue;
  const src = `assets/images/products/${p.slug}-1.webp`;
  const jpg = `assets/images/share/${p.slug}.jpg`;
  if (!existsSync(src)) { console.warn(`missing ${src}`); continue; }
  await sharp(src).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(jpg);

  const target = `../product-details.html?product=${encodeURIComponent(p.slug)}`;
  const title = `${p.code ? `[${p.code}] ` : ''}${p.name.ar} | ${p.name.en} — ${CONFIG.business.name.ar}`;
  const desc = `${p.shortDescription.ar} · ${p.shortDescription.en}`;
  const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="${esc(`${CONFIG.business.name.ar} | ${CONFIG.business.name.en}`)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(abs(jpg))}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.name.en)}">
${site ? `<meta property="og:url" content="${esc(`${site}/p/${p.slug}.html`)}">\n<link rel="canonical" href="${esc(`${site}/product-details.html?product=${encodeURIComponent(p.slug)}`)}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(abs(jpg))}">
<meta http-equiv="refresh" content="0; url=${esc(target)}">
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body style="font-family:sans-serif;text-align:center;padding:3rem">
<p><a href="${esc(target)}">${esc(p.name.ar)} — ${esc(p.name.en)}</a></p>
</body>
</html>
`;
  writeFileSync(`p/${p.slug}.html`, html);
  keep.add(p.slug);
}

// Remove pages/images for products that no longer exist.
for (const f of readdirSync('p')) if (!keep.has(f.replace(/\.html$/, ''))) rmSync(`p/${f}`);
for (const f of readdirSync('assets/images/share')) if (!keep.has(f.replace(/\.jpg$/, ''))) rmSync(`assets/images/share/${f}`);

console.log(`Wrote ${keep.size} share pages${site ? '' : ' (CONFIG.siteUrl is null — previews need it set before deploying)'}`);
