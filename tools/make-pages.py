# One-off generator for the static HTML shells (kept for reference).
# Each page has static, crawlable English content that the app replaces
# with the localized, fully rendered UI.
PAGES = [
  ("index.html", "home", "Metwally Gomaa — Handcrafted Furniture & Carpentry",
   "Discover beautifully crafted furniture: bedrooms, living rooms, kitchens, wardrobes, doors and custom pieces. Ask about any design on WhatsApp.",
   '<h1>Crafting Quality. Designing Comfort.</h1><p>Discover beautifully crafted furniture designed with attention to detail, quality materials, and exceptional craftsmanship.</p><p><a href="products.html">Explore Our Products</a> · <a href="https://wa.me/201276896358">Contact Us on WhatsApp</a></p>',
   '<link rel="preload" as="image" href="assets/images/hero/hero-living-room.webp" media="(min-width: 768px)" fetchpriority="high">\n  <link rel="preload" as="image" href="assets/images/hero/hero-living-room-mobile.webp" media="(max-width: 767px)" fetchpriority="high">'),
  ("products.html", "products", "Furniture Collection — Metwally Gomaa",
   "Browse bedrooms, living rooms, dining rooms, kitchens, wardrobes, doors, office and custom furniture. Filter by category and enquire on WhatsApp.",
   '<h1>Furniture &amp; carpentry</h1><p>Browse our designs by category or search by name. Prices and details are shared on request via WhatsApp.</p>', ''),
  ("product-details.html", "product", "Product Details — Metwally Gomaa",
   "View product details, images and ask about this design on WhatsApp.",
   '<h1>Product details</h1><p><a href="products.html">Back to products</a></p>', ''),
  ("about.html", "about", "About Us — Metwally Gomaa",
   "Learn about our approach to carpentry and furniture: attention to detail, quality workmanship and pieces designed around your space.",
   '<h1>Crafting furniture for real homes</h1><p>A carpentry and furniture workshop focused on thoughtful design, careful workmanship and pieces that fit the way you live.</p>', ''),
  ("contact.html", "contact", "Contact Us on WhatsApp — Metwally Gomaa",
   "Ask about products, prices, customization or a custom order. Message us directly on WhatsApp.",
   '<h1>Let’s talk about your furniture</h1><p>WhatsApp: <a href="https://wa.me/201276896358" dir="ltr">+20 127 689 6358</a></p>', ''),
]

TEMPLATE = """<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#F6F7F4">
  <meta name="color-scheme" content="light dark">
  <link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">

  <!-- Open Graph / social (set absolute URLs after deployment — see README) -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Metwally Gomaa">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="assets/images/brand/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="en_US">
  <meta property="og:locale:alternate" content="ar_EG">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{title}">
  <meta name="twitter:description" content="{desc}">

  <!-- Applies saved/auto theme + language before first paint (no flash) -->
  <script src="dist/boot.min.js"></script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=El+Messiri:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap">
  <link rel="stylesheet" href="dist/styles.css">
  {extra}
  <script src="dist/app.min.js" defer></script>
</head>
<body data-page="{page}" class="flex min-h-screen flex-col">
  <div id="site-header"></div>
  <main id="main" tabindex="-1" class="flex-1 focus:outline-none">
    <div class="container py-16">
      {content}
      <noscript>
        <p>This website works best with JavaScript enabled. You can still contact us on WhatsApp: <a href="https://wa.me/201276896358" dir="ltr">+20 127 689 6358</a></p>
        <p lang="ar" dir="rtl">يعمل هذا الموقع بشكل أفضل مع تفعيل JavaScript. يمكنك التواصل معنا عبر واتساب: <a href="https://wa.me/201276896358" dir="ltr">+20 127 689 6358</a></p>
      </noscript>
    </div>
  </main>
  <div id="site-footer"></div>
  <div id="floating-whatsapp"></div>
</body>
</html>
"""
import os
root = os.path.join(os.path.dirname(__file__), '..')
for fname, page, title, desc, content, extra in PAGES:
    html = TEMPLATE.format(title=title.replace('&', '&amp;'), desc=desc, page=page, content=content, extra=extra)
    with open(os.path.join(root, fname), 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
print('ok')
