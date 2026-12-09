// Product and category card renderers.
import { t, loc, plural } from '../i18n/index.js';
import { CONFIG } from '../config.js';
import { esc } from '../utils.js';
import { icon, whatsappIcon, forwardArrow } from './icons.js';
import { productUrl, waLinkAttrs } from '../whatsapp.js';
import { categoryById, productsInCategory } from '../catalog.js';
import { sizeText } from '../sizes.js';

export const detailsHref = (product) => `product-details.html?product=${encodeURIComponent(product.slug)}`;

/** Localized price text: explicit label → formatted price → "Contact for Price". */
export function priceText(product) {
  if (product.priceLabel) return loc(product.priceLabel);
  if (typeof product.price === 'number') {
    const locale = document.documentElement.lang === 'ar' ? 'ar-EG' : 'en-EG';
    return new Intl.NumberFormat(locale, { style: 'currency', currency: CONFIG.currency || 'EGP', maximumFractionDigits: 0 }).format(product.price);
  }
  return t('product.contactForPrice');
}

export function productCard(product, { eager = false } = {}) {
  const name = loc(product.name);
  const cat = categoryById(product.category);
  const href = detailsHref(product);
  return `
  <article class="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
    <a href="${href}" class="relative block aspect-[4/3] overflow-hidden bg-surface-2" tabindex="-1" aria-hidden="true">
      <img src="${esc(product.images[0])}" alt="" width="1200" height="900" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
        class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]">
      <span class="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition group-hover:opacity-100"></span>
    </a>
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-center justify-between gap-2">
        ${cat ? `<p class="text-xs font-semibold uppercase tracking-wider text-accent">${esc(loc(cat.name))}</p>` : '<span></span>'}
        ${product.code ? `<span class="shrink-0 rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-muted" dir="ltr" title="${esc(t('product.code'))}"><span class="sr-only">${esc(t('product.code'))}: </span>${esc(product.code)}</span>` : ''}
      </div>
      <h3 class="mt-1.5 text-xl font-semibold leading-snug">
        <a href="${href}" class="transition hover:text-primary focus-visible:outline-none">
          <span class="absolute inset-0 z-0" aria-hidden="true"></span>${esc(name)}
        </a>
      </h3>
      <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">${esc(loc(product.shortDescription))}</p>
      <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p class="text-sm font-semibold text-ink">${esc(priceText(product))}</p>
        <span class="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-muted" title="${esc(t('product.size.title'))}">${icon('ruler', 'h-3.5 w-3.5 text-accent')}<span${sizeText(product) ? ' dir="auto" class="tabular-nums"' : ''}>${esc(sizeText(product) || t('product.size.onRequest'))}</span></span>
      </div>
      <div class="relative z-10 mt-auto flex gap-2 pt-5">
        <a href="${href}" class="btn btn-outline btn-sm flex-1">${icon('eye', 'h-4 w-4')}<span>${esc(t('product.viewDetails'))}</span></a>
        <a ${waLinkAttrs(productUrl(product))} data-wa-product="${esc(product.slug)}" class="btn btn-wa btn-sm flex-1" aria-label="${esc(`${t('product.inquire')}: ${name} — ${t('a11y.opensWhatsApp')}`)}">
          ${whatsappIcon('h-4 w-4')}<span>${esc(t('product.inquire'))}</span>
        </a>
      </div>
    </div>
  </article>`;
}

export function categoryCard(cat) {
  const count = productsInCategory(cat.id).length;
  return `
  <a href="products.html?category=${cat.id}" class="group relative block overflow-hidden rounded-3xl bg-surface-2 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
    <div class="aspect-[4/3] sm:aspect-[4/5] lg:aspect-[4/3] xl:aspect-[4/5]">
      <img src="${esc(cat.image)}" alt="" width="800" height="600" loading="lazy" decoding="async" class="h-full w-full object-cover transition duration-700 group-hover:scale-105">
    </div>
    <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
      <div class="min-w-0">
        <h3 class="text-lg font-semibold !text-white sm:text-xl">${esc(loc(cat.name))}</h3>
        <p class="mt-0.5 text-xs text-white/80 sm:text-sm">${esc(plural('home.categories.count', count))}</p>
      </div>
      <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:bg-white group-hover:text-black">${forwardArrow()}</span>
    </div>
  </a>`;
}

export function illustrativeNote(cls = '') {
  if (!CONFIG.showIllustrativeImageNotice) return '';
  return `<p class="flex items-center gap-1.5 text-xs text-muted ${cls}">${icon('info', 'h-3.5 w-3.5 shrink-0')}${esc(t('notices.illustrative'))}</p>`;
}

export function placeholderNote(cls = '') {
  if (!CONFIG.showPlaceholderNotices) return '';
  return `<p class="placeholder-note ${cls}">${icon('pencil-ruler', 'mt-0.5 h-4 w-4 shrink-0 text-accent')}<span>${esc(t('notices.placeholder'))}</span></p>`;
}
