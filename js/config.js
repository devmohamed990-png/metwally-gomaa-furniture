// ---------------------------------------------------------------------------
// Central site configuration — edit values here, not inside components.
// ---------------------------------------------------------------------------
export const CONFIG = {
  // Business name = the workshop owner's name.
  business: {
    name: { en: 'Metwally Gomaa', ar: 'متولى جمعه' },
    tagline: { en: 'Carpentry & Furniture Workshop', ar: 'ورشة نجارة وأثاث' },
  },

  // Public site URL, e.g. 'https://example.com' (no trailing slash). Used for
  // canonical/OG URLs, structured data, the vCard and sitemap.xml. null until deployed.
  siteUrl: null,

  // WhatsApp: the ONLY place the number is defined.
  whatsapp: {
    number: '201276896358', // international format, digits only (used in wa.me links)
    display: '+20 127 689 6358', // human-readable format shown on the site
    baseUrl: 'https://wa.me/',
  },

  // Optional contact details. Leave null until supplied by the business —
  // empty values are hidden automatically. Do NOT invent these.
  contact: {
    email: null, // e.g. 'hello@example.com'
    phone: null, // e.g. '+20 ...'
    address: null, // e.g. { en: '...', ar: '...' }
    hours: null, // e.g. { en: 'Sat–Thu, 10am–8pm', ar: '...' }
    social: {
      instagram: null, // full URL
      facebook: null, // full URL
    },
  },

  // Languages
  languages: ['ar', 'en'],
  defaultLanguage: 'en', // fallback when the device language is not supported
  rtlLanguages: ['ar'],
  defaultLanguagePreference: 'system', // 'system' | 'ar' | 'en'

  // Themes
  themes: ['light', 'dark'],
  defaultThemePreference: 'system', // 'system' | 'light' | 'dark'

  // localStorage keys (keep in sync with js/boot.js)
  storageKeys: {
    language: 'languagePreference',
    theme: 'themePreference',
  },

  // Asset paths
  paths: {
    products: 'assets/images/products/',
    categories: 'assets/images/categories/',
    hero: 'assets/images/hero/',
  },

  // Set to false once the placeholder About/brand content has been replaced.
  showPlaceholderNotices: false,
  // Shows a small note that images are illustrative. Set to false only after
  // the illustrations are replaced by real photos of the business's work.
  showIllustrativeImageNotice: false,

  // Currency used when a product has a numeric `price`.
  currency: 'EGP',

  // Number of featured products on the home page.
  featuredCount: 12,
  // Number of related products on the details page.
  relatedCount: 4,
};
