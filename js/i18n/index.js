// ---------------------------------------------------------------------------
// i18n runtime: t(), plural(), loc(), and declarative DOM translation.
//
// Static HTML can use:
//   data-i18n="nav.home"                         → textContent
//   data-i18n-attr="placeholder:products.searchPlaceholder;aria-label:..."
// ---------------------------------------------------------------------------
import en from './en.js';
import ar from './ar.js';
import { CONFIG } from '../config.js';
import { getCurrentLanguage } from '../preferences/language.js';

const DICTS = { en, ar };


const lookup = (dict, key) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict);
const interpolate = (str, vars) =>
  String(str).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? String(vars[k]) : m));

export const lang = () => getCurrentLanguage();

/** Brand name in the current language (used as a default {brand} var). */
export const brand = () => loc(CONFIG.business.name);

/** Raw value (string, array or object) for a key, falling back to English. */
export function tr(key) {
  const v = lookup(DICTS[lang()], key);
  return v === undefined ? lookup(DICTS.en, key) : v;
}

/** Translate a key to a string with {var} interpolation. */
export function t(key, vars = {}) {
  const v = tr(key);
  if (v === undefined) {
    if (typeof console !== 'undefined') console.warn(`[i18n] Missing key: ${key}`);
    return key;
  }
  if (typeof v !== 'string') return key;
  return interpolate(v, { brand: brand(), ...vars });
}

/** Plural-aware translation. The key's value is { zero?, one, two?, few?, many?, other }. */
export function plural(key, count, vars = {}) {
  const forms = tr(key);
  if (!forms || typeof forms !== 'object') return t(key, { n: formatNumber(count), ...vars });
  let form = count === 0 && forms.zero ? 'zero' : new Intl.PluralRules(lang()).select(count);
  if (!forms[form]) form = 'other';
  return interpolate(forms[form], { brand: brand(), n: formatNumber(count), ...vars });
}

/** Pick the current-language value from a { en, ar } object (falls back to English). */
export function loc(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[lang()] ?? field.en ?? '';
}

export const formatNumber = (n) => new Intl.NumberFormat(lang() === 'ar' ? 'ar-EG' : 'en').format(n);

/** Apply data-i18n / data-i18n-attr translations within a root element. */
export function translateDom(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

/** Update <title>, meta description and Open Graph tags for the current language. */
export function setMeta({ title, description }) {
  document.title = title;
  const set = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  };
  set('meta[name="description"]', description);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', description);
  set('meta[property="og:locale"]', lang() === 'ar' ? 'ar_EG' : 'en_US');
  set('meta[property="og:locale:alternate"]', lang() === 'ar' ? 'en_US' : 'ar_EG');
  set('meta[property="og:site_name"]', brand());
  set('meta[name="twitter:title"]', title);
  set('meta[name="twitter:description"]', description);
}
