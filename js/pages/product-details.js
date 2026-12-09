// Product details: gallery, info, specifications (only supplied values),
// WhatsApp inquiry and related products. URL: product-details.html?product=<slug>
import { t, loc, setMeta, formatNumber } from '../i18n/index.js';
import { productSize } from '../sizes.js';
import { esc, param } from '../utils.js';
import { icon, whatsappIcon, backArrow } from '../components/icons.js';
import { productCard, priceText, illustrativeNote } from '../components/cards.js';
import { productBySlug, productByCode, categoryById, relatedProducts } from '../catalog.js';
import { productUrl, productSizeUrl, productMessage, waLinkAttrs, productShareImage } from '../whatsapp.js';
import { CONFIG } from '../config.js';
import { preloadWhatsAppPhoto } from '../wa-photo.js';
import { setJsonLd, breadcrumbJsonLd, setCanonical } from '../seo.js';

let product = null;
let activeImage = 0;

const hasValue = (v) => (Array.isArray(v) ? v.length > 0 : v != null && loc(v) !== '');
const valueText = (v) => (Array.isArray(v) ? v.map(loc).filter(Boolean) : [loc(v)]);

/** Width × height × depth block (values from DIMENSIONS in js/data/products.js). */
function sizeBlock() {
  const d = productSize(product);
  const head = `
      <div class="flex items-center justify-between gap-3">
        <h2 class="flex items-center gap-2 text-base font-semibold">${icon('ruler', 'h-5 w-5 text-accent')}${esc(t('product.size.title'))}</h2>
        <span class="text-xs text-muted">${esc(t('product.size.order'))}</span>
      </div>`;
  if (!d) {
    return `
    <div class="mt-6 rounded-3xl border border-dashed border-line bg-surface-2 p-5" data-size="on-request">
      ${head}
      <p class="mt-3 text-sm font-semibold text-ink">${esc(t('product.size.onRequest'))}</p>
      <p class="mt-1 text-sm leading-relaxed text-muted">${esc(t('product.size.onRequestText'))}</p>
      <a ${waLinkAttrs(productSizeUrl(product))} class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-wa hover:underline">${whatsappIcon('h-4 w-4')}<span>${esc(t('product.size.ask'))}</span></a>
    </div>`;
  }
  const tile = (key, v) => `
        <div class="rounded-2xl bg-surface-2 px-3 py-4 text-center">
          <dt class="text-xs font-medium text-muted">${esc(t(`product.size.${key}`))}</dt>
          <dd class="mt-1 font-sans text-2xl font-bold tabular-nums text-ink">${v ? esc(formatNumber(v)) : '—'}<span class="ms-1 text-xs font-medium text-muted">${v ? esc(t('product.size.unit')) : ''}</span></dd>
        </div>`;
  return `
    <div class="mt-6 rounded-3xl border border-line bg-surface p-5 shadow-soft" data-size="set">
      ${head}
      <dl class="mt-4 grid grid-cols-3 gap-2">${tile('width', d.width)}${tile('height', d.height)}${tile('depth', d.depth)}</dl>
      <p class="mt-3 flex items-center gap-1.5 text-xs text-muted">${icon('info', 'h-3.5 w-3.5 shrink-0')}${esc(t('product.size.customNote'))}</p>
    </div>`;
}

function specsSection() {
  const s = product.specifications || {};
  const rows = [
    ['material', 'layers', s.material],
    ['colors', 'palette', s.colors],
    ['finishes', 'sparkles', s.finishes],
    ['customization', 'sliders-horizontal', s.customization],
  ].filter(([, , v]) => hasValue(v));

  if (!rows.length) {
    return `
    <div class="flex gap-4 rounded-3xl border border-line bg-surface-2 p-6">
      <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">${icon('info', 'h-5 w-5')}</span>
      <div>
        <h3 class="text-lg font-semibold">${esc(t('product.specsOnRequest.title'))}</h3>
        <p class="mt-1 text-sm leading-relaxed text-muted">${esc(t('product.specsOnRequest.text'))}</p>
      </div>
    </div>`;
  }
  return `
    <dl class="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
      ${rows.map(([key, ic, v]) => {
        const vals = valueText(v);
        return `
        <div class="grid gap-2 p-5 sm:grid-cols-3 sm:gap-4">
          <dt class="flex items-center gap-2 text-sm font-semibold text-muted">${icon(ic, 'h-4 w-4 text-accent')}${esc(t(`product.${key}`))}</dt>
          <dd class="text-sm text-ink sm:col-span-2">${Array.isArray(v)
            ? `<ul class="flex flex-wrap gap-2">${vals.map((x) => `<li class="rounded-full border border-line px-3 py-1">${esc(x)}</li>`).join('')}</ul>`
            : esc(vals[0])}</dd>
        </div>`;
      }).join('')}
    </dl>`;
}

function gallery(name) {
  const imgs = product.images || [];
  const alt = (i) => (i === 0 ? t('product.imageAlt', { name }) : t('product.imageAltDetail', { name, n: i }));
  return `
  <div>
    <div class="relative overflow-hidden rounded-[2rem] bg-surface-2 shadow-soft">
      <img id="main-image" src="${esc(imgs[activeImage])}" alt="${esc(alt(activeImage))}" width="1200" height="900" fetchpriority="high" decoding="async" class="aspect-[4/3] w-full object-cover">
      ${product.sample ? `<span class="absolute start-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">${esc(t('product.sampleBadge'))}</span>` : ''}
    </div>
    ${imgs.length > 1 ? `
    <div class="mt-4 grid grid-cols-4 gap-3" role="group" aria-label="${esc(t('a11y.gallery'))}">
      ${imgs.map((src, i) => `
        <button type="button" data-thumb="${i}" aria-current="${i === activeImage}" aria-label="${esc(t('a11y.showImage', { n: i + 1, total: imgs.length }))}"
          class="overflow-hidden rounded-2xl border-2 transition ${i === activeImage ? 'border-primary' : 'border-transparent opacity-75 hover:opacity-100'}">
          <img src="${esc(src)}" alt="" width="1200" height="900" loading="lazy" decoding="async" class="aspect-[4/3] w-full object-cover">
        </button>`).join('')}
    </div>` : ''}
    ${illustrativeNote('mt-3')}
  </div>`;
}

function notFound(main) {
  setMeta({ title: t('meta.productNotFound.title'), description: t('meta.productNotFound.description') });
  main.innerHTML = `
  <section class="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <span class="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">${icon('image-off', 'h-8 w-8')}</span>
    <h1 class="mt-6 text-3xl font-semibold sm:text-4xl">${esc(t('product.notFound.title'))}</h1>
    <p class="mt-3 max-w-md text-muted">${esc(t('product.notFound.text'))}</p>
    <a href="products.html" class="btn btn-primary mt-8">${esc(t('product.notFound.cta'))}</a>
  </section>`;
}

function render(main) {
  if (!product) return notFound(main);
  const name = loc(product.name);
  const cat = categoryById(product.category);
  const waUrl = productUrl(product);
  setCanonical(`product-details.html?product=${encodeURIComponent(product.slug)}`);
  setJsonLd('ld-breadcrumb', breadcrumbJsonLd([
    [t('nav.home'), ''],
    [t('nav.products'), 'products.html'],
    ...(cat ? [[loc(cat.name), `products.html?category=${cat.id}`]] : []),
    [name, `product-details.html?product=${encodeURIComponent(product.slug)}`],
  ]));
  setMeta({ title: t('meta.product.title', { name }), description: t('meta.product.description', { description: loc(product.shortDescription) }) });
  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage && /^https?:/.test(location.protocol)) ogImage.setAttribute('content', new URL(product.images[0], location.href).href);

  const related = relatedProducts(product);
  const chevron = `<li aria-hidden="true">${icon('chevron-right', 'h-3.5 w-3.5 flip-rtl')}</li>`;
  main.innerHTML = `
  <div class="container pt-8">
    <nav aria-label="${esc(t('a11y.breadcrumb'))}">
      <ol class="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <li><a href="index.html" class="hover:text-primary">${esc(t('nav.home'))}</a></li>${chevron}
        <li><a href="products.html" class="hover:text-primary">${esc(t('nav.products'))}</a></li>
        ${cat ? `${chevron}<li><a href="products.html?category=${cat.id}" class="hover:text-primary">${esc(loc(cat.name))}</a></li>` : ''}
        ${chevron}<li aria-current="page" class="font-medium text-ink">${esc(name)}</li>
      </ol>
    </nav>
  </div>

  <section class="container grid gap-10 py-10 lg:grid-cols-12 lg:gap-14">
    <div class="lg:col-span-7" id="gallery">${gallery(name)}</div>
    <div class="lg:col-span-5">
      <div class="lg:sticky lg:top-28">
        ${cat ? `<a href="products.html?category=${cat.id}" class="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">${icon(cat.icon, 'h-3.5 w-3.5')}${esc(loc(cat.name))}</a>` : ''}
        <h1 class="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">${esc(name)}</h1>
        ${product.code ? `<div class="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface py-1 pe-1 ps-3 text-sm">
          <span class="text-muted">${esc(t('product.code'))}:</span>
          <span class="font-mono font-semibold tracking-wide text-ink" dir="ltr" id="product-code">${esc(product.code)}</span>
          <button type="button" class="inline-flex h-7 items-center gap-1 rounded-full bg-surface-2 px-2.5 text-xs font-medium text-muted transition hover:bg-primary-soft hover:text-primary" data-copy-code aria-label="${esc(t('product.copyCode'))}">${icon('copy', 'h-3.5 w-3.5')}<span data-copy-label>${esc(t('product.copyShort'))}</span></button>
        </div>` : ''}
        <p class="mt-4 text-lg leading-relaxed text-muted">${esc(loc(product.shortDescription))}</p>
        ${sizeBlock()}

        <div class="mt-6 rounded-3xl border border-line bg-surface p-6 shadow-soft">
          <p class="text-sm text-muted">${esc(t('product.priceLabel'))}</p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">${esc(priceText(product))}</p>
          <a ${waLinkAttrs(waUrl)} data-wa-product="${esc(product.slug)}" class="btn btn-wa mt-5 w-full" aria-label="${esc(`${t('product.inquireLong')} — ${t('a11y.opensWhatsApp')}`)}">${whatsappIcon('h-5 w-5')}<span class="whitespace-normal">${esc(t('product.inquireLong'))}</span></a>
          <div id="share-photo" hidden>
            <button type="button" class="btn btn-outline mt-3 w-full border-wa/50 text-wa hover:bg-wa hover:text-white" data-share-photo>${icon('image', 'h-5 w-5')}<span class="whitespace-normal">${esc(t('whatsapp.sendPhoto'))}</span></button>
            <p class="mt-2 text-xs leading-relaxed text-muted">${esc(t('whatsapp.sendPhotoHint', { number: CONFIG.whatsapp.display }))}</p>
          </div>
          <a href="products.html${cat ? `?category=${cat.id}` : ''}" class="btn btn-outline mt-3 w-full">${backArrow()}<span>${esc(t('product.backToProducts'))}</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="container grid gap-10 pb-6 lg:grid-cols-12 lg:gap-14">
    <div class="lg:col-span-7">
      <h2 class="text-2xl font-semibold">${esc(t('product.overview'))}</h2>
      <p class="mt-4 text-base leading-relaxed text-muted">${esc(loc(product.description))}</p>
    </div>
    <div class="lg:col-span-5">
      <h2 class="text-2xl font-semibold">${esc(t('product.specifications'))}</h2>
      <div class="mt-4">${specsSection()}</div>
    </div>
  </section>

  ${related.length ? `
  <section class="section" aria-labelledby="related-title">
    <div class="container">
      <h2 id="related-title" class="section-title">${esc(t('product.related'))}</h2>
      <p class="mt-2 text-muted">${esc(t('product.relatedLead'))}</p>
      <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${related.map((p) => productCard(p)).join('')}</div>
    </div>
  </section>` : ''}`;

  setupPhotoShare(main, name);
  main.querySelector('[data-copy-code]')?.addEventListener('click', async (e) => {
    const label = e.currentTarget.querySelector('[data-copy-label]');
    try {
      await navigator.clipboard.writeText(product.code);
      label.textContent = t('product.codeCopied');
    } catch {
      window.getSelection()?.selectAllChildren(main.querySelector('#product-code'));
    }
    setTimeout(() => { label.textContent = t('product.copyShort'); }, 2000);
  });
  preloadWhatsAppPhoto(product.slug);

  main.querySelector('#gallery').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-thumb]');
    if (!btn) return;
    activeImage = Number(btn.dataset.thumb);
    main.querySelector('#gallery').innerHTML = gallery(name);
    main.querySelector(`[data-thumb="${activeImage}"]`)?.focus();
  });
}

/**
 * "Send the product photo": on devices that can share files (most phones), share
 * the actual JPEG + message through the system share sheet → the user picks
 * WhatsApp. (wa.me links can only carry text, so this is the only way to attach
 * the image itself.) Hidden on devices/browsers without file sharing.
 */
async function setupPhotoShare(main, name) {
  const box = main.querySelector('#share-photo');
  if (!box || !navigator.canShare || !/^https?:$/.test(window.location.protocol)) return;
  let file;
  try {
    const res = await fetch(productShareImage(product));
    if (!res.ok) return;
    file = new File([await res.blob()], `${product.slug}.jpg`, { type: 'image/jpeg' });
  } catch {
    return;
  }
  if (!navigator.canShare({ files: [file] })) return;
  box.hidden = false;
  box.querySelector('[data-share-photo]').addEventListener('click', async () => {
    const text = productMessage(product);
    try {
      await navigator.share({ files: [file], text, title: name });
    } catch (err) {
      // Share failed (not cancelled) → fall back to the normal WhatsApp link.
      if (err?.name !== 'AbortError') window.open(productUrl(product), '_blank', 'noopener,noreferrer');
    }
  });
}

export default {
  init() {
    product = productBySlug(param('product') || '') || productByCode(param('code'));
    activeImage = 0;
  },
  render,
  /** Floating button sends a product-specific message on this page. */
  floatingUrl: () => (product ? productUrl(product) : null),
  floatingProduct: () => product?.slug || null,
};
