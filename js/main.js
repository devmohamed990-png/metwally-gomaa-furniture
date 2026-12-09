// ---------------------------------------------------------------------------
// App entry point (bundled to dist/app.min.js).
// Each HTML page declares <body data-page="home|products|product|about|contact">.
// ---------------------------------------------------------------------------
import { initTheme, THEME_EVENT } from './preferences/theme.js';
import { initLanguage, LANGUAGE_EVENT } from './preferences/language.js';
import { translateDom } from './i18n/index.js';
import { initWhatsAppPhoto } from './wa-photo.js';
import { initHeader, render as renderHeader } from './components/header.js';
import { footerHtml, floatingHtml } from './components/footer.js';
import home from './pages/home.js';
import products from './pages/products.js';
import productDetails from './pages/product-details.js';
import about from './pages/about.js';
import contact from './pages/contact.js';
import { setJsonLd, businessJsonLd, setCanonical } from './seo.js';

const PAGES = { home, products, product: productDetails, about, contact };
const pageId = document.body.dataset.page || 'home';
const page = PAGES[pageId] || home;

const els = {
  header: document.getElementById('site-header'),
  main: document.getElementById('main'),
  footer: document.getElementById('site-footer'),
  floating: document.getElementById('floating-whatsapp'),
};

const CANONICAL = { home: '', products: 'products.html', about: 'about.html', contact: 'contact.html' };

function renderChrome() {
  setJsonLd('ld-business', businessJsonLd());
  if (pageId in CANONICAL) setCanonical(CANONICAL[pageId]);
  if (els.footer) els.footer.innerHTML = footerHtml();
  if (els.floating) els.floating.innerHTML = floatingHtml(page.floatingUrl?.() || undefined, page.floatingProduct?.() || null);
}

function renderAll() {
  renderHeader();
  page.render(els.main);
  renderChrome();
  translateDom(document);
}

initTheme();
initLanguage();
initWhatsAppPhoto();
page.init?.();
initHeader(els.header, pageId === 'product' ? 'products' : pageId);
page.render(els.main);
renderChrome();
translateDom(document);
document.documentElement.classList.remove('i18n-pending');

// Content is rendered by JS, so jump to #hash targets (e.g. about.html#team) after rendering.
if (window.location.hash.length > 1) {
  const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}

// Footer "Back to top"
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-top]')) return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  els.main?.focus({ preventScroll: true });
});

// Floating "scroll to top" arrow: appears after scrolling down; ring shows page progress.
const SHOW_AFTER = 500;
let ticking = false;
function updateScrollTop() {
  ticking = false;
  const btn = document.querySelector('[data-scroll-top]');
  if (!btn) return;
  const y = window.scrollY;
  const visible = y > SHOW_AFTER;
  btn.classList.toggle('opacity-0', !visible);
  btn.classList.toggle('translate-y-3', !visible);
  btn.classList.toggle('pointer-events-none', !visible);
  btn.tabIndex = visible ? 0 : -1;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ring = btn.querySelector('[data-scroll-progress]');
  if (ring) ring.style.strokeDashoffset = String(138.2 * (1 - (max > 0 ? Math.min(y / max, 1) : 0)));
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateScrollTop); }
}, { passive: true });
updateScrollTop();

// Language switch: re-render everything in place — no reload, same page/product.
document.addEventListener(LANGUAGE_EVENT, () => { renderAll(); updateScrollTop(); });
// Preference / theme changes only affect header controls.
document.addEventListener('app:preferencechange', renderHeader);
document.addEventListener(THEME_EVENT, renderHeader);
