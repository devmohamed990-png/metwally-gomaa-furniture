// ---------------------------------------------------------------------------
// Language preference management.
//   languagePreference = "system" → detect device language (navigator.languages)
//   languagePreference = "ar"     → always Arabic
//   languagePreference = "en"     → always English
// The effective language is DERIVED from the preference; a manual preference
// is never overwritten by detection.
// ---------------------------------------------------------------------------
import { CONFIG } from '../config.js';
import { readPref, writePref } from './storage.js';

const KEY = CONFIG.storageKeys.language;
const PREFS = ['system', ...CONFIG.languages];
export const LANGUAGE_EVENT = 'app:languagechange';

export function getLanguagePreference() {
  const value = readPref(KEY);
  return PREFS.includes(value) ? value : CONFIG.defaultLanguagePreference;
}

/** Inspect browser languages in preference order; first supported wins, else default. */
export function detectDeviceLanguage(nav = window.navigator) {
  const list = nav.languages && nav.languages.length ? nav.languages : [nav.language];
  for (const tag of list) {
    const base = String(tag || '').toLowerCase().split('-')[0];
    if (CONFIG.languages.includes(base)) return base;
  }
  return CONFIG.defaultLanguage;
}

export function getEffectiveLanguage() {
  const pref = getLanguagePreference();
  return pref === 'system' ? detectDeviceLanguage() : pref;
}

export const isRtl = (lang) => CONFIG.rtlLanguages.includes(lang);

let current = null;

/** Apply effective language to <html> and notify listeners if it changed. */
export function applyLanguage({ force = false } = {}) {
  const lang = getEffectiveLanguage();
  const root = document.documentElement;
  root.lang = lang;
  root.dir = isRtl(lang) ? 'rtl' : 'ltr';
  if (force || lang !== current) {
    const previous = current;
    current = lang;
    if (previous !== null || force) {
      document.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: { lang } }));
    }
  }
  return lang;
}

export function setLanguagePreference(pref) {
  if (!PREFS.includes(pref)) return;
  writePref(KEY, pref);
  applyLanguage();
  // Preference label (e.g. "Automatic") may change even if language didn't.
  document.dispatchEvent(new CustomEvent('app:preferencechange'));
}

export function initLanguage() {
  current = null;
  applyLanguage();
  // Follow device language changes while in "system" mode.
  window.addEventListener('languagechange', () => {
    if (getLanguagePreference() === 'system') applyLanguage();
  });
  // Sync across open tabs.
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      applyLanguage();
      document.dispatchEvent(new CustomEvent('app:preferencechange'));
    }
  });
  return current;
}

export const getCurrentLanguage = () => current || getEffectiveLanguage();
