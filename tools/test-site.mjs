// End-to-end smoke tests using a locally installed Chrome/Edge (puppeteer-core).
// Run: node tools/test-site.mjs   (screenshots → tools/screens/)
import http from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SHOTS = join(ROOT, 'tools', 'screens');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = normalize(join(ROOT, decodeURIComponent(url.pathname)));
  if (url.pathname.endsWith('/')) p = join(p, 'index.html');
  try {
    const body = await readFile(p);
    res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('not found');
  }
});
await new Promise((r) => server.listen(0, r));
const BASE = `http://localhost:${server.address().port}/`;
await mkdir(SHOTS, { recursive: true });

const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ['--no-sandbox', '--font-render-hinting=none'] });

let failures = 0, passes = 0;
const ok = (cond, msg) => { if (cond) passes++; else { failures++; console.log('  ✗', msg); } };

async function newPage({ languages = ['en-US'], dark = false, storage = {}, width = 1366, height = 900, mobile = false } = {}) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: dark ? 'dark' : 'light' }]);
  await page.evaluateOnNewDocument((langs, store) => {
    Object.defineProperty(navigator, 'languages', { get: () => langs });
    Object.defineProperty(navigator, 'language', { get: () => langs[0] });
    sessionStorage.setItem('introSeen', '1'); // skip intro curtain in tests
    if (!sessionStorage.getItem('__seeded')) {
      localStorage.clear();
      for (const [k, v] of Object.entries(store)) localStorage.setItem(k, v);
      sessionStorage.setItem('__seeded', '1');
    }
  }, languages, storage);
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') page.errors.push(m.text()); });
  page.on('requestfailed', (r) => { if (!r.url().includes('fonts.g')) page.errors.push('request failed ' + r.url()); });
  page.on('response', (r) => { if (r.status() >= 400) page.errors.push(`${r.status()} ${r.url()}`); });
  return page;
}
const go = async (page, path) => { await page.goto(BASE + path, { waitUntil: 'networkidle0' }); };
const scrollThrough = async (page) => {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 1600));
  });
};
const htmlState = (page) => page.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, dark: document.documentElement.classList.contains('dark'), pending: document.documentElement.classList.contains('i18n-pending'), title: document.title }));

// 1) Every page × 4 combinations
const pages = ['index.html', 'products.html', 'product-details.html?product=cane-headboard-bedroom', 'about.html', 'contact.html'];
for (const [lang, dark] of [['en', false], ['en', true], ['ar', false], ['ar', true]]) {
  console.log(`• ${lang} + ${dark ? 'dark' : 'light'}`);
  for (const path of pages) {
    const page = await newPage({ languages: [lang === 'ar' ? 'ar-EG' : 'en-US'], dark });
    await go(page, path);
    const s = await htmlState(page);
    ok(s.lang === lang && s.dir === (lang === 'ar' ? 'rtl' : 'ltr'), `${path}: lang/dir ${s.lang}/${s.dir}`);
    ok(s.dark === dark, `${path}: dark=${s.dark}`);
    ok(!s.pending, `${path}: still pending`);
    ok(page.errors.length === 0, `${path}: errors ${page.errors.join(' | ')}`);
    // Overflow check (horizontal scroll = broken layout)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(overflow <= 0, `${path}: horizontal overflow ${overflow}px`);
    // Untranslated keys leaking into UI
    const leaked = await page.evaluate(() => (document.body.innerText.match(/\b(?:nav|home|product|products|contact|about|meta|prefs|a11y|whatsapp|footer|notices)\.[a-zA-Z.]+/g) || []));
    ok(leaked.length === 0, `${path}: leaked keys ${leaked.join(', ')}`);
    // WhatsApp links
    const wa = await page.$$eval('a[href*="wa.me"]', (as) => as.map((a) => ({ href: a.href, target: a.target })));
    ok(wa.length >= 3, `${path}: expected WhatsApp links, got ${wa.length}`);
    const allowed = ['201276896358', '201055787531'];
    ok(wa.every((l) => allowed.some((n) => l.href.startsWith(`https://wa.me/${n}`)) && l.target === '_blank'), `${path}: bad WhatsApp link`);
    // Internal links resolve
    const hrefs = await page.$$eval('a[href]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
    for (const h of hrefs) {
      if (/^(https?:|mailto:|tel:|data:|#)/.test(h)) continue;
      const file = h.split(/[?#]/)[0];
      ok(existsSync(join(ROOT, file)), `${path}: broken link ${h}`);
    }
    // Images loaded
    const broken = await page.$$eval('img', (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.src));
    ok(broken.length === 0, `${path}: broken images ${broken}`);
    const name = `${path.split(/[.?]/)[0]}-${lang}-${dark ? 'dark' : 'light'}`;
    if (path === 'index.html') await scrollThrough(page);
    if (path === 'index.html' || path.startsWith('product-details') || (lang === 'ar' && dark)) await page.screenshot({ path: join(SHOTS, `${name}.png`), fullPage: path === 'index.html' });
    await page.close();
  }
}

// 2) Language detection rules
console.log('• language detection');
for (const [langs, expected] of [[['ar-EG'], 'ar'], [['ar-SA', 'en-US'], 'ar'], [['en-GB'], 'en'], [['fr-FR', 'ar-EG'], 'ar'], [['fr-FR', 'de-DE'], 'en'], [['de'], 'en']]) {
  const page = await newPage({ languages: langs });
  await go(page, 'index.html');
  const s = await htmlState(page);
  ok(s.lang === expected, `languages ${langs} → ${s.lang}, expected ${expected}`);
  await page.close();
}

// 3) Manual switching keeps page/product + persists; theme independent
console.log('• manual switching & persistence');
{
  const page = await newPage({ languages: ['en-US'], dark: false });
  await go(page, 'product-details.html?product=slatted-tv-wall-unit');
  // theme → dark via menu
  await page.click('#theme-btn');
  await page.click('#theme-menu [data-value="dark"]');
  let s = await htmlState(page);
  ok(s.dark, 'theme menu → dark');
  // language → Arabic via menu
  await page.click('#lang-btn');
  await page.click('#lang-menu [data-value="ar"]');
  s = await htmlState(page);
  ok(s.lang === 'ar' && s.dir === 'rtl', 'language menu → ar/rtl');
  ok(s.dark, 'language switch preserved theme');
  ok(page.url().includes('product=slatted-tv-wall-unit'), 'URL/product preserved');
  const h1 = await page.$eval('main h1', (e) => e.textContent.trim());
  ok(h1 === 'وحدة تلفزيون جدارية بشرائح', `product name localized: ${h1}`);
  ok(s.title.includes('وحدة تلفزيون'), `title localized: ${s.title}`);
  const waHref = await page.$eval('main a[href*="wa.me"]', (a) => a.href);
  const text = decodeURIComponent(new URL(waHref).searchParams.get('text'));
  ok(text.includes('وحدة تلفزيون جدارية بشرائح'), `Arabic WhatsApp message has product name: ${text}`);
  const store = await page.evaluate(() => ({ l: localStorage.getItem('languagePreference'), t: localStorage.getItem('themePreference') }));
  ok(store.l === 'ar' && store.t === 'dark', `stored prefs ${JSON.stringify(store)}`);
  // reload → persisted despite English device
  await page.reload({ waitUntil: 'networkidle0' });
  s = await htmlState(page);
  ok(s.lang === 'ar' && s.dark, 'prefs persist across reload');
  // theme switch does not reset language
  await page.click('#theme-btn');
  await page.click('#theme-menu [data-value="light"]');
  s = await htmlState(page);
  ok(s.lang === 'ar' && !s.dark, 'theme switch kept language');
  // back to system/automatic
  await page.click('#lang-btn');
  await page.click('#lang-menu [data-value="system"]');
  await page.click('#theme-btn');
  await page.click('#theme-menu [data-value="system"]');
  s = await htmlState(page);
  const store2 = await page.evaluate(() => ({ l: localStorage.getItem('languagePreference'), t: localStorage.getItem('themePreference') }));
  ok(s.lang === 'en' && !s.dark && store2.l === 'system' && store2.t === 'system', `system mode restored ${JSON.stringify({ ...s, ...store2 })}`);
  // keyboard: open language menu with ArrowDown, Escape closes and returns focus
  await page.focus('#lang-btn');
  await page.keyboard.press('ArrowDown');
  const menuOpen = await page.$eval('#lang-menu', (m) => !m.classList.contains('hidden'));
  ok(menuOpen, 'keyboard opens menu');
  await page.keyboard.press('Escape');
  const focused = await page.evaluate(() => document.activeElement.id);
  ok(focused === 'lang-btn', `escape returns focus (${focused})`);
  ok(page.errors.length === 0, `switching errors ${page.errors}`);
  await page.close();
}

// 4) System theme follows device when preference = system
console.log('• theme detection');
{
  const page = await newPage({ dark: true });
  await go(page, 'index.html');
  ok((await htmlState(page)).dark, 'device dark → dark');
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await new Promise((r) => setTimeout(r, 100));
  ok(!(await htmlState(page)).dark, 'live device change followed in system mode');
  await page.close();
  const p2 = await newPage({ dark: true, storage: { themePreference: 'light' } });
  await go(p2, 'index.html');
  ok(!(await htmlState(p2)).dark, 'manual light overrides dark device');
  await p2.close();
}

// 5) Catalog filtering + search + empty state
console.log('• catalog');
{
  const page = await newPage();
  await go(page, 'products.html');
  const count = () => page.$$eval('#product-grid article', (a) => a.length);
  const total = () => page.$eval('#results-count', (p) => Number(p.textContent.replace(/[^0-9]/g, '')));
  ok((await total()) === 400, `all 400 products counted (${await total()})`);
  ok((await count()) === 24, 'first page shows 24 cards');
  await page.click('[data-action="load-more"]');
  await new Promise((r) => setTimeout(r, 300));
  ok((await count()) === 48, 'load more adds 24 cards');
  const imgs = await page.$$eval('#product-grid article img', (a) => a.map((i) => i.getAttribute('src')));
  ok(new Set(imgs).size === imgs.length, 'no repeated product images on the page');
  const chips = await page.$$eval('[data-category]', (c) => c.map((x) => x.dataset.category));
  ok(chips.length === 9, `chips = all + 8 categories (${chips.length})`);
  await page.click('[data-category="kitchens"]');
  ok((await total()) === 50, 'kitchen filter → 50');
  ok(page.url().includes('category=kitchens'), 'filter in URL');
  await page.type('#search', 'zzzz');
  await new Promise((r) => setTimeout(r, 300));
  ok((await page.$('[data-action="reset"]')) !== null, 'empty state shown');
  await page.click('[data-action="reset"]');
  ok((await total()) === 400, 'reset restores all');
  await page.type('#search', 'door');
  await new Promise((r) => setTimeout(r, 300));
  ok((await total()) > 5, 'search "door" finds doors');
  await page.click('#clear-search');
  await page.type('#search', 'مطبخ');
  await new Promise((r) => setTimeout(r, 300));
  ok((await total()) >= 4, 'Arabic search "مطبخ" finds kitchens');
  await page.click('#clear-search');
  await page.type('#search', 'mg-do-027');
  await new Promise((r) => setTimeout(r, 300));
  ok((await count()) === 1, 'search by product code → 1');
  await page.click('#clear-search');
  await page.type('#search', 'MGDO027');
  await new Promise((r) => setTimeout(r, 300));
  ok((await count()) === 1, 'search by code without dashes → 1');
  const codes = await page.$$eval('main article span[dir="ltr"].font-mono', (s) => s.map((x) => x.textContent.replace(/^.*: /, '')));
  ok(codes.length === 1 && /MG-DO-027$/.test(codes[0]), `card shows product code ${codes}`);
  await go(page, 'product-details.html?code=MG-BR-001');
  ok((await page.$eval('#product-code', (e) => e.textContent)) === 'MG-BR-001', 'product page opens by ?code= and shows the code');
  const msg = await page.$eval('main a.btn-wa[data-wa-product]', (a) => decodeURIComponent(a.href));
  ok(msg.includes('MG-BR-001'), 'WhatsApp inquiry includes the product code');
  await go(page, 'products.html');
  await go(page, 'products.html?category=wardrobes');
  ok((await total()) === 50, 'category from URL');
  const bg = () => page.$eval('#products-hero-bg', (i) => i.getAttribute('src'));
  ok((await bg()).endsWith('banners/wardrobes.webp'), 'header uses the category banner');
  await page.click('[data-category="doors"]');
  await new Promise((r) => setTimeout(r, 900));
  ok((await bg()).endsWith('banners/doors.webp'), 'header banner switches with the category');
  ok(existsSync(join(ROOT, 'assets/images/categories/banners/all.webp')), 'default banner exists');
  await page.close();
}

// 6) Product details: thumbnails, related, not found
console.log('• product details');
{
  const page = await newPage();
  await go(page, 'product-details.html?product=six-seat-dining-table');
  await page.click('[data-thumb="2"]');
  const src = await page.$eval('#main-image', (i) => i.getAttribute('src'));
  ok(src.endsWith('six-seat-dining-table-3.webp'), 'thumbnail switches main image');
  const related = await page.$$eval('section[aria-labelledby="related-title"] article', (a) => a.length);
  ok(related === 4, `related products ${related}`);
  const specs = await page.evaluate(() => document.body.innerText.includes('Details on request'));
  ok(specs, 'no invented specs; request notice shown');
  const floating = await page.$eval('#floating-whatsapp a', (a) => decodeURIComponent(a.href));
  ok(floating.includes('Six-Seat Dining Table'), 'floating button uses product message');
  await go(page, 'product-details.html?product=nope');
  ok(await page.evaluate(() => document.body.innerText.includes('Design not found')), 'not-found state');
  await page.close();
}

// 6b) Carpenters section + nav icons + footer
console.log('• carpenters & footer');
{
  const page = await newPage();
  await go(page, 'about.html#team');
  ok((await page.$$eval('#team article', (a) => a.length)) === 3, 'three carpenter profiles on About');
  const inView = await page.$eval('#team', (el) => { const r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; });
  ok(inView, 'about.html#team scrolls to the carpenters section');
  ok((await page.$$eval('header nav a svg', (a) => a.length)) >= 5, 'navbar links have icons');
  ok((await page.$$eval('footer [data-top]', (a) => a.length)) === 1, 'footer back-to-top present');
  await go(page, 'index.html');
  ok((await page.$$eval('#team article', (a) => a.length)) === 3, 'carpenters section on home');
  await go(page, 'contact.html');
  ok((await page.$$eval('#carpenters article', (a) => a.length)) === 3, 'carpenters section on contact');
  ok(page.errors.length === 0, `carpenter errors ${page.errors}`);

  // Owner spotlight, vCards, structured data, scroll-to-top
  await go(page, 'index.html');
  ok((await page.$eval('#owner-title', (h) => h.textContent.trim())) === 'Metwally Gomaa', 'owner spotlight shows the owner name');
  const vcards = await page.$$eval('a[download$=".vcf"]', (as) => as.map((a) => decodeURIComponent(a.href)));
  ok(vcards.length >= 3 && vcards.every((v) => v.startsWith('data:text/vcard') && v.includes('TEL;')), `vCard links valid (${vcards.length})`);
  ok(vcards.some((v) => v.includes('+201276896358')) && vcards.some((v) => v.includes('+201055787531')), 'vCards carry the carpenters numbers');
  const ld = await page.$eval('#ld-business', (s) => JSON.parse(s.textContent));
  ok(ld['@type'] === 'HomeAndConstructionBusiness' && ld.founder?.telephone === '+201276896358' && ld.employee.length === 3, 'business JSON-LD');
  const topBtn = () => page.$eval('[data-scroll-top]', (b) => getComputedStyle(b).opacity);
  ok((await topBtn()) === '0', 'scroll-top arrow hidden at top');
  await page.evaluate(() => window.scrollTo({ top: 2000, behavior: 'instant' }));
  await new Promise((r) => setTimeout(r, 500));
  ok(Number(await topBtn()) > 0.9, 'scroll-top arrow visible after scrolling');
  await page.click('[data-scroll-top]');
  await new Promise((r) => setTimeout(r, 1500));
  ok((await page.evaluate(() => window.scrollY)) < 5, 'scroll-top arrow returns to the top in one click');
  await go(page, 'product-details.html?product=fluted-pivot-door');
  const bc = await page.$eval('#ld-breadcrumb', (s) => JSON.parse(s.textContent));
  ok(bc.itemListElement.length === 4, 'product breadcrumb JSON-LD');
  // Sizes: on-request block + card chips (no sizes are configured yet)
  ok((await page.$$eval('[data-size]', (a) => a.length)) === 1, 'product page has a size block');
  ok((await page.$$eval('#related-title ~ div article', (a) => a.length)) > 0, 'related cards render');
  // Share pages carry the product photo as og:image
  const share = readFileSync(join(ROOT, 'p/fluted-pivot-door.html'), 'utf8');
  ok(/og:image" content="[^"]*share\/fluted-pivot-door\.jpg"/.test(share) && share.includes('product-details.html?product=fluted-pivot-door'), 'share page has product og:image + redirect');
  ok(existsSync(join(ROOT, 'assets/images/share/fluted-pivot-door.jpg')), 'share JPEG exists');
  const inquiry = await page.$eval('main a.btn-wa', (a) => decodeURIComponent(a.href));
  ok(inquiry.includes('/p/fluted-pivot-door.html'), 'product inquiry message links the photo share page');
  // Clicking "Inquire" copies the product photo (PNG) to the clipboard + shows a toast
  await browser.defaultBrowserContext().overridePermissions(BASE.replace(/\/$/, ''), ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write']);
  await page.evaluate(() => { window.open = () => null; document.querySelectorAll('a[target="_blank"]').forEach((a) => a.removeAttribute('target')); });
  await page.$eval('main a.btn-wa[data-wa-product]', (a) => { a.addEventListener('click', (e) => e.preventDefault()); });
  await page.hover('main a.btn-wa[data-wa-product]');
  await new Promise((r) => setTimeout(r, 600));
  await page.click('main a.btn-wa[data-wa-product]');
  await new Promise((r) => setTimeout(r, 1200));
  const clip = await page.evaluate(async () => {
    const items = await navigator.clipboard.read();
    const blob = await items[0].getType('image/png');
    return { type: blob.type, size: blob.size };
  }).catch((e) => ({ error: String(e) }));
  ok(clip.type === 'image/png' && clip.size > 10000, `Inquire copies the product photo to the clipboard ${JSON.stringify(clip)}`);
  ok(/copied/i.test(await page.$eval('#wa-photo-toast', (el) => el.textContent).catch(() => '')), 'photo-copied toast shown');
  ok(page.errors.length === 0, `seo errors ${page.errors}`);
  await page.close();
}

// 7) Mobile drawer + screenshots
console.log('• mobile');
{
  const page = await newPage({ width: 390, height: 844, mobile: true, languages: ['ar-EG'] });
  await go(page, 'index.html');
  await page.screenshot({ path: join(SHOTS, 'mobile-home-ar.png') });
  await page.click('#drawer-btn');
  ok(await page.$eval('#mobile-drawer', (d) => !d.classList.contains('hidden')), 'drawer opens');
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: join(SHOTS, 'mobile-drawer-ar.png') });
  await page.$eval('input[name="m-theme"][value="dark"] + span', (el) => el.scrollIntoView({ block: 'center' }));
  await page.click('input[name="m-theme"][value="dark"] + span');
  ok((await htmlState(page)).dark, 'drawer theme control works');
  ok(await page.$eval('#mobile-drawer', (d) => !d.classList.contains('hidden')), 'drawer stays open after change');
  await go(page, 'products.html');
  await page.screenshot({ path: join(SHOTS, 'mobile-products-ar-dark.png'), fullPage: false });
  await page.close();
}

console.log(`\n${passes} passed, ${failures} failed`);
await browser.close();
server.close();
process.exit(failures ? 1 : 0);
