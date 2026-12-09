// Structured data (JSON-LD) + canonical/OG URLs. Only facts from CONFIG/TEAM —
// nothing invented (no ratings, prices, addresses unless configured).
import { CONFIG } from './config.js';
import { loc, lang } from './i18n/index.js';
import { TEAM } from './data/team.js';

const abs = (path) => (CONFIG.siteUrl ? `${CONFIG.siteUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}` : null);

/** Insert or replace a <script type="application/ld+json" id="..."> in <head>. */
export function setJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!data) { el?.remove(); return; }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

const person = (m) => ({
  '@type': 'Person',
  name: loc(m.name),
  alternateName: lang() === 'ar' ? m.name.en : m.name.ar,
  jobTitle: loc(m.role),
  ...(m.phone ? { telephone: `+${m.phone}` } : {}),
});

/** The workshop as a LocalBusiness-type entity (added on every page). */
export function businessJsonLd() {
  const c = CONFIG.contact || {};
  const owner = TEAM.find((m) => m.owner);
  const url = abs('');
  const sameAs = Object.values(c.social || {}).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: loc(CONFIG.business.name),
    alternateName: lang() === 'ar' ? CONFIG.business.name.en : CONFIG.business.name.ar,
    description: loc(CONFIG.business.tagline),
    telephone: `+${CONFIG.whatsapp.number}`,
    ...(url ? { url, image: abs('assets/images/brand/og-image.jpg'), logo: abs('assets/icons/favicon.svg') } : {}),
    ...(c.email ? { email: c.email } : {}),
    ...(c.address ? { address: loc(c.address) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(owner ? { founder: person(owner) } : {}),
    employee: TEAM.filter((m) => !m.placeholder).map(person),
    contactPoint: [{ '@type': 'ContactPoint', telephone: `+${CONFIG.whatsapp.number}`, contactType: 'customer service', availableLanguage: ['ar', 'en'] }],
  };
}

/** Breadcrumbs for product pages. */
export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      ...(abs(path) ? { item: abs(path) } : {}),
    })),
  };
}

/** Canonical link + og:url (only once CONFIG.siteUrl is set). */
export function setCanonical(path) {
  const href = abs(path);
  if (!href) return;
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
  let og = document.querySelector('meta[property="og:url"]');
  if (!og) {
    og = document.createElement('meta');
    og.setAttribute('property', 'og:url');
    document.head.appendChild(og);
  }
  og.setAttribute('content', href);
  const img = document.querySelector('meta[property="og:image"]');
  if (img) img.setAttribute('content', abs('assets/images/brand/og-image.jpg'));
}
