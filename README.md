# Carpenter & Furniture Showcase Website

A static, bilingual (Arabic / English) furniture and carpentry showcase with
Light / Dark themes and WhatsApp as the conversion channel. It is plain HTML,
Tailwind CSS and vanilla JavaScript, with no framework, backend or database.

- 5 pages: Home, Products, Product Details, About Us, Contact Us
- Product catalog with category filter and name search (searches Arabic and English names), state kept in the URL
- WhatsApp entry points: header, hero, product cards, product details, floating button, contact page (including a message composer). Every link uses the number from `js/config.js` and an URL-encoded message in the current language
- Device language detection (`navigator.languages`) and manual switch (Automatic / العربية / English), with RTL/LTR
- Device theme detection (`prefers-color-scheme`) and manual switch (Light / Dark / System), with no theme flash
- Language and theme preferences stored independently in `localStorage` (`languagePreference`, `themePreference`)

### Design: "Forest & Oak"
A clean, card-based layout with a forest-green primary color (`#1F4D3A`), a natural oak accent (`#B9874F`) and a soft
white-grey background, plus a deep-green dark theme. Typography is Playfair Display / Inter (El Messiri / IBM Plex Sans Arabic in Arabic).

---

## Quick start

The built files (`dist/`) are committed, so the site runs as-is.

```bash
# open directly
start index.html            # Windows (works from file:// too)

# or serve locally (recommended)
npm start                   # http://localhost:5173
# or: python -m http.server 5173
```

### Development

```bash
npm install
npm run build        # icons + CSS (Tailwind, minified) + JS (esbuild, minified)
npm run watch:css    # in one terminal
npm run watch:js     # in another
npm test             # headless browser tests (needs Chrome or Edge installed)
npm run build:photos # re-download the stock photos and regenerate all site images
```

> Edit sources in `js/` and `css/tailwind.css`, then rebuild. Never edit `dist/` by hand.

---

## Project structure

```text
index.html, products.html, product-details.html, about.html, contact.html
assets/
  images/hero | categories | products | brand   ← replaceable images (WebP / JPG)
  icons/favicon.svg
css/tailwind.css            ← design tokens (CSS variables, light + dark) + component classes
dist/                       ← build output (styles.css, app.min.js, boot.min.js)
js/
  config.js                 ← WhatsApp number, brand name, contact info, languages, themes, flags
  boot.js                   ← tiny <head> script: applies theme/lang/dir before first paint
  main.js                   ← entry point; renders the page from <body data-page="…">
  catalog.js                ← product/category queries (filter, search, related)
  whatsapp.js               ← wa.me link + message builder
  utils.js
  data/products.js          ← products (static data, 32 samples incl. the ultra-modern collection)
  data/team.js              ← the three carpenters (names, roles, phones, photos) — PLACEHOLDERS
  data/categories.js        ← categories (static data)
  i18n/en.js, i18n/ar.js    ← ALL visible text, incl. SEO + WhatsApp messages
  i18n/index.js             ← t(), plural(), loc(), meta updates
  preferences/language.js   ← system | ar | en
  preferences/theme.js      ← system | light | dark
  components/               ← header, footer + floating button, cards, icons, logo
  pages/                    ← home, products, product-details, about, contact
tools/
  fetch-photos.mjs          ← downloads the chosen Unsplash photos → WebP (products, categories, hero, OG)
  image-prompts.md          ← how to replace images + AI prompts per image
  build-icons.mjs           ← extracts used Lucide icons into js/components/icon-data.js
  test-site.mjs             ← end-to-end tests (all pages × 4 language/theme combos, etc.)
  screenshot.mjs            ← full-page screenshot: node tools/screenshot.mjs index.html ar dark 1366 out.png
  make-pages.py             ← one-off generator used for the HTML shells
```

---

## Updating content

### WhatsApp number
Edit `js/config.js` → `whatsapp.number` (digits only, international format) and
`whatsapp.display`. Also update the `wa.me` number in the `<noscript>` fallback
of the five HTML files. Then run `npm run build:js`.

### Business name, logo, contact details
- `js/config.js` → `business.name` / `business.tagline` (currently the owner's name: "Metwally Gomaa" / "متولى جمعه").
  Also update the default `<title>` and `og:site_name` in the HTML files.
- `js/config.js` → `contact` (email, phone, address, hours, social). Anything left `null` stays hidden. Don't fill in values you haven't verified.
- Logo: `js/components/logo.js` and `assets/icons/favicon.svg`.

### Products
Edit `js/data/products.js`. Each product needs `id`, `slug` (used in the URL),
`category` (an id from `categories.js`), localized `name`, `shortDescription`,
`description`, and `images` (the first image is the main/card image).

- `price: null` shows "Contact for Price". A number is formatted as `CONFIG.currency`. `priceLabel: { en, ar }` overrides the text.
- `featured: true` puts the product on the home page (the first `featuredCount`).
- `specifications` fields (`dimensions`, `material`, `colors`, `finishes`, `customization`) are all optional, and empty fields are hidden. Use `{ en, ar }` values (or arrays of them for list fields). **Only enter confirmed information.** With no specs, the page shows "Details on request" with a WhatsApp prompt.
- All current products are `sample: true` and show a "Sample design" badge. Replace them with real products.

### Carpenters (team section)
Edit `js/data/team.js`. The three profiles are **placeholders**. For each carpenter, set `name`, `role`, `bio`,
`specialties` (category ids), optionally `experienceYears`, and the phone:

```js
phone: '201001234567',            // international digits only → tel: link + WhatsApp chat
phoneDisplay: '+20 100 123 4567', // how it is shown
whatsapp: true,                   // show a WhatsApp button for this number
photo: 'assets/images/team/carpenter-1.webp', // optional portrait (otherwise an initials badge)
placeholder: false,
```

Profiles appear on the Home page, the About page (`about.html#team`, also linked from the navbar), the Contact page
and in the footer. Until a phone is added, the card shows "Direct number coming soon" and links to the main WhatsApp.

### Categories
Edit `js/data/categories.js`. Categories without products are hidden automatically.

### Text / translations
All visible text lives in `js/i18n/en.js` and `js/i18n/ar.js` (same keys).
Search for `PLACEHOLDER` to find content that needs real business information,
mainly the About page story and experience. When it's replaced, set
`showPlaceholderNotices: false` in `config.js`.

### Images
See `tools/image-prompts.md`. Overwrite files with the same names and sizes.
When all images are real photos of the business's work, set
`showIllustrativeImageNotice: false`.

### Colors and fonts
Change the tokens at the top of `css/tailwind.css` (`:root` for light, `.dark`
for dark), then run `npm run build:css`. Fonts load from Google Fonts in each HTML `<head>`.

---

## Deployment

Upload these to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, cPanel, S3):

```text
*.html  assets/  dist/
```

`node_modules/`, `tools/`, `js/`, `css/` and the config files are not needed at
runtime, but they're harmless to upload.

After deploying, update the Open Graph tags in each HTML file so `og:image`
uses an **absolute** URL (e.g. `https://your-domain.com/assets/images/brand/og-image.jpg`),
and optionally add `<link rel="canonical">` and `og:url`.

---

## Notes and limitations

- **Images are free stock photos.** All product, category and hero images are real photos from Unsplash (Unsplash License: free for commercial use). They show similar furniture but **not the business's own work**, so the site still labels them as illustrative. Sources are listed in `assets/images/CREDITS.md`. Replace them with photos of real projects when available.
- No reviews, ratings, certifications, awards, addresses, hours or history claims are included. The "Business highlights" on the home page are computed from the site's own data (number of categories, number of designs, WhatsApp contact).
- Localized meta tags are updated in the browser when the language changes. The static HTML defaults to English, so crawlers that don't run JavaScript see the English metadata.

## SEO, sharing & contact extras

- **`CONFIG.siteUrl`** (js/config.js): set to the live URL after deployment (e.g. `'https://example.com'`), then run `npm run build`. This enables canonical/OG URLs, absolute URLs in structured data and the vCards, and generates **`sitemap.xml`** (all pages + every product) and adds it to **`robots.txt`** (`npm run build:seo`; `SITE_URL=... npm run build:seo` also works).
- **Structured data**: a `HomeAndConstructionBusiness` JSON-LD block (name, phones, owner, carpenters) on every page and breadcrumbs on product pages — generated from `CONFIG` and `js/data/team.js` only.
- **Share image**: `assets/images/brand/og-image.jpg` is rendered by `npm run build:og` from the business name, tagline and the owner's number — re-run after changing them.
- **Save contact**: carpenters with a phone get a "Save contact" (.vcf) link; the owner spotlight has a button too.
- **Scroll-to-top arrow**: appears after scrolling, always bottom-right, with a progress ring.

## Product sizes (width × height × depth)

Edit `DIMENSIONS` at the top of `js/data/products.js` (centimetres), e.g.
`'six-seat-dining-table': { width: 180, height: 76, depth: 90 },`. Enter real measurements only.
- Set → the product page shows Width / Height / Depth tiles, cards show "180 × 76 × 90 cm", and the WhatsApp inquiry includes the size.
- `null` → "Made to measure" with an "Ask about sizes" WhatsApp link.

## Product photos in WhatsApp inquiries

`wa.me` links can only carry text (WhatsApp offers no way for a website to attach a file), so photos reach WhatsApp in three ways:
0. **Inquire = photo copied** — clicking any product Inquire button (cards, product page, floating button on product pages) copies the product photo to the clipboard and opens the chat; a toast tells the customer to paste it (Ctrl+V / long-press → Paste). See `js/wa-photo.js`. Works on the online site (https), not from file://.
1. **Link preview** — the inquiry message contains `p/<slug>.html`, a tiny page whose `og:image` is the product photo (`assets/images/share/<slug>.jpg`), so WhatsApp shows the photo as a preview card. Generated by `npm run build:share` (part of `npm run build`). **Requires the site to be online and `CONFIG.siteUrl` set**, then rebuild.
2. **"Send the product photo on WhatsApp"** button (product page, phones that support file sharing) — shares the actual image + message via the share sheet; the customer picks WhatsApp and the workshop chat.

## Products page header backgrounds

Each category has its own header photo: `assets/images/categories/banners/<category-id>.webp` (1920×760), plus `all.webp` when no category is selected. Replace a file with your own photo (same name, wide landscape) to change it; `npm run build:photos` regenerates them from the Unsplash sources.

## Extended catalogue (400 products — 50 per category)

- 32 original products live in `js/data/products.js`; 368 more are generated into `js/data/catalog-extra.js` by `npm run build:catalog` from `tools/catalog/<category>.json` (Unsplash photo id, slug, bilingual name/short text/description, crop focus).
- Every product has its own photo; images 2 and 3 are detail crops of that same photo, so no image is shared between products. Credits are listed in `assets/images/CREDITS.md`.
- Product numbers/codes stay stable on re-runs. To remove a product, delete it from its JSON and re-run; to replace a photo, change its `id`, delete `assets/images/products/<slug>-*.webp` and re-run.
- The products page shows 24 designs at a time with a "Load more" button.
- Notices: `CONFIG.showPlaceholderNotices` and `CONFIG.showIllustrativeImageNotice` (js/config.js) are both `false`.
