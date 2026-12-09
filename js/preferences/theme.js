// ---------------------------------------------------------------------------
// Theme preference management.
//   themePreference = "system" → follow prefers-color-scheme
//   themePreference = "light"  → always light
//   themePreference = "dark"   → always dark
// The effective theme is DERIVED from the preference; a manual preference is
// never overwritten by device detection. Independent from the language.
// ---------------------------------------------------------------------------
import { CONFIG } from '../config.js';
import { readPref, writePref } from './storage.js';

const KEY = CONFIG.storageKeys.theme;
const PREFS = ['system', ...CONFIG.themes];
const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
export const THEME_EVENT = 'app:themechange';

export function getThemePreference() {
  const value = readPref(KEY);
  return PREFS.includes(value) ? value : CONFIG.defaultThemePreference;
}

export const detectDeviceTheme = () => (media && media.matches ? 'dark' : 'light');

export function getEffectiveTheme() {
  const pref = getThemePreference();
  return pref === 'system' ? detectDeviceTheme() : pref;
}

export function applyTheme() {
  const theme = getEffectiveTheme();
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0F1512' : '#F6F7F4');
  document.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: { theme } }));
  return theme;
}

export function setThemePreference(pref) {
  if (!PREFS.includes(pref)) return;
  writePref(KEY, pref);
  applyTheme();
}

export function initTheme() {
  applyTheme();
  const onChange = () => {
    if (getThemePreference() === 'system') applyTheme();
  };
  if (media) {
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  }
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) applyTheme();
  });
}
