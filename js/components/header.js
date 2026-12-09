// ---------------------------------------------------------------------------
// Site header: brand, navigation, language + theme menus, WhatsApp CTA and a
// mobile drawer. Re-rendered whenever language/theme/preferences change.
// ---------------------------------------------------------------------------
import { t, brand, loc } from '../i18n/index.js';
import { CONFIG } from '../config.js';
import { icon, whatsappIcon } from './icons.js';
import { esc } from '../utils.js';
import { generalUrl, waLinkAttrs } from '../whatsapp.js';
import { getLanguagePreference, setLanguagePreference } from '../preferences/language.js';
import { getThemePreference, getEffectiveTheme, setThemePreference } from '../preferences/theme.js';
import { logoMark } from './logo.js';

export const NAV = [
  { id: 'home', href: 'index.html', key: 'nav.home', icon: 'home' },
  { id: 'products', href: 'products.html', key: 'nav.products', icon: 'armchair' },
  { id: 'team', href: 'about.html#team', key: 'nav.team', icon: 'users' },
  { id: 'about', href: 'about.html', key: 'nav.about', icon: 'info' },
  { id: 'contact', href: 'contact.html', key: 'nav.contact', icon: 'message-circle' },
];

const LANG_OPTIONS = [
  { value: 'system', icon: 'monitor', key: 'prefs.language.system' },
  { value: 'ar', short: 'ع', key: 'prefs.language.ar', lang: 'ar' },
  { value: 'en', short: 'EN', key: 'prefs.language.en', lang: 'en' },
];
const THEME_OPTIONS = [
  { value: 'light', icon: 'sun', key: 'prefs.theme.light' },
  { value: 'dark', icon: 'moon', key: 'prefs.theme.dark' },
  { value: 'system', icon: 'monitor', key: 'prefs.theme.system' },
];

const state = { page: 'home', drawerOpen: false };

function optionLeading(o) {
  if (o.icon) return icon(o.icon, 'h-4 w-4 text-muted');
  return `<span class="inline-flex h-4 w-4 items-center justify-center text-[11px] font-bold text-muted" aria-hidden="true">${esc(o.short)}</span>`;
}

function menu({ id, label, buttonContent, options, current }) {
  const items = options.map((o) => `
      <button type="button" role="menuitemradio" class="menu-item" data-value="${o.value}" aria-checked="${o.value === current}" ${o.lang ? `lang="${o.lang}"` : ''} tabindex="-1">
        ${optionLeading(o)}
        <span class="flex-1">${esc(t(o.key))}</span>
        ${o.value === current ? icon('check', 'h-4 w-4') : '<span class="h-4 w-4"></span>'}
      </button>`).join('');
  return `
    <div class="relative" data-menu="${id}">
      <button type="button" id="${id}-btn" class="icon-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="${id}-menu" aria-label="${esc(label)}" title="${esc(label)}">
        ${buttonContent}
      </button>
      <div id="${id}-menu" class="menu hidden" role="menu" aria-label="${esc(label)}">
        <p class="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-muted">${esc(label)}</p>
        ${items}
      </div>
    </div>`;
}

function segmented(name, label, options, current) {
  return `
    <fieldset>
      <legend class="mb-2 text-sm font-semibold text-muted">${esc(label)}</legend>
      <div class="grid grid-cols-3 gap-2">
        ${options.map((o) => `
          <label class="cursor-pointer">
            <input type="radio" class="peer sr-only" name="${name}" value="${o.value}" ${o.value === current ? 'checked' : ''}>
            <span class="flex flex-col items-center gap-1 rounded-2xl border border-line bg-surface px-2 py-3 text-center text-xs font-medium text-ink transition peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary" ${o.lang ? `lang="${o.lang}"` : ''}>
              ${optionLeading(o)}${esc(t(o.key))}
            </span>
          </label>`).join('')}
      </div>
    </fieldset>`;
}

export function headerHtml() {
  const langPref = getLanguagePreference();
  const themePref = getThemePreference();
  const themeIcon = themePref === 'system' ? 'monitor' : getEffectiveTheme() === 'dark' ? 'moon' : 'sun';
  const nav = NAV.map((n) => `<a href="${n.href}" class="nav-link group" ${state.page === n.id ? 'aria-current="page"' : ''}>${icon(n.icon, `h-[1.05rem] w-[1.05rem] transition ${state.page === n.id ? 'text-primary' : 'text-muted/80 group-hover:text-primary'}`)}<span>${esc(t(n.key))}</span></a>`).join('');
  const mobileNav = NAV.map((n) => `
    <a href="${n.href}" class="flex items-center gap-4 rounded-2xl px-3 py-2.5 text-lg font-medium ${state.page === n.id ? 'bg-primary-soft text-primary' : 'text-ink hover:bg-surface-2'}" ${state.page === n.id ? 'aria-current="page"' : ''}>
      <span class="flex h-10 w-10 items-center justify-center rounded-xl ${state.page === n.id ? 'bg-primary text-primary-ink' : 'bg-surface-2 text-primary'}">${icon(n.icon, 'h-5 w-5')}</span>
      <span class="flex-1">${esc(t(n.key))}</span>${icon('chevron-right', 'h-5 w-5 flip-rtl opacity-50')}
    </a>`).join('');

  return `
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-ink">${esc(t('a11y.skipToContent'))}</a>
  <header class="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
    <div class="container flex h-[4.5rem] items-center gap-3">
      <a href="index.html" class="flex min-w-0 items-center gap-3" aria-label="${esc(t('a11y.home'))}">
        ${logoMark('h-10 w-10 shrink-0')}
        <span class="min-w-0 leading-tight">
          <span class="block truncate font-display text-lg font-semibold text-ink">${esc(brand())}</span>
          <span class="block truncate text-xs text-muted">${esc(loc(CONFIG.business.tagline))}</span>
        </span>
      </a>

      <nav class="ms-4 hidden items-center gap-0.5 lg:flex xl:ms-8" aria-label="${esc(t('a11y.mainNav'))}">${nav}</nav>

      <div class="ms-auto flex items-center gap-2">
        ${menu({ id: 'lang', label: t('prefs.language.label'), buttonContent: icon('languages', 'h-[1.15rem] w-[1.15rem]'), options: LANG_OPTIONS, current: langPref })}
        ${menu({ id: 'theme', label: t('prefs.theme.label'), buttonContent: icon(themeIcon, 'h-[1.15rem] w-[1.15rem]'), options: THEME_OPTIONS, current: themePref })}
        <a ${waLinkAttrs(generalUrl())} class="btn btn-wa btn-sm hidden sm:inline-flex" aria-label="${esc(`${t('header.whatsapp')} — ${t('a11y.opensWhatsApp')}`)}">
          ${whatsappIcon('h-4 w-4')}<span>${esc(t('header.whatsapp'))}</span>
        </a>
        <button type="button" id="drawer-btn" class="icon-btn lg:hidden" aria-expanded="${state.drawerOpen}" aria-controls="mobile-drawer" aria-label="${esc(t(state.drawerOpen ? 'a11y.closeMenu' : 'a11y.openMenu'))}">
          ${icon(state.drawerOpen ? 'x' : 'menu', 'h-5 w-5')}
        </button>
      </div>
    </div>

    <div id="mobile-drawer" class="${state.drawerOpen ? '' : 'hidden'} max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-bg lg:hidden">
      <div class="container space-y-6 py-6">
        <nav class="space-y-1" aria-label="${esc(t('a11y.mainNav'))}">${mobileNav}</nav>
        ${segmented('m-lang', t('prefs.language.label'), LANG_OPTIONS, langPref)}
        ${segmented('m-theme', t('prefs.theme.label'), THEME_OPTIONS, themePref)}
        <a ${waLinkAttrs(generalUrl())} class="btn btn-wa w-full">${whatsappIcon('h-5 w-5')}<span>${esc(t('hero.secondaryCta'))}</span></a>
      </div>
    </div>
  </header>`;
}

// ---------- behaviour -------------------------------------------------------
let mount = null;
let globalBound = false;

function closeMenus(except) {
  mount.querySelectorAll('[data-menu]').forEach((wrap) => {
    if (wrap === except) return;
    wrap.querySelector('[role="menu"]').classList.add('hidden');
    wrap.querySelector('[aria-haspopup]').setAttribute('aria-expanded', 'false');
  });
}

function openMenu(wrap, focusIndex) {
  closeMenus(wrap);
  const btn = wrap.querySelector('[aria-haspopup]');
  const list = wrap.querySelector('[role="menu"]');
  list.classList.remove('hidden');
  btn.setAttribute('aria-expanded', 'true');
  const items = [...list.querySelectorAll('[role="menuitemradio"]')];
  const checked = items.findIndex((i) => i.getAttribute('aria-checked') === 'true');
  const idx = focusIndex === 'last' ? items.length - 1 : focusIndex === 'first' ? 0 : Math.max(0, checked);
  items[idx]?.focus();
}

function choose(menuId, value) {
  if (menuId === 'lang') setLanguagePreference(value);
  else setThemePreference(value);
  render();
  document.getElementById(`${menuId}-btn`)?.focus();
}

function bind() {
  mount.querySelectorAll('[data-menu]').forEach((wrap) => {
    const id = wrap.dataset.menu;
    const btn = wrap.querySelector('[aria-haspopup]');
    const list = wrap.querySelector('[role="menu"]');
    const items = () => [...list.querySelectorAll('[role="menuitemradio"]')];
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.getAttribute('aria-expanded') === 'true') closeMenus();
      else openMenu(wrap);
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); openMenu(wrap, 'first'); }
      if (e.key === 'ArrowUp') { e.preventDefault(); openMenu(wrap, 'last'); }
    });
    list.addEventListener('click', (e) => {
      const item = e.target.closest('[role="menuitemradio"]');
      if (item) choose(id, item.dataset.value);
    });
    list.addEventListener('keydown', (e) => {
      const all = items();
      const i = all.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); all[(i + 1) % all.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); all[(i - 1 + all.length) % all.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); all[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); all[all.length - 1].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeMenus(); btn.focus(); }
      else if (e.key === 'Tab') closeMenus();
      else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (document.activeElement?.dataset.value) choose(id, document.activeElement.dataset.value);
      }
    });
  });

  mount.querySelector('#drawer-btn')?.addEventListener('click', () => {
    state.drawerOpen = !state.drawerOpen;
    render();
    mount.querySelector('#drawer-btn')?.focus();
  });
  for (const [name, setter] of [['m-lang', setLanguagePreference], ['m-theme', setThemePreference]]) {
    mount.querySelectorAll(`input[name="${name}"]`).forEach((input) =>
      input.addEventListener('change', () => {
        setter(input.value);
        render();
        mount.querySelector(`input[name="${name}"][value="${input.value}"]`)?.focus();
      }));
  }
}

export function render() {
  if (!mount) return;
  mount.innerHTML = headerHtml();
  bind();
}

export function initHeader(el, page) {
  mount = el;
  state.page = page;
  render();
  if (globalBound) return;
  globalBound = true;
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-menu]')) closeMenus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.drawerOpen) {
      state.drawerOpen = false;
      render();
      mount.querySelector('#drawer-btn')?.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener?.('change', (e) => {
    if (e.matches && state.drawerOpen) {
      state.drawerOpen = false;
      render();
    }
  });
}
