// Home page.
import { t, tr, loc, formatNumber, setMeta } from '../i18n/index.js';
import { esc } from '../utils.js';
import { icon, whatsappIcon, forwardArrow } from '../components/icons.js';
import { productCard, categoryCard } from '../components/cards.js';
import { featuredProducts, visibleCategories, allProducts } from '../catalog.js';
import { generalUrl, waLinkAttrs } from '../whatsapp.js';
import { CONFIG } from '../config.js';
import { teamSection, ownerSpotlight } from '../components/team.js';
import { TEAM } from '../data/team.js';

function hero() {
  return `
  <section class="relative isolate overflow-hidden" aria-labelledby="hero-title">
    <picture>
      <source media="(max-width: 767px)" srcset="assets/images/hero/hero-living-room-mobile.webp" width="880" height="1020">
      <img src="assets/images/hero/hero-living-room.webp" width="1920" height="1080" fetchpriority="high" decoding="async"
        alt="${esc(t('hero.imageAlt'))}" class="absolute inset-0 -z-20 h-full w-full object-cover">
    </picture>
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/50 to-black/30 md:bg-gradient-to-r md:from-black/80 md:via-black/50 md:to-black/5 md:rtl:bg-gradient-to-l"></div>
    <div class="container flex min-h-[calc(100svh-4.5rem)] items-end pb-28 pt-24 md:min-h-[min(48rem,calc(100svh-4.5rem))] md:items-center md:pb-24">
      <div class="max-w-2xl animate-fade-up">
        <p class="eyebrow !text-[#E2C49B]">${esc(t('hero.eyebrow'))}</p>
        <h1 id="hero-title" class="mt-5 text-4xl font-semibold leading-[1.1] !text-white sm:text-5xl lg:text-6xl">${esc(t('hero.title'))}</h1>
        <p class="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">${esc(t('hero.description'))}</p>
        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="products.html" class="btn btn-primary dark:!bg-[#1F4D3A] dark:!text-white">${esc(t('hero.primaryCta'))}${forwardArrow()}</a>
          <a ${waLinkAttrs(generalUrl())} class="btn btn-wa" aria-label="${esc(`${t('hero.secondaryCta')} — ${t('a11y.opensWhatsApp')}`)}">${whatsappIcon('h-5 w-5')}<span>${esc(t('hero.secondaryCta'))}</span></a>
        </div>
      </div>
    </div>
    ${CONFIG.showIllustrativeImageNotice ? `<p class="absolute bottom-3 end-4 flex items-center gap-1 text-[11px] text-white/60">${icon('info', 'h-3 w-3')}${esc(t('notices.illustrative'))}</p>` : ''}
  </section>`;
}

/**
 * Premium "promise" panel overlapping the hero. Only verifiable statements:
 * made-to-measure service, real catalogue counts, the owner's real number, WhatsApp.
 */
function highlights() {
  const owner = TEAM.find((m) => m.owner);
  const items = [
    {
      icon: 'pencil-ruler', kicker: t('home.highlights.measureKicker'),
      title: t('home.highlights.measureTitle'), text: t('home.highlights.measureText'),
      attrs: 'href="#how-we-work"',
    },
    {
      icon: 'layers', kicker: t('home.highlights.collectionKicker'),
      title: t('home.highlights.collectionTitle', { n: formatNumber(allProducts().length) }),
      text: t('home.highlights.collectionText', { c: formatNumber(visibleCategories().length) }),
      attrs: 'href="products.html"',
    },
    owner?.phone && {
      icon: 'phone-call', kicker: t('home.highlights.ownerKicker'),
      title: loc(owner.name), text: owner.phoneDisplay || `+${owner.phone}`, ltrText: true,
      attrs: `href="tel:+${esc(owner.phone)}" aria-label="${esc(t('team.callAria', { name: loc(owner.name) }))}"`,
    },
    {
      wa: true, kicker: t('home.highlights.waKicker'),
      title: t('home.highlights.waTitle'), text: t('home.highlights.waText'),
      attrs: `${waLinkAttrs(generalUrl())} aria-label="${esc(`${t('home.highlights.waTitle')} — ${t('a11y.opensWhatsApp')}`)}"`,
    },
  ].filter(Boolean);
  return `
  <div class="container relative z-10 -mt-16 sm:-mt-20">
    <div class="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-lift">
      <span class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-oak to-primary" aria-hidden="true"></span>
      <ul class="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        ${items.map((i, n) => `
          <li class="bg-surface">
            <a ${i.attrs} class="group relative flex h-full items-start gap-4 p-5 transition duration-300 hover:bg-surface-2 sm:flex-col sm:items-stretch sm:p-7">
              <div class="flex shrink-0 items-center justify-between">
                <span class="flex h-12 w-12 items-center justify-center rounded-2xl ${i.wa ? 'bg-wa text-white' : 'bg-primary text-primary-ink'} shadow-soft transition duration-300 group-hover:-translate-y-0.5">${i.wa ? whatsappIcon('h-6 w-6') : icon(i.icon, 'h-6 w-6')}</span>
                <span class="hidden font-display text-sm font-semibold text-muted/40 transition group-hover:text-oak sm:inline" aria-hidden="true">${esc(formatNumber(n + 1).padStart(2, formatNumber(0)))}</span>
              </div>
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">${esc(i.kicker)}</p>
                <p class="mt-1.5 text-lg font-semibold leading-snug text-ink">${esc(i.title)}</p>
                <p class="mt-1 text-sm leading-relaxed text-muted">${i.ltrText ? `<span class="font-sans font-semibold tabular-nums text-ink" dir="ltr">${esc(i.text)}</span>` : esc(i.text)}</p>
              </div>
              <span class="mt-auto hidden items-center gap-1.5 text-xs font-semibold text-primary opacity-0 sm:inline-flex transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">${esc(t('home.highlights.more'))}${forwardArrow()}</span>
            </a>
          </li>`).join('')}
      </ul>
    </div>
  </div>`;
}

function sectionHead(prefix, id, action = '') {
  return `
  <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p class="eyebrow">${esc(t(`${prefix}.eyebrow`))}</p>
      <h2 id="${id}" class="section-title mt-3">${esc(t(`${prefix}.title`))}</h2>
      <p class="section-lead">${esc(t(`${prefix}.lead`))}</p>
    </div>
    ${action}
  </div>`;
}

function featured() {
  return `
  <section class="section" aria-labelledby="featured-title">
    <div class="container">
      ${sectionHead('home.featured', 'featured-title', `<a href="products.html" class="btn btn-outline shrink-0">${esc(t('home.featured.viewAll'))}${forwardArrow()}</a>`)}
      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        ${featuredProducts().map((p) => productCard(p)).join('')}
      </div>
    </div>
  </section>`;
}

function categories() {
  return `
  <section id="categories" class="section scroll-mt-20 bg-surface-2" aria-labelledby="categories-title">
    <div class="container">
      ${sectionHead('home.categories', 'categories-title')}
      <div class="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        ${visibleCategories().map(categoryCard).join('')}
      </div>
    </div>
  </section>`;
}

function why() {
  const items = tr('home.why.items') || [];
  return `
  <section class="section" aria-labelledby="why-title">
    <div class="container">
      <div class="mx-auto max-w-2xl text-center">
        <p class="eyebrow justify-center">${esc(t('home.why.eyebrow'))}</p>
        <h2 id="why-title" class="section-title mt-3">${esc(t('home.why.title'))}</h2>
        <p class="section-lead mx-auto">${esc(t('home.why.lead'))}</p>
      </div>
      <ul class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        ${items.map((item) => `
          <li class="card p-7 transition hover:-translate-y-1 hover:shadow-lift">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">${icon(item.icon, 'h-6 w-6')}</span>
            <h3 class="mt-5 text-xl font-semibold">${esc(item.title)}</h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">${esc(item.text)}</p>
          </li>`).join('')}
      </ul>
    </div>
  </section>`;
}

const STEP_ICONS = ['message-circle', 'ruler', 'hammer', 'home'];

function craft() {
  const steps = tr('home.craft.steps') || [];
  return `
  <section id="how-we-work" class="section scroll-mt-20 bg-surface-2" aria-labelledby="craft-title">
    <div class="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div class="relative">
        <div class="overflow-hidden rounded-[2rem] shadow-lift">
          <img src="assets/images/products/arched-built-in-shelving-1.webp" alt="${esc(t('home.craft.imageAlt'))}" width="1200" height="900" loading="lazy" decoding="async" class="aspect-[4/3] w-full object-cover">
        </div>
        <div class="absolute -bottom-6 end-6 hidden w-44 overflow-hidden rounded-3xl border-4 border-surface-2 shadow-lift sm:block">
          <img src="assets/images/products/six-seat-dining-table-3.webp" alt="" width="1200" height="900" loading="lazy" decoding="async" class="aspect-square w-full object-cover">
        </div>
      </div>
      <div>
        <p class="eyebrow">${esc(t('home.craft.eyebrow'))}</p>
        <h2 id="craft-title" class="section-title mt-3">${esc(t('home.craft.title'))}</h2>
        <p class="section-lead">${esc(t('home.craft.lead'))}</p>
        <ol class="relative mt-10 space-y-8">
          <span class="absolute bottom-8 start-[1.375rem] top-8 w-px bg-gradient-to-b from-primary/60 via-oak/60 to-primary/10" aria-hidden="true"></span>
          ${steps.map((s, i) => `
            <li class="relative flex gap-5">
              <span class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-ink shadow-soft ring-4 ring-surface-2">${icon(STEP_ICONS[i] || 'hammer', 'h-5 w-5')}</span>
              <div class="pt-0.5">
                <p class="text-xs font-semibold uppercase tracking-wider text-accent">${esc(t('home.craft.step', { n: formatNumber(i + 1) }))}</p>
                <h3 class="mt-0.5 text-lg font-semibold">${esc(s.title)}</h3>
                <p class="mt-1 text-sm leading-relaxed text-muted">${esc(s.text)}</p>
              </div>
            </li>`).join('')}
        </ol>
        <a ${waLinkAttrs(generalUrl())} class="btn btn-wa mt-10" aria-label="${esc(`${t('home.craft.cta')} — ${t('a11y.opensWhatsApp')}`)}">${whatsappIcon('h-5 w-5')}<span>${esc(t('home.craft.cta'))}</span></a>
      </div>
    </div>
  </section>`;
}

export function ctaBand() {
  return `
  <section class="section" aria-labelledby="cta-title">
    <div class="container">
      <div class="relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center shadow-lift sm:px-12 lg:py-20">
        <img src="assets/images/categories/dining-rooms.webp" alt="" width="800" height="600" loading="lazy" decoding="async" class="absolute inset-0 -z-20 h-full w-full object-cover">
        <div class="absolute inset-0 -z-10 bg-gradient-to-br from-[#0F2A1F]/90 via-[#12301F]/80 to-black/60"></div>
        <h2 id="cta-title" class="mx-auto max-w-2xl text-3xl font-semibold !text-white sm:text-4xl">${esc(t('home.cta.title'))}</h2>
        <p class="mx-auto mt-4 max-w-xl text-white/85">${esc(t('home.cta.text'))}</p>
        <a ${waLinkAttrs(generalUrl())} class="btn btn-wa mt-8" aria-label="${esc(`${t('home.cta.button')} — ${t('a11y.opensWhatsApp')}`)}">${whatsappIcon('h-5 w-5')}<span>${esc(t('home.cta.button'))}</span></a>
      </div>
    </div>
  </section>`;
}

export default {
  render(main) {
    setMeta({ title: t('meta.home.title'), description: t('meta.home.description') });
    main.innerHTML = hero() + highlights() + ownerSpotlight() + featured() + categories() + why() + teamSection({ bg: 'bg-surface-2', cta: true }) + craft() + ctaBand();
  },
};
