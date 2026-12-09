// Carpenter profile cards + section renderer (data: js/data/team.js).
import { t, loc, plural } from '../i18n/index.js';
import { CONFIG } from '../config.js';
import { esc } from '../utils.js';
import { icon, whatsappIcon } from './icons.js';
import { generalUrl, whatsappUrlFor, waLinkAttrs } from '../whatsapp.js';
import { categoryById } from '../catalog.js';
import { TEAM } from '../data/team.js';
import { vcardUrl, vcardFileName } from '../vcard.js';

const saveContactAttrs = (m) => `href="${vcardUrl(m)}" download="${esc(vcardFileName(m))}" aria-label="${esc(t('team.saveContactAria', { name: loc(m.name) }))}"`;

export const initialsOf = (m) => (m.initials && (typeof m.initials === 'string' ? m.initials : loc(m.initials))) || loc(m.name).split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

function avatar(m) {
  const name = loc(m.name);
  return m.photo
    ? `<img src="${esc(m.photo)}" alt="${esc(name)}" width="192" height="192" loading="lazy" decoding="async" class="h-24 w-24 rounded-2xl object-cover ring-4 ring-surface shadow-lift">`
    : `<span class="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary font-sans text-xl font-bold tracking-wide text-primary-ink ring-4 ring-surface shadow-lift" aria-hidden="true" dir="auto">${esc(initialsOf(m))}</span>`;
}

export function carpenterCard(m) {
  const name = loc(m.name);
  const specialties = (m.specialties || []).map(categoryById).filter(Boolean);
  const hasPhone = Boolean(m.phone);
  const phoneBlock = hasPhone
    ? `
      <div class="flex items-center justify-between gap-2"><p class="text-xs font-semibold uppercase tracking-wider text-muted">${esc(t('team.directLine'))}</p><a ${saveContactAttrs(m)} class="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">${icon('user-plus', 'h-3.5 w-3.5')}${esc(t('team.saveContact'))}</a></div>
      <a href="tel:+${esc(m.phone)}" class="mt-1 block font-sans text-lg font-semibold tabular-nums text-ink hover:text-primary" dir="ltr">${esc(m.phoneDisplay || `+${m.phone}`)}</a>
      <div class="mt-4 grid gap-2 ${m.whatsapp ? 'grid-cols-2' : ''}">
        <a href="tel:+${esc(m.phone)}" class="btn btn-outline btn-sm" aria-label="${esc(t('team.callAria', { name }))}">${icon('phone', 'h-4 w-4')}<span>${esc(t('team.call'))}</span></a>
        ${m.whatsapp ? `<a ${waLinkAttrs(whatsappUrlFor(m.phone, t('team.message', { name })))} class="btn btn-wa btn-sm" aria-label="${esc(`${t('team.whatsappAria', { name })} — ${t('a11y.opensWhatsApp')}`)}">${whatsappIcon('h-4 w-4')}<span>${esc(t('team.whatsapp'))}</span></a>` : ''}
      </div>`
    : `
      <p class="flex items-start gap-2 text-sm leading-relaxed text-muted">${icon('phone-call', 'mt-0.5 h-4 w-4 shrink-0 text-accent')}<span>${esc(t('team.phoneSoon'))}</span></p>
      <a ${waLinkAttrs(generalUrl())} class="btn btn-wa btn-sm mt-4 w-full">${whatsappIcon('h-4 w-4')}<span>${esc(t('team.contactMain'))}</span></a>`;

  return `
  <article class="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
    <div class="relative h-44 overflow-hidden bg-surface-2">
      <img src="${esc(m.cover)}" alt="" width="800" height="600" loading="lazy" decoding="async" class="h-full w-full object-cover transition duration-700 group-hover:scale-105">
      <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"></div>
      ${m.placeholder && CONFIG.showPlaceholderNotices ? `<span class="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/60 bg-black/40 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">${icon('pencil-ruler', 'h-3 w-3')}${esc(t('team.placeholderBadge'))}</span>` : ''}
    </div>
    <div class="relative flex flex-1 flex-col px-6 pb-6">
      <div class="-mt-12 flex items-end justify-between gap-3">
        ${avatar(m)}
        <div class="mb-1 flex flex-wrap justify-end gap-1.5">${m.owner ? `<span class="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">${icon('award', 'h-3.5 w-3.5')}${esc(t('team.owner'))}</span>` : ''}${m.experienceYears ? `<span class="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">${icon('award', 'h-3.5 w-3.5')}${esc(plural('team.experience', m.experienceYears))}</span>` : ''}</div>
      </div>
      <h3 class="mt-4 text-xl font-semibold">${esc(name)}</h3>
      <p class="mt-0.5 text-sm font-semibold text-accent">${esc(loc(m.role))}</p>
      <p class="mt-3 text-sm leading-relaxed text-muted">${esc(loc(m.bio))}</p>
      ${specialties.length ? `
      <div class="mt-4">
        <p class="sr-only">${esc(t('team.specialties'))}</p>
        <ul class="flex flex-wrap gap-1.5">
          ${specialties.map((c) => `<li><a href="products.html?category=${c.id}" class="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-muted transition hover:border-primary hover:text-primary">${icon(c.icon, 'h-3 w-3')}${esc(loc(c.name))}</a></li>`).join('')}
        </ul>
      </div>` : ''}
      <div class="mt-auto border-t border-line pt-5" style="margin-top:1.5rem">${phoneBlock}</div>
    </div>
  </article>`;
}

/**
 * Full "Our carpenters" section.
 * @param {{ id?: string, bg?: string, titleKey?: string, leadKey?: string, cta?: boolean }} opts
 */
export function teamSection({ id = 'team', bg = '', titleKey = 'team.title', leadKey = 'team.lead', cta = false } = {}) {
  return `
  <section id="${id}" class="section scroll-mt-20 ${bg}" aria-labelledby="${id}-title">
    <div class="container">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="eyebrow">${esc(t('team.eyebrow'))}</p>
          <h2 id="${id}-title" class="section-title mt-3">${esc(t(titleKey))}</h2>
          <p class="section-lead">${esc(t(leadKey))}</p>
        </div>
        ${cta ? `<a href="about.html#team" class="btn btn-outline shrink-0">${icon('users', 'h-4 w-4')}<span>${esc(t('team.viewAll'))}</span></a>` : ''}
      </div>
      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        ${TEAM.map(carpenterCard).join('')}
      </div>
    </div>
  </section>`;
}

/** Carpenters that have a phone number (used in the footer). */
export const reachableCarpenters = () => TEAM.filter((m) => m.phone);
export { TEAM };

/** Premium "Meet the owner" spotlight (uses the profile with `owner: true`). */
export function ownerSpotlight({ bg = '' } = {}) {
  const m = TEAM.find((p) => p.owner);
  if (!m) return '';
  const name = loc(m.name);
  const waAttrs = m.phone && m.whatsapp ? waLinkAttrs(whatsappUrlFor(m.phone, t('team.message', { name }))) : waLinkAttrs(generalUrl());
  return `
  <section class="section ${bg}" aria-labelledby="owner-title">
    <div class="container">
      <div class="grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-lift lg:grid-cols-12">
        <div class="relative min-h-[24rem] sm:min-h-[28rem] lg:col-span-5">
          <img src="${esc(m.portrait || m.photo || m.cover)}" alt="${m.portrait || m.photo ? esc(name) : ''}" width="800" height="1000" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover ${m.portrait || m.photo ? 'object-top' : ''}">
          <div class="absolute inset-0 bg-gradient-to-t from-[#0E2219]/90 via-[#0E2219]/40 to-[#0E2219]/10"></div>
          <div class="absolute inset-x-0 bottom-0 flex items-end gap-4 p-7 sm:p-9">
            ${m.portrait || m.photo ? '' : `<span class="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/10 font-sans text-2xl font-bold tracking-wide text-white backdrop-blur" aria-hidden="true" dir="auto">${esc(initialsOf(m))}</span>`}
            <span class="text-white">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-[#D9B98C]/20 px-3 py-1 text-xs font-semibold text-[#E2C49B]">${icon('award', 'h-3.5 w-3.5')}${esc(t('team.owner'))}</span>
              <span class="mt-2 block text-sm text-white/75">${esc(loc(m.role))}</span>
            </span>
          </div>
        </div>
        <div class="relative flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
          <span class="pointer-events-none absolute end-8 top-6 font-display text-[7rem] leading-none text-primary/10" aria-hidden="true">&ldquo;</span>
          <p class="eyebrow">${esc(t('team.ownerEyebrow'))}</p>
          <h2 id="owner-title" class="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">${esc(name)}</h2>
          <div class="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-oak rtl:bg-gradient-to-l"></div>
          <p class="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">${esc(t('team.ownerText', { name }))}</p>
          ${m.phone ? `
          <a href="tel:+${esc(m.phone)}" class="mt-8 inline-flex w-fit items-center gap-3 font-sans text-2xl font-bold tabular-nums text-ink hover:text-primary sm:text-3xl" dir="ltr">${icon('phone', 'h-6 w-6 text-accent')}${esc(m.phoneDisplay || `+${m.phone}`)}</a>` : ''}
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            ${m.phone ? `<a href="tel:+${esc(m.phone)}" class="btn btn-primary" aria-label="${esc(t('team.callAria', { name }))}">${icon('phone', 'h-5 w-5')}<span>${esc(t('team.callOwner'))}</span></a>` : ''}
            <a ${waAttrs} class="btn btn-wa" aria-label="${esc(`${t('team.whatsappAria', { name })} — ${t('a11y.opensWhatsApp')}`)}">${whatsappIcon('h-5 w-5')}<span>${esc(t('team.whatsappOwner'))}</span></a>
            ${m.phone ? `<a ${saveContactAttrs(m)} class="btn btn-outline">${icon('user-plus', 'h-5 w-5')}<span>${esc(t('team.saveContact'))}</span></a>` : ''}
          </div>
        </div>
      </div>
    </div>
  </section>`;
}
