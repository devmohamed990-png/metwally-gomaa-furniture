// ---------------------------------------------------------------------------
// Boot script — loaded synchronously in <head> BEFORE the stylesheet renders.
// Applies the effective theme + language/direction immediately so there is
// no flash of the wrong theme or layout direction. Keep it tiny and
// dependency-free. Storage keys must match js/config.js.
// ---------------------------------------------------------------------------
(function () {
  var doc = document.documentElement;
  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }

  // Theme
  var themePref = read('themePreference');
  if (themePref !== 'light' && themePref !== 'dark') themePref = 'system';
  var dark = themePref === 'dark' ||
    (themePref === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  if (dark) doc.classList.add('dark');
  doc.style.colorScheme = dark ? 'dark' : 'light';

  // Language
  var langPref = read('languagePreference');
  var lang = 'en';
  if (langPref === 'ar' || langPref === 'en') {
    lang = langPref;
  } else {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var base = String(list[i] || '').toLowerCase().split('-')[0];
      if (base === 'ar' || base === 'en') { lang = base; break; }
    }
  }
  doc.lang = lang;
  doc.dir = lang === 'ar' ? 'rtl' : 'ltr';

  // Hide content until the app has rendered translations (fallback after 2.5s).
  doc.classList.add('i18n-pending');
  setTimeout(function () { doc.classList.remove('i18n-pending'); }, 2500);
})();
