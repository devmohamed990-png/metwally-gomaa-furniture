// Renders the branded social share image (assets/images/brand/og-image.jpg, 1200×630)
// with headless Chrome so Arabic text is shaped correctly.
// Run: npm run build:og
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { CONFIG } from '../js/config.js';
import { TEAM } from '../js/data/team.js';

const bg = `data:image/jpeg;base64,${(await sharp('assets/images/hero/hero-living-room.webp').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer()).toString('base64')}`;
const owner = TEAM.find((m) => m.owner);
const phone = owner?.phoneDisplay || CONFIG.whatsapp.display;

const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=El+Messiri:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@500;600&family=Inter:wght@500;600;700&family=Playfair+Display:wght@600;700&display=swap">
<style>
  *{margin:0;box-sizing:border-box}
  body{width:1200px;height:630px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;position:relative;background:#0E2219}
  .bg{position:absolute;inset:0;background:url('${bg}') center/cover}
  .shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(14,34,25,.97) 0%,rgba(14,34,25,.9) 45%,rgba(14,34,25,.35) 100%)}
  .line{position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,#1F4D3A,#B9874F,#1F4D3A)}
  .wrap{position:absolute;left:80px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;width:720px}
  .mark{display:flex;align-items:center;gap:16px}
  .logo{width:64px;height:64px}
  .tag{font:600 18px Inter;letter-spacing:.22em;text-transform:uppercase;color:#E2C49B}
  .ar{font:700 84px/1.15 'El Messiri',serif;margin-top:34px;direction:rtl;text-align:left}
  .en{font:700 54px/1.1 'Playfair Display',serif;margin-top:6px}
  .sub{font:500 24px 'IBM Plex Sans Arabic',sans-serif;color:rgba(255,255,255,.8);margin-top:20px}
  .bar{width:90px;height:4px;border-radius:4px;background:linear-gradient(90deg,#7FBF9E,#D6A86E);margin-top:28px}
  .phone{display:inline-flex;align-items:center;gap:14px;margin-top:30px;padding:14px 26px;border-radius:999px;background:#1A8D3E;font:700 30px Inter;font-variant-numeric:tabular-nums;width:max-content}
  .phone svg{width:30px;height:30px;fill:#fff}
</style></head><body>
<div class="bg"></div><div class="shade"></div><div class="line"></div>
<div class="wrap">
  <div class="mark">
    <svg class="logo" viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#2E6A50"/><g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M11 29c0-6 4-11 9-11s9 5 9 11"/><path d="M15 29c0-3.6 2.2-6.6 5-6.6s5 3 5 6.6"/><path d="M19.2 29c0-1 .4-2 .8-2s.8 1 .8 2"/></g><path d="M20 9v6" stroke="#D6A86E" stroke-width="1.8" stroke-linecap="round"/></svg>
    <span class="tag">${CONFIG.business.tagline.en}</span>
  </div>
  <div class="ar">${CONFIG.business.name.ar}</div>
  <div class="en">${CONFIG.business.name.en}</div>
  <div class="sub">${CONFIG.business.tagline.ar} · Bedrooms · Kitchens · Doors · Custom furniture</div>
  <div class="bar"></div>
  <div class="phone" dir="ltr"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>${phone}</div>
</div>
</body></html>`;

const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 });
await p.setContent(html, { waitUntil: 'networkidle0' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'assets/images/brand/og-image.jpg', type: 'jpeg', quality: 88 });
await b.close();
console.log('Wrote assets/images/brand/og-image.jpg');
