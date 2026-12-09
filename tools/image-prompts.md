# Image replacement guide & AI prompts

The images in `assets/images/` are **free Unsplash stock photos** (`npm run build:photos`,
sources in `assets/images/CREDITS.md`). They are real photographs but not of the business's own
work. Replace them with photos of real projects (or AI images made from the prompts below) by
**overwriting files with the same names and sizes**. No code changes are needed. Don't re-run
`build:photos` after replacing, because it would overwrite your photos.

| Folder | Size (px) | Ratio | Format |
|---|---|---|---|
| `hero/hero-living-room.webp` | 1920×1080 | 16:9 | WebP |
| `hero/hero-living-room-mobile.webp` | 880×1020 | ~6:7 | WebP |
| `categories/<id>.webp` | 800×600 | 4:3 | WebP |
| `products/<slug>-1.webp` (main), `-2`, `-3` (details) | 1200×900 | 4:3 | WebP |
| `brand/og-image.jpg` | 1200×630 | 1.91:1 | JPEG |

Convert / resize example (uses the `sharp` dev dependency already installed):

```bash
node -e "require('sharp')('photo.jpg').resize(1200,900,{fit:'cover'}).webp({quality:80}).toFile('assets/images/products/serene-slatted-bedroom-1.webp')"
```

Or use https://squoosh.app in the browser.

Once all images are real photos of the business's own products, set
`showIllustrativeImageNotice: false` in `js/config.js`.

## Shared style suffix (append to every prompt)

> professional commercial furniture photography, premium furniture catalog, warm natural window light, soft shadows, realistic wood grain and textures, accurate proportions, clean minimal interior, neutral warm palette (cream, beige, walnut, oak), shot on full-frame camera, 35mm lens, eye-level, high detail, no text, no logos, no watermark, no people

## Prompts

**Hero** — Wide modern living room with a cream three-seat sofa on a slim walnut base, fluted walnut shelving wall with soft LED-lit shelves, large window with sheer curtains, round wooden coffee table, rug, potted plant, pendant lamp, golden-hour light. Leave calm negative space on one side for text.

**Categories**
- bedrooms — Serene bedroom with an ash wood bed, cream linens, matching nightstands and table lamps, clay-colored wall.
- living-rooms — Living room with a taupe sofa, oak base, abstract art, floor lamp, sage wall.
- dining-rooms — Walnut dining table with upholstered chairs and brass pendant lights, cream wall.
- kitchens — Sage green shaker kitchen with brass handles, white stone counter, subway tile backsplash.
- wardrobes — Four-door walnut wardrobe with black bar handles in a bright bedroom.
- doors — Walnut six-panel interior door with brass lever, cream wall, console table.
- office-furniture — Oak executive desk with leather chair, floating shelves with books, sage wall.
- custom-furniture — Built-in cream wall unit with arched niches, shelving and a cushioned window seat.

**Products** (main image; for `-2`/`-3` use close-ups of joinery, handles, grain or a detail corner)
- serene-slatted-bedroom — Oak bed with tall vertical slatted headboard, two matching three-drawer nightstands with brass pulls, linen bedding with terracotta throw.
- soft-upholstered-bedroom — Full-width channel-tufted beige upholstered headboard, low walnut bed frame, sage wall.
- lounge-sofa-wooden-base — Deep three-seat beige sofa on a slim walnut plinth with tapered legs, terracotta and olive cushions.
- fluted-tv-wall-unit — Fluted walnut feature wall with wall-mounted TV and long low fluted media cabinet, concealed warm LED.
- six-seat-dining-table — Oak dining table with two wide slab legs, walnut chairs with sand upholstery, three black pendants.
- fluted-sideboard — Four-door walnut sideboard with fluted fronts, brass knobs, tapered legs, table lamp and vase on top.
- two-tone-modern-kitchen — White upper cabinets, oak lower cabinets, slim black bar handles, steel hood, built-in oven.
- warm-wood-kitchen — All-walnut kitchen with brass handles and faucet, wood-clad hood, cream tile backsplash.
- sliding-mirror-wardrobe — Three-panel oak sliding wardrobe with full-height central mirror panel, black tracks.
- four-door-wardrobe — Cream painted four-door wardrobe with long brass bar handles, clay-pink wall.
- grooved-entrance-door — Teak entrance door with horizontal grooves, tall black pull handle, reeded glass sidelight, wall sconces, planters.
- classic-panel-interior-door — White painted six-panel interior door with brass lever, sage wall.
- executive-wooden-desk — Walnut executive desk with three-drawer pedestal and modesty panel, dark leather chair.
- home-library-shelving — Full-wall oak library with LED-lit shelves, base cabinets and a leaning walnut ladder.
- arched-built-in-window-seat — Sage built-in wall with arched window seat, cushions, drawers below, arched side shelving niches.
- built-in-study-nook — Cream built-in study wall with tall cabinets, overhead bridge unit, oak desk and shelf, wooden chair.
