// Downloads the selected free-license Unsplash photos (https://unsplash.com/license)
// and renders the site's WebP images (main image + detail views, categories, hero, OG).
// Run: node tools/fetch-photos.mjs      (sources listed in assets/images/CREDITS.md)
import sharp from 'sharp';
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';

const CACHE = 'tools/_photos';
mkdirSync(CACHE, { recursive: true });

// Each product: list of photos. 1 photo → main + 2 crops of it; 3 photos → one image each.
// crop = [left, top, width, height] as fractions of the source image.
export const PRODUCTS = {
  'cane-headboard-bedroom':     [{ id: '1718894071402-fb944e2a1849' }, { id: '1718894071528-1108a094cc78' }, { id: '1718894071402-fb944e2a1849', crop: [0.12, 0.38, 0.5, 0.5] }],
  'minimal-wooden-bed':         [{ id: '1688383454669-9f5cc5991778' }, { crop: [0.25, 0.3, 0.5, 0.55] }, { crop: [0.05, 0.3, 0.4, 0.5] }],
  'emerald-sofa-wooden-legs':   [{ id: '1555041469-a586c61ea9bc' }, { crop: [0.1, 0.3, 0.45, 0.5] }, { crop: [0.5, 0.35, 0.45, 0.5] }],
  'slatted-tv-wall-unit':       [{ id: '1724582586470-85422853ad61' }, { crop: [0.25, 0.25, 0.5, 0.5] }, { crop: [0.45, 0.5, 0.5, 0.45] }],
  'six-seat-dining-table':      [{ id: '1758977404038-8aa1845d6635' }, { id: '1758977404039-6e834be8eca8' }, { id: '1758977403826-01e2c8a3f68f' }],
  'fluted-sideboard':           [{ id: '1767963758785-b9def36c13e3' }, { crop: [0.25, 0.45, 0.55, 0.5] }, { crop: [0.05, 0.2, 0.5, 0.5] }],
  'wood-and-black-kitchen':     [{ id: '1512916194211-3f2b7f5f7de3' }, { crop: [0.0, 0.2, 0.5, 0.6] }, { crop: [0.4, 0.35, 0.55, 0.55] }],
  'light-wood-kitchen':         [{ id: '1771888703722-ee7ad9143a67' }, { crop: [0.0, 0.3, 0.5, 0.6] }, { crop: [0.45, 0.35, 0.5, 0.55] }],
  'sliding-wardrobe-dressing':  [{ id: '1672137233327-37b0c1049e77' }, { crop: [0.0, 0.1, 0.45, 0.8] }, { crop: [0.55, 0.1, 0.45, 0.8] }],
  'wardrobe-with-mirror-doors': [{ id: '1722349674028-a148f4364e43' }, { crop: [0.15, 0.15, 0.5, 0.6] }, { crop: [0.45, 0.4, 0.45, 0.5] }],
  'classic-wooden-entrance-door': [{ id: '1629999400001-5e666f0754d9' }, { crop: [0.3, 0.15, 0.5, 0.6] }, { crop: [0.5, 0.45, 0.45, 0.5] }],
  'classic-panel-interior-door': [{ id: '1677457836930-3af51eb6e9a5' }, { crop: [0.3, 0.1, 0.45, 0.6] }, { crop: [0.35, 0.45, 0.4, 0.45] }],
  'office-desk-lit-shelving':   [{ id: '1772475385529-92037713a057' }, { crop: [0.0, 0.0, 0.55, 0.6] }, { crop: [0.4, 0.4, 0.55, 0.55] }],
  'home-library-shelving':      [{ id: '1585779034823-7e9ac8faec70' }, { crop: [0.1, 0.1, 0.5, 0.55] }, { crop: [0.4, 0.4, 0.5, 0.55] }],
  'arched-built-in-shelving':   [{ id: '1647481045013-8efc5594369d' }, { crop: [0.0, 0.2, 0.55, 0.55] }, { crop: [0.45, 0.45, 0.55, 0.55] }],
  'built-in-hallway-cabinetry': [{ id: '1776482128072-5fd43852163b' }, { crop: [0.2, 0.0, 0.45, 0.6] }, { crop: [0.25, 0.45, 0.45, 0.5] }],
  // --- Ultra-modern collection ---
  'floating-panel-bedroom':     [{ id: '1781572725438-ac8c41476752' }, { crop: [0.0, 0.3, 0.55, 0.6] }, { crop: [0.35, 0.35, 0.55, 0.6] }],
  'master-suite-headboard-wall': [{ id: '1765862835193-3c37388a409e' }, { crop: [0.25, 0.25, 0.5, 0.55] }, { crop: [0.5, 0.35, 0.5, 0.6] }],
  'modular-low-sofa':           [{ id: '1724582586580-8b52c02e99dd' }, { crop: [0.1, 0.3, 0.55, 0.6] }, { crop: [0.4, 0.4, 0.55, 0.55] }],
  'sculpted-oval-coffee-table': [{ id: '1758565811033-84d1365000c6', crop: [0.1, 0.35, 0.9, 0.65] }, { crop: [0.2, 0.3, 0.55, 0.6] }, { crop: [0.0, 0.45, 0.5, 0.55] }],
  'fluted-pedestal-dining-table': [{ id: '1723750290151-164cb19ebab7' }, { crop: [0.05, 0.4, 0.5, 0.55] }, { crop: [0.35, 0.4, 0.5, 0.55] }],
  'panelled-wall-dining-set':   [{ id: '1656403002413-2ac6137237d6' }, { crop: [0.25, 0.3, 0.55, 0.6] }, { crop: [0.0, 0.0, 0.55, 0.55] }],
  'handleless-island-kitchen':  [{ id: '1758565811145-619f5e20f196' }, { crop: [0.0, 0.3, 0.55, 0.6] }, { crop: [0.3, 0.0, 0.55, 0.55] }],
  'matte-black-kitchen':        [{ id: '1714860534425-7ce04e013dec' }, { crop: [0.2, 0.35, 0.55, 0.6] }, { crop: [0.0, 0.0, 0.55, 0.55] }],
  'linear-walk-in-closet':      [{ id: '1640357154220-9775b0f31dec' }, { crop: [0.0, 0.2, 0.55, 0.6] }, { crop: [0.4, 0.2, 0.55, 0.6] }],
  'dark-walk-in-wardrobe':      [{ id: '1708397016786-8916880649b8' }, { crop: [0.25, 0.1, 0.5, 0.55] }, { crop: [0.25, 0.45, 0.5, 0.55] }],
  'fluted-pivot-door':          [{ id: '1634822930432-0594057fdff2' }, { crop: [0.1, 0.1, 0.45, 0.6] }, { crop: [0.45, 0.3, 0.5, 0.6] }],
  'inlaid-modern-entrance-door': [{ id: '1559006863-03e0799b836a', crop: [0.05, 0.22, 0.9, 0.5] }, { crop: [0.3, 0.15, 0.45, 0.6] }, { crop: [0.3, 0.45, 0.45, 0.5] }],
  'executive-office-suite':     [{ id: '1715593949273-09009558300a' }, { crop: [0.0, 0.3, 0.55, 0.6] }, { crop: [0.45, 0.2, 0.55, 0.6] }],
  'mid-century-writing-desk':   [{ id: '1718524767521-1aec8589115b' }, { crop: [0.2, 0.35, 0.6, 0.6] }, { crop: [0.0, 0.1, 0.5, 0.55] }],
  'floating-bathroom-vanity':   [{ id: '1763485956310-55f3c0e822d5' }, { crop: [0.0, 0.3, 0.6, 0.6] }, { crop: [0.4, 0.0, 0.55, 0.6] }],
  'slatted-wall-panelling':     [{ id: '1675528030415-dc82908eeb73' }, { crop: [0.0, 0.0, 0.5, 0.6] }, { crop: [0.35, 0.4, 0.55, 0.6] }],
};
export const CATEGORIES = {
  bedrooms: '1713365963723-655fa464b681',
  'living-rooms': '1738168246881-40f35f8aba0a',
  'dining-rooms': '1585128903994-9788298932a6',
  kitchens: '1771371282665-545256b20dca',
  wardrobes: '1722650364570-90bf509d7dff',
  doors: '1603673298820-40d77252226d',
  'office-furniture': '1598016677484-ad34c3fd766e',
  'custom-furniture': '1720706405494-e552f264dd8d',
};
export const HERO = '1701422052273-fd673aed2d1c';
// Workshop photos used as cover images on the carpenter profile cards (hands/tools only).
export const TEAM_COVERS = ['1659930087003-2d64e33181f7', '1761544775659-aaa6fa2e5b3d', '1497219055242-93359eeed651'];

async function source(id) {
  const f = `${CACHE}/${id}.jpg`;
  if (!existsSync(f)) {
    const r = await fetch(`https://images.unsplash.com/photo-${id}?w=2400&q=85&fm=jpg`);
    if (!r.ok) throw new Error(`download failed ${id}: ${r.status}`);
    writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  return f;
}

async function render(id, out, w, h, crop) {
  const src = await source(id);
  let img = sharp(src);
  if (crop) {
    const m = await img.metadata();
    const [l, t, cw, ch] = crop;
    img = img.extract({ left: Math.round(l * m.width), top: Math.round(t * m.height), width: Math.round(cw * m.width), height: Math.round(ch * m.height) });
  }
  mkdirSync(out.replace(/[^/]+$/, ''), { recursive: true });
  img = img.resize(w, h, { fit: 'cover', position: 'attention' });
  await (out.endsWith('.jpg') ? img.jpeg({ quality: 82, mozjpeg: true }) : img.webp({ quality: 78, effort: 5 })).toFile(out);
}

const credits = new Set();
for (const [slug, shots] of Object.entries(PRODUCTS)) {
  let last = null;
  for (const [i, s] of shots.entries()) {
    const id = s.id || last;
    last = id;
    credits.add(id);
    await render(id, `assets/images/products/${slug}-${i + 1}.webp`, 1200, 900, s.crop);
  }
}
for (const [cat, id] of Object.entries(CATEGORIES)) {
  credits.add(id);
  await render(id, `assets/images/categories/${cat}.webp`, 800, 600);
  await render(id, `assets/images/categories/banners/${cat}.webp`, 1920, 760); // products page header
}
for (const [i, id] of TEAM_COVERS.entries()) {
  credits.add(id);
  await render(id, `assets/images/team/work-${i + 1}.webp`, 800, 600);
}
credits.add(HERO);
await render(HERO, 'assets/images/hero/hero-living-room.webp', 1920, 1080);
await render(HERO, 'assets/images/hero/hero-living-room-mobile.webp', 880, 1020);
await render(HERO, 'assets/images/categories/banners/all.webp', 1920, 760); // products page header (All)
// (assets/images/brand/og-image.jpg is rendered by tools/build-og.mjs)

writeFileSync('assets/images/CREDITS.md', `# Image credits

All photos are free-license images from [Unsplash](https://unsplash.com), used under the
[Unsplash License](https://unsplash.com/license) (free for commercial use, no permission needed).
They are **illustrative stock photos and do not show the business's own work**. Replace them with photos
of real projects when they're available (same filenames; see tools/image-prompts.md).

Source images:

${[...credits].map((id) => `- https://images.unsplash.com/photo-${id}`).join('\n')}
`);
console.log('done', credits.size, 'source photos');
