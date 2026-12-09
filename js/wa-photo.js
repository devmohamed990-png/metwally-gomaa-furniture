// ---------------------------------------------------------------------------
// Product photo → WhatsApp.
//
// wa.me links can only pre-fill TEXT (WhatsApp offers no way for a website to
// attach a file). So when a customer clicks an "Inquire" button for a product we:
//   1. copy the product photo to the clipboard (PNG — the only image type
//      browsers can put on the clipboard), and
//   2. let the link open the WhatsApp chat with the pre-filled message,
//   3. show a short toast: "Photo copied — paste it in the chat".
// The PNG is prepared in advance (on hover / touch / focus) so the copy happens
// instantly inside the click, before the browser switches to WhatsApp.
// Requires http(s) + Clipboard API; silently does nothing elsewhere.
// ---------------------------------------------------------------------------
import { t } from './i18n/index.js';

const cache = new Map(); // slug → Promise<Blob>
const imageFor = (slug) => `assets/images/share/${slug}.jpg`;
export const photoCopySupported = () => window.isSecureContext && /^https?:$/.test(location.protocol)
  && navigator.clipboard?.write && typeof window.ClipboardItem === 'function';

function pngBlob(slug) {
  if (!cache.has(slug)) {
    const p = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext('2d').drawImage(img, 0, 0);
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob'))), 'image/png');
      };
      img.onerror = reject;
      img.src = imageFor(slug);
    });
    p.catch(() => cache.delete(slug));
    cache.set(slug, p);
  }
  return cache.get(slug);
}

let toastTimer;
function toast(message) {
  let el = document.getElementById('wa-photo-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'wa-photo-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.className = 'fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-bg shadow-lift transition duration-300 sm:bottom-8';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(0.5rem)';
  }, 7000);
}

const isMobile = () => matchMedia('(pointer: coarse)').matches;

export function initWhatsAppPhoto() {
  if (!photoCopySupported()) return;
  const slugOf = (e) => e.target.closest?.('[data-wa-product]')?.dataset.waProduct;

  // Warm up the PNG before the click.
  const warm = (e) => { const s = slugOf(e); if (s) pngBlob(s); };
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('touchstart', warm, { passive: true });
  document.addEventListener('focusin', warm);

  document.addEventListener('click', (e) => {
    const slug = slugOf(e);
    if (!slug) return;
    // Don't block the link — WhatsApp opens normally. Copy within the same gesture.
    navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob(slug) })])
      .then(() => toast(t(isMobile() ? 'whatsapp.photoCopiedMobile' : 'whatsapp.photoCopiedDesktop')))
      .catch(() => {});
  });
}

/** Pre-render the PNG for a product right away (used on the product page). */
export const preloadWhatsAppPhoto = (slug) => { if (photoCopySupported()) pngBlob(slug); };
