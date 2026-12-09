// Site footer (always-dark forest band) + floating WhatsApp button.
import { t, brand, loc } from '../i18n/index.js';
import { CONFIG } from '../config.js';
import { icon, whatsappIcon, forwardArrow } from './icons.js';
import { esc } from '../utils.js';
import { generalUrl, waLinkAttrs, whatsappUrlFor } from '../whatsapp.js';
import { NAV } from './header.js';
import { visibleCategories } from '../catalog.js';
import { TEAM } from '../data/team.js';
import { initialsOf } from './team.js';
import { logoMark } from './logo.js';

const heading = (text) => `<h2 class="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D9B98C]">${esc(text)}</h2>`;
const link = 'inline-flex items-center gap-2.5 text-white/70 transition hover:text-white';

/** Decorative "tree rings" pattern used as a subtle background texture. */
const rings = `
  <svg class="pointer-events-none absolute -end-40 -top-40 h-[34rem] w-[34rem] text-white/[0.04]" viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">
    ${[30, 60, 92, 126, 162, 198].map((r) => `<circle cx="200" cy="200" r="${r}" stroke-width="1.5"/>`).join('')}
  </svg>`;

function contactExtras() {
  const c = CONFIG.contact;
  const rows = [];
  if (c.phone) rows.push(`<li><a class="${link}" href="tel:${esc(c.phone.replace(/\s/g, ''))}">${icon('phone', 'h-4 w-4 text-[#D9B98C]')}<span dir="ltr">${esc(c.phone)}</span></a></li>`);
  if (c.email) rows.push(`<li><a class="${link}" href="mailto:${esc(c.email)}">${icon('mail', 'h-4 w-4 text-[#D9B98C]')}<span>${esc(c.email)}</span></a></li>`);
  if (c.address) rows.push(`<li class="flex items-start gap-2.5 text-white/70">${icon('map-pin', 'mt-0.5 h-4 w-4 shrink-0 text-[#D9B98C]')}<span>${esc(loc(c.address))}</span></li>`);
  if (c.hours) rows.push(`<li class="flex items-start gap-2.5 text-white/70">${icon('clock', 'mt-0.5 h-4 w-4 shrink-0 text-[#D9B98C]')}<span>${esc(loc(c.hours))}</span></li>`);
  return rows.join('');
}

function socialLinks() {
  const entries = Object.entries(CONFIG.contact.social || {}).filter(([, url]) => url);
  if (!entries.length) return '';
  return `<div class="mt-6 flex gap-2">${entries.map(([k, url]) => `
    <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white hover:text-white" aria-label="${esc(k)}">${icon('external-link', 'h-4 w-4')}</a>`).join('')}</div>`;
}

function carpenterList() {
  return TEAM.map((m) => {
    const name = loc(m.name);
    const contact = m.phone
      ? `<span class="mt-1 flex items-center gap-3">
           <a href="tel:+${esc(m.phone)}" class="inline-flex items-center gap-1.5 text-white/70 hover:text-white" dir="ltr">${icon('phone', 'h-3.5 w-3.5 text-[#D9B98C]')}${esc(m.phoneDisplay || `+${m.phone}`)}</a>
           ${m.whatsapp ? `<a ${waLinkAttrs(whatsappUrlFor(m.phone, t('team.message', { name })))} class="text-[#7ED3A0] hover:text-white" aria-label="${esc(t('team.whatsappAria', { name }))}">${whatsappIcon('h-4 w-4')}</a>` : ''}
         </span>`
      : '';
    return `
      <li class="flex items-start gap-3">
        ${m.photo ? `<img src="${esc(m.photo)}" alt="" width="72" height="72" loading="lazy" decoding="async" class="h-9 w-9 shrink-0 rounded-xl object-cover ring-1 ring-white/15">` : `<span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xs font-semibold text-white" dir="auto">${esc(initialsOf(m))}</span>`}
        <span class="min-w-0">
          <span class="block text-sm font-medium text-white">${esc(name)}</span>
          <span class="block text-xs text-white/55">${esc(loc(m.role))}</span>
          ${contact}
        </span>
      </li>`;
  }).join('');
}

export function footerHtml() {
  const year = new Date().getFullYear();
  return `
  <footer class="relative mt-auto overflow-hidden bg-[#0E2219] text-white dark:bg-[#0A1611]">
    ${rings}
    <div class="h-1 w-full bg-gradient-to-r from-[#1F4D3A] via-[#B9874F] to-[#1F4D3A]"></div>

    <!-- CTA band -->
    <div class="container relative pt-14">
      <div class="flex flex-col gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div class="max-w-xl">
          <h2 class="text-2xl font-semibold !text-white sm:text-3xl">${esc(t('footer.ctaTitle'))}</h2>
          <p class="mt-3 text-white/70">${esc(t('footer.ctaText'))}</p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row">
          <a ${waLinkAttrs(generalUrl())} class="btn btn-wa">${whatsappIcon('h-5 w-5')}<span>${esc(t('hero.secondaryCta'))}</span></a>
          <a href="products.html" class="btn border border-white/25 text-white hover:bg-white hover:text-[#0E2219]">${esc(t('footer.browse'))}${forwardArrow()}</a>
        </div>
      </div>
    </div>

    <!-- Main grid -->
    <div class="container relative grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
      <div class="lg:col-span-4">
        <a href="index.html" class="inline-flex items-center gap-3" aria-label="${esc(t('a11y.home'))}">
          ${logoMark('h-12 w-12')}
          <span>
            <span class="block font-display text-2xl font-semibold text-white">${esc(brand())}</span>
            <span class="block text-xs uppercase tracking-[0.2em] text-white/50">${esc(t('footer.madeWith'))}</span>
          </span>
        </a>
        <p class="mt-5 max-w-sm text-sm leading-relaxed text-white/65">${esc(t('footer.about'))}</p>
        <a ${waLinkAttrs(generalUrl())} class="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 transition hover:border-[#7ED3A0]/50">
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-wa text-white">${whatsappIcon('h-5 w-5')}</span>
          <span>
            <span class="block text-xs text-white/55">${esc(t('footer.whatsappLabel'))}</span>
            <span class="block font-semibold text-white" dir="ltr">${esc(CONFIG.whatsapp.display)}</span>
          </span>
        </a>
        ${socialLinks()}
      </div>

      <nav class="lg:col-span-2" aria-label="${esc(t('a11y.footerNav'))}">
        ${heading(t('footer.explore'))}
        <ul class="mt-5 space-y-3 text-sm">
          ${NAV.map((n) => `<li><a class="${link}" href="${n.href}">${icon(n.icon, 'h-4 w-4 text-[#D9B98C]')}<span>${esc(t(n.key))}</span></a></li>`).join('')}
        </ul>
      </nav>

      <div class="lg:col-span-3">
        ${heading(t('footer.categories'))}
        <ul class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          ${visibleCategories().map((cat) => `<li><a class="${link}" href="products.html?category=${cat.id}">${icon(cat.icon, 'h-4 w-4 shrink-0 text-[#D9B98C]')}<span>${esc(loc(cat.name))}</span></a></li>`).join('')}
        </ul>
      </div>

      <div class="lg:col-span-3">
        ${heading(t('footer.carpenters'))}
        <ul class="mt-5 space-y-4">${carpenterList()}</ul>
        <a href="about.html#team" class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D9B98C] hover:text-white">${esc(t('footer.allCarpenters'))}${forwardArrow()}</a>
        ${contactExtras() ? `<ul class="mt-6 space-y-3 text-sm">${contactExtras()}</ul>` : ''}
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="relative border-t border-white/10">
      <div class="container flex flex-col gap-4 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
        <p>${esc(t('footer.rights', { year }))}</p>
        <a href="#top" data-top class="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 px-4 py-2 text-white/80 transition hover:border-white hover:text-white md:self-auto">${icon('arrow-up', 'h-3.5 w-3.5')}${esc(t('footer.toTop'))}</a>
      </div>
    </div>
  </footer>`;
}

/** Floating WhatsApp button. Pages may pass a context-aware URL (e.g. product inquiry). */
export function floatingHtml(url = generalUrl(), productSlug = null) {
  const label = t('whatsapp.floating');
  return `
  <a ${waLinkAttrs(url)}${productSlug ? ` data-wa-product="${esc(productSlug)}"` : ''} class="group fixed bottom-5 end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lift transition hover:scale-105 hover:bg-wa-hover animate-wa-pulse sm:bottom-6 sm:end-6" aria-label="${esc(`${label} — ${t('a11y.opensWhatsApp')}`)}">
    ${whatsappIcon('h-7 w-7')}
    <span class="pointer-events-none absolute end-full me-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-bg opacity-0 shadow-soft transition group-hover:opacity-100 group-focus-visible:opacity-100 md:block">${esc(label)}</span>
  </a>
  <a href="#top" data-top data-scroll-top class="pointer-events-none fixed bottom-[5.25rem] right-[1.5rem] z-40 rtl:bottom-5 rtl:right-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full border border-line bg-surface text-primary opacity-0 shadow-lift transition duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-ink sm:bottom-[5.75rem] sm:right-[1.75rem] sm:rtl:bottom-6 sm:rtl:right-6" aria-label="${esc(t('footer.toTop'))}" tabindex="-1">
    <svg class="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="none" stroke="rgb(var(--c-oak))" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="138.2" stroke-dashoffset="138.2" data-scroll-progress/></svg>
    ${icon('arrow-up', 'relative h-5 w-5')}
  </a>`;
}
