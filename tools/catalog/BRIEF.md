# Brief: source sample products for one or two furniture categories

Project: static bilingual (Arabic/English) website for an Egyptian carpentry & furniture workshop
("Metwally Gomaa / متولى جمعه"), at D:\Frontend. Products are SAMPLE designs illustrated with free
Unsplash photos (Unsplash License). We need **48 new products per category**, each with its OWN photo.

## Steps per category

1. **Find candidates** with WebFetch on Unsplash search pages, e.g.
   `https://unsplash.com/s/photos/<query>?license=free`
   Prompt WebFetch to list every photo as `<photo-id> | <alt text>`, where the id is the part after
   `images.unsplash.com/photo-` (format like `1713365963723-655fa464b681`), and to EXCLUDE
   `plus.unsplash.com` (premium) photos. Each page gives ~20 results; use many different queries
   (styles, materials, colours, "modern", "luxury", "minimalist", "wooden", "classic", etc.).
   Do NOT call the Unsplash API (api.unsplash.com / napi) — it is blocked.
2. **Exclude** any id already used on the site: every id appearing in `tools/fetch-photos.mjs`.
   Also no duplicates within your own list.
3. **Download** each candidate to `tools/_photos/<id>.jpg` (skip if the file exists) with Node:
   `https://images.unsplash.com/photo-<id>?w=1600&q=85&fm=jpg` (write the response bytes to the file).
4. **Verify visually** (read the images; making contact sheets with `sharp` — already installed in
   the project — is efficient, e.g. a grid of 12–20 labelled thumbnails per image). Reject a photo if:
   it doesn't clearly show the category's furniture/joinery as the main subject; a person's face is
   visible; it has a watermark/visible logo text as the subject; it's blurry, very dark, or a near
   duplicate (same room/shot) of another chosen photo; it's mainly an exterior building/landscape.
   Delete rejected downloads from tools/_photos.
5. **Write** `tools/catalog/<category-id>.json` — a JSON array of exactly 48 objects:
   ```json
   {
     "id": "1713365963723-655fa464b681",
     "slug": "walnut-platform-bed",
     "name": { "en": "Walnut Platform Bed", "ar": "سرير منخفض من خشب الجوز" },
     "short": { "en": "One sentence (max ~110 chars) describing what the photo shows.", "ar": "..." },
     "description": { "en": "Two sentences describing the design as seen in the photo.", "ar": "..." },
     "focus": "center"
   }
   ```
   - `slug`: unique kebab-case English, 2–5 words, must not collide with existing slugs in
     `js/data/products.js` or with each other; prefix nothing.
   - Names must be distinct, specific and professional (no numbering like "Bedroom 12").
   - Text describes ONLY what is visible (style, colours, visible materials like "wood-look",
     shapes). Never invent prices, dimensions, brands, warranties, years, or claims about the workshop.
   - Arabic: natural Modern Standard Arabic suitable for Egypt; correct spelling.
   - `focus`: where the main furniture sits horizontally in the photo — "left" | "center" | "right"
     (used for the 4:3 crop).
6. Validate the JSON parses (node -e "JSON.parse(require('fs').readFileSync(...))") and that every
   listed id has its file in tools/_photos.

## Report back
Only a short summary: count per category, any problems. Do not paste the JSON.
Do not modify any other project files.
