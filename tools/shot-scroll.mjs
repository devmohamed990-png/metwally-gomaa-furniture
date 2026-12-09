// Viewport screenshot after scrolling: node tools/shot-scroll.mjs <page> <lang> <width> <out>
import puppeteer from 'puppeteer-core';
const [,, path = 'index.html', lang = 'en', width = '1366', out = 'tools/screens/scroll.png'] = process.argv;
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); const w = +width;
await p.setViewport({ width: w, height: w < 500 ? 760 : 700, isMobile: w < 500, hasTouch: w < 500 });
await p.evaluateOnNewDocument((l) => { Object.defineProperty(navigator, 'languages', { get: () => [l] }); }, lang);
await p.goto('file:///D:/Frontend/' + path, { waitUntil: 'networkidle0' });
await p.evaluate(() => window.scrollTo({ top: 2400, behavior: 'instant' }));
await new Promise((r) => setTimeout(r, 900));
await p.screenshot({ path: out });
await b.close();
