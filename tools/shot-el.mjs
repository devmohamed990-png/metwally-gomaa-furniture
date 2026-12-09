// Element screenshot helper: node tools/shot-el.mjs <page> <lang> <theme> <width> <selector> <out>
import puppeteer from 'puppeteer-core';
const [,, path = 'index.html', lang = 'en', theme = 'light', width = '1366', sel = 'body', out = 'tools/screens/el.png'] = process.argv;
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const w = +width;
await p.setViewport({ width: w, height: 900, isMobile: w < 500, hasTouch: w < 500 });
await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }]);
await p.evaluateOnNewDocument((l) => { Object.defineProperty(navigator, 'languages', { get: () => [l] }); }, lang);
await p.goto('file:///D:/Frontend/' + path, { waitUntil: 'networkidle0' });
const el = await p.$(sel);
await el.evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
await new Promise((r) => setTimeout(r, 1200));
await el.screenshot({ path: out });
await b.close();
