// Products catalog: category filter + name search, synced with the URL
// (?category=…&q=…) so the state survives language switches and sharing.
import { t, loc, plural, setMeta, formatNumber } from '../i18n/index.js';
import { esc, param, setParams, debounce } from '../utils.js';
import { icon, whatsappIcon } from '../components/icons.js';
import { productCard } from '../components/cards.js';
import { visibleCategories, filterProducts, categoryById, allProducts } from '../catalog.js';
import { generalUrl, waLinkAttrs } from '../whatsapp.js';

const state = { category: null, query: '' };
let main = null;

function readUrl() {
  const cat = param('category');
  state.category = cat && categoryById(cat) && visibleCategories().some((c) => c.id === cat) ? cat : null;
  state.query = param('q') || '';
}

function chips() {
  const all = [{ id: null, icon: 'layout-grid', label: t('products.all') }, ...visibleCategories().map((c) => ({ id: c.id, icon: c.icon, label: loc(c.name) }))];
  return all.map((c) => `
    <button type="button" class="chip" data-category="${c.id ?? ''}" aria-pressed="${state.category === c.id}">${icon(c.icon, 'h-4 w-4 opacity-80')}<span>${esc(c.label)}</span></button>`).join('');
}

function emptyState() {
  return `
  <div class="card mx-auto flex max-w-xl flex-col items-center px-6 py-14 text-center">
    <span class="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">${icon('package-search', 'h-8 w-8')}</span>
    <h2 class="mt-6 text-2xl font-semibold">${esc(t('products.empty.title'))}</h2>
    <p class="mt-3 text-muted">${esc(t('products.empty.text'))}</p>
    <div class="mt-8 flex flex-col gap-3 sm:flex-row">
      <button type="button" class="btn btn-outline" data-action="reset">${icon('rotate-ccw', 'h-4 w-4')}<span>${esc(t('products.empty.reset'))}</span></button>
      <a ${waLinkAttrs(generalUrl())} class="btn btn-wa">${whatsappIcon('h-4 w-4')}<span>${esc(t('products.empty.ask'))}</span></a>
    </div>
  </div>`;
}

function updateMeta() {
  const cat = state.category ? categoryById(state.category) : null;
  setMeta({
    title: cat ? `${loc(cat.name)} — ${t('meta.products.title')}` : t('meta.products.title'),
    description: t('meta.products.description'),
  });
}

// "Load more" pagination — renders PAGE_SIZE cards at a time.
const PAGE_SIZE = 24;
let current = [];
let shown = 0;

function renderLoadMore() {
  const wrap = main.querySelector('#load-more-wrap');
  if (!wrap) return;
  const remaining = current.length - shown;
  wrap.innerHTML = current.length > PAGE_SIZE ? `
    <p class="text-sm text-muted">${esc(t('products.showing', { shown: formatNumber(shown), total: formatNumber(current.length) }))}</p>
    <div class="h-1 w-56 overflow-hidden rounded-full bg-line"><div class="h-full rounded-full bg-primary transition-all duration-500" style="width:${(shown / current.length) * 100}%"></div></div>
    ${remaining > 0 ? `<button type="button" class="btn btn-outline mt-2" data-action="load-more">${icon('chevron-down', 'h-4 w-4')}<span>${esc(t('products.loadMore', { n: formatNumber(Math.min(PAGE_SIZE, remaining)) }))}</span></button>` : ''}` : '';
}

function loadMore() {
  const list = main.querySelector('#product-list');
  const next = current.slice(shown, shown + PAGE_SIZE);
  list.insertAdjacentHTML('beforeend', next.map((p) => productCard(p)).join(''));
  const firstNew = list.children[shown];
  shown += next.length;
  renderLoadMore();
  firstNew?.querySelector('a[href]:not([tabindex="-1"])')?.focus({ preventScroll: true });
}

function updateResults() {
  const list = filterProducts(state);
  updateMeta();
  const eyebrow = main.querySelector('#products-eyebrow');
  if (eyebrow) eyebrow.textContent = heroEyebrow();
  swapBanner();
  main.querySelector('#results-count').textContent = plural('products.results', list.length);
  current = list;
  shown = Math.min(PAGE_SIZE, list.length);
  main.querySelector('#product-grid').innerHTML = list.length
    ? `<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" id="product-list">${list.slice(0, shown).map((p, i) => productCard(p, { eager: i < 2 })).join('')}</div>
       <div id="load-more-wrap" class="mt-12 flex flex-col items-center gap-3"></div>`
    : emptyState();
  renderLoadMore();
  main.querySelectorAll('[data-category]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.category || null) === state.category)));
  main.querySelector('#clear-search').classList.toggle('hidden', !state.query);
  setParams({ category: state.category, q: state.query.trim() || null });
}

/** Header background photo for a category (assets/images/categories/banners/<id>.webp; "all" when none). */
const bannerFor = (catId) => `assets/images/categories/banners/${catId || 'all'}.webp`;

function swapBanner() {
  const img = main.querySelector('#products-hero-bg');
  const src = bannerFor(state.category);
  if (!img || img.getAttribute('src') === src) return;
  const next = new Image();
  next.onload = () => {
    img.style.opacity = '0';
    setTimeout(() => { img.src = src; img.style.opacity = '1'; }, 250);
  };
  next.src = src;
}

function heroEyebrow() {
  const cat = state.category ? categoryById(state.category) : null;
  return cat ? `${t('products.eyebrow')} · ${loc(cat.name)}` : t('products.eyebrow');
}

function layout() {
  const facts = [
    ['layers', plural('home.categories.count', allProducts().length)],
    ['layout-grid', t('products.heroCategories', { n: formatNumber(visibleCategories().length) })],
    ['pencil-ruler', t('product.size.onRequest')],
  ];
  return `
  <section class="relative isolate overflow-hidden bg-[#0E2219] text-white dark:bg-[#0A1611]">
    <img id="products-hero-bg" src="${esc(bannerFor(state.category))}" alt="" width="1920" height="760" fetchpriority="high" decoding="async" class="absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-500">
    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-[#0E2219]/95 via-[#0E2219]/70 to-[#0E2219]/30 rtl:bg-gradient-to-l dark:from-[#0A1611]/95 dark:via-[#0A1611]/80 dark:to-[#0A1611]/45" aria-hidden="true"></div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-[#0E2219]/70 to-transparent" aria-hidden="true"></div>
    <div class="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#B9874F]/60 to-transparent" aria-hidden="true"></div>
    <div class="container py-12 sm:py-16">
      <div class="max-w-3xl">
        <nav aria-label="${esc(t('a11y.breadcrumb'))}">
          <ol class="flex items-center gap-2 text-xs font-medium text-white/60">
            <li><a href="index.html" class="hover:text-white">${esc(t('nav.home'))}</a></li>
            <li aria-hidden="true">${icon('chevron-right', 'h-3.5 w-3.5 flip-rtl')}</li>
            <li class="text-white/90" aria-current="page">${esc(t('nav.products'))}</li>
          </ol>
        </nav>
        <p class="eyebrow mt-6 !text-[#E2C49B]" id="products-eyebrow">${esc(heroEyebrow())}</p>
        <h1 class="mt-4 text-4xl font-semibold leading-[1.1] !text-white sm:text-5xl">${esc(t('products.title'))}</h1>
        <p class="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">${esc(t('products.lead'))}</p>
        <ul class="mt-8 flex flex-wrap gap-2.5">
          ${facts.map(([ic, label]) => `<li class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white/90 backdrop-blur">${icon(ic, 'h-4 w-4 text-[#D9B98C]')}${esc(label)}</li>`).join('')}
        </ul>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#catalog" class="btn bg-white text-[#0E2219] hover:bg-white/90">${icon('layout-grid', 'h-5 w-5')}<span>${esc(t('products.browse'))}</span></a>
          <a ${waLinkAttrs(generalUrl())} class="btn btn-wa">${whatsappIcon('h-5 w-5')}<span>${esc(t('products.heroCta'))}</span></a>
        </div>
      </div>
    </div>
  </section>

  <div id="catalog" class="sticky top-[calc(4.5rem+1px)] z-30 scroll-mt-20 border-b border-line bg-bg/95 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.35)] backdrop-blur-md supports-[backdrop-filter]:bg-bg/85">
    <div class="container flex flex-col gap-2.5 py-3 lg:flex-row lg:items-center lg:gap-4 lg:py-3.5">
      <form role="search" class="relative w-full shrink-0 lg:w-80" onsubmit="return false">
        <label for="search" class="sr-only">${esc(t('products.searchLabel'))}</label>
        <span class="pointer-events-none absolute inset-y-0 start-4 flex items-center text-muted">${icon('search', 'h-4 w-4')}</span>
        <input id="search" type="search" autocomplete="off" enterkeyhint="search" class="field !rounded-full !bg-surface !py-2.5 ps-11 pe-11 text-sm shadow-soft" placeholder="${esc(t('products.searchPlaceholder'))}" value="${esc(state.query)}">
        <button type="button" id="clear-search" class="${state.query ? '' : 'hidden'} absolute inset-y-0 end-2 my-auto flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-ink" aria-label="${esc(t('products.clearSearch'))}">${icon('x', 'h-4 w-4')}</button>
      </form>
      <div class="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 [mask-image:linear-gradient(to_right,transparent,#000_1.25rem,#000_calc(100%-1.25rem),transparent)] lg:-mx-3 lg:min-w-0 lg:flex-1 lg:px-3" role="group" aria-label="${esc(t('products.filterLabel'))}">
        ${chips()}
      </div>
    </div>
  </div>

  <section class="container py-10 sm:py-12" aria-live="polite">
    <p id="results-count" class="mb-6 text-sm font-medium text-muted"></p>
    <div id="product-grid"></div>
  </section>`;
}

function bind() {
  const input = main.querySelector('#search');
  input.addEventListener('input', debounce(() => { state.query = input.value; updateResults(); }, 120));
  main.querySelector('#clear-search').addEventListener('click', () => {
    input.value = '';
    state.query = '';
    updateResults();
    input.focus();
  });
  if (main.dataset.bound) return;
  main.dataset.bound = '1';
  // Delegated once on <main>; elements are looked up at click time because
  // the layout is re-rendered on language change.
  main.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-category]');
    if (chip) {
      state.category = chip.dataset.category || null;
      updateResults();
      return;
    }
    if (e.target.closest('[data-action="load-more"]')) {
      loadMore();
      return;
    }
    if (e.target.closest('[data-action="reset"]')) {
      const search = main.querySelector('#search');
      state.category = null;
      state.query = '';
      search.value = '';
      updateResults();
      search.focus();
    }
  });
}

export default {
  init() {
    readUrl();
  },
  render(el) {
    const hadFocus = document.activeElement?.id === 'search';
    main = el;
    el.innerHTML = layout();
    bind();
    updateResults();
    if (hadFocus) el.querySelector('#search').focus();
  },
};
