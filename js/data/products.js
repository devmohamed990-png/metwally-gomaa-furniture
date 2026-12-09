// ---------------------------------------------------------------------------
// Products (static data) — SAMPLE CONTENT.
//
// All products below are samples (`sample: true`) that demonstrate the
// catalog. Their photos are free stock images from Unsplash (see
// assets/images/CREDITS.md) and do NOT show the business's own work.
// Replace names, descriptions and images with real products before publishing.
//
// IMPORTANT: Do not invent specifications, materials, prices or options.
// Every field in `specifications` is optional: leave it null / [] and the
// site hides it automatically. Only fill values the business has confirmed.
//
// Field reference:
//   id, slug           stable identifiers (slug is used in the URL)
//   category           id from js/data/categories.js
//   name, shortDescription, description   { en, ar }
//   price              null → "Contact for Price"; or a number (EGP)
//   priceLabel         optional { en, ar } override for the price text
//   images             first image is the main/card image
//   featured           shown on the home page
//   specifications     { dimensions, material, colors[], finishes[], customization[] }
//                      text values use { en, ar }
// ---------------------------------------------------------------------------
import { EXTRA_PRODUCTS } from './catalog-extra.js';
const img = (slug) => [1, 2, 3].map((i) => `assets/images/products/${slug}-${i}.webp`);
// ---------------------------------------------------------------------------
// PRODUCT SIZES — width × height × depth in centimetres.
// null = made to measure (the site shows "sizes on request").
// Enter REAL measurements only, e.g.
//   'six-seat-dining-table': { width: 180, height: 76, depth: 90 },
// ---------------------------------------------------------------------------
export const DIMENSIONS = {
  'cane-headboard-bedroom': null,
  'minimal-wooden-bed': null,
  'emerald-sofa-wooden-legs': null,
  'slatted-tv-wall-unit': null,
  'six-seat-dining-table': null,
  'fluted-sideboard': null,
  'wood-and-black-kitchen': null,
  'light-wood-kitchen': null,
  'sliding-wardrobe-dressing': null,
  'wardrobe-with-mirror-doors': null,
  'classic-wooden-entrance-door': null,
  'classic-panel-interior-door': null,
  'office-desk-lit-shelving': null,
  'home-library-shelving': null,
  'arched-built-in-shelving': null,
  'built-in-hallway-cabinetry': null,
  'floating-panel-bedroom': null,
  'master-suite-headboard-wall': null,
  'modular-low-sofa': null,
  'sculpted-oval-coffee-table': null,
  'fluted-pedestal-dining-table': null,
  'panelled-wall-dining-set': null,
  'handleless-island-kitchen': null,
  'matte-black-kitchen': null,
  'linear-walk-in-closet': null,
  'dark-walk-in-wardrobe': null,
  'fluted-pivot-door': null,
  'inlaid-modern-entrance-door': null,
  'executive-office-suite': null,
  'mid-century-writing-desk': null,
  'floating-bathroom-vanity': null,
  'slatted-wall-panelling': null,
};

const noSpecs = (slug) => ({ dimensions: DIMENSIONS[slug] || null, material: null, colors: [], finishes: [], customization: [] });

// ---------------------------------------------------------------------------
// PRODUCT CODES — every product gets a unique code: MG-<category>-<number>,
// e.g. MG-BR-001. The number is the product's permanent number (first argument
// of product(...)), so codes never change when products are added or removed.
// Use a new, unused number for every new product. To give a product a custom
// code instead, add it here: 'cane-headboard-bedroom': 'MG-BR-CANE'.
// ---------------------------------------------------------------------------
export const CODE_PREFIX = 'MG';
export const CATEGORY_CODES = {
  bedrooms: 'BR',
  'living-rooms': 'LR',
  'dining-rooms': 'DR',
  kitchens: 'KT',
  wardrobes: 'WD',
  doors: 'DO',
  'office-furniture': 'OF',
  'custom-furniture': 'CF',
};
export const CUSTOM_CODES = {};
const productCode = (n, slug, category) => CUSTOM_CODES[slug] || `${CODE_PREFIX}-${CATEGORY_CODES[category] || 'XX'}-${String(n).padStart(3, '0')}`;

const product = (n, slug, category, featured, name, shortDescription, description) => ({
  id: `product-${String(n).padStart(3, '0')}`,
  code: productCode(n, slug, category),
  slug,
  category,
  sample: true,
  featured,
  name,
  shortDescription,
  description,
  price: null,
  images: img(slug),
  specifications: noSpecs(slug),
});

const BASE_PRODUCTS = [
  product(1, 'cane-headboard-bedroom', 'bedrooms', true,
    { en: 'Cane Headboard Bedroom', ar: 'غرفة نوم بظهر من الخيزران' },
    { en: 'A warm wooden bed with a woven cane headboard and matching nightstands.', ar: 'سرير خشبي دافئ بظهر من الخيزران المجدول مع كومودينو متناسق.' },
    { en: 'Natural wood tones and a woven cane headboard give this bedroom set a light, relaxed character. The matching nightstands repeat the cane detail for a complete look. Message us on WhatsApp to talk about sizes and finishes for your room.',
      ar: 'درجات الخشب الطبيعية وظهر السرير المجدول من الخيزران يمنحان طقم غرفة النوم طابعًا خفيفًا ومريحًا، ويكرر الكومودينو نفس التفصيلة لمظهر متكامل. راسلنا على واتساب للحديث عن المقاسات والتشطيبات المناسبة لغرفتك.' }),

  product(2, 'minimal-wooden-bed', 'bedrooms', false,
    { en: 'Minimal Wooden Bed', ar: 'سرير خشبي بتصميم بسيط' },
    { en: 'A clean-lined wooden bed frame with a low headboard and simple proportions.', ar: 'إطار سرير خشبي بخطوط نظيفة وظهر منخفض ونِسَب بسيطة.' },
    { en: 'Simple, honest design: a wooden bed frame with a low panelled headboard and straight legs that suits calm, minimal bedrooms. Ask us about sizes and wood tones.',
      ar: 'تصميم بسيط وصادق: إطار سرير خشبي بظهر منخفض وأرجل مستقيمة يناسب غرف النوم الهادئة والبسيطة. اسألنا عن المقاسات ودرجات الخشب.' }),

  product(3, 'emerald-sofa-wooden-legs', 'living-rooms', false,
    { en: 'Emerald Sofa with Wooden Legs', ar: 'كنبة زمردية بأرجل خشبية' },
    { en: 'A deep green three-seat sofa with clean arms and tapered wooden legs.', ar: 'كنبة ثلاثية بلون أخضر عميق بمساند بسيطة وأرجل خشبية مدببة.' },
    { en: 'A statement sofa in a rich green tone, with straight arms, soft cushions and slim tapered wooden legs for a light mid-century silhouette. Contact us to discuss upholstery, color and size.',
      ar: 'كنبة لافتة بلون أخضر غني، بمساند مستقيمة ووسائد ناعمة وأرجل خشبية نحيفة مدببة تمنحها شكلًا كلاسيكيًا عصريًا. تواصل معنا لمناقشة القماش واللون والمقاس.' }),

  product(4, 'slatted-tv-wall-unit', 'living-rooms', true,
    { en: 'Slatted TV Wall Unit', ar: 'وحدة تلفزيون جدارية بشرائح' },
    { en: 'A full-wall media unit with slatted panelling, low cabinets and concealed lighting.', ar: 'وحدة تلفزيون بعرض الحائط بتكسية شرائح ووحدات منخفضة وإضاءة مخفية.' },
    { en: 'A complete feature wall built around the screen: vertical slatted panels, tall storage on both sides, a floating low cabinet and soft concealed lighting. Send us your wall measurements on WhatsApp to explore the idea.',
      ar: 'جدار متكامل حول الشاشة: ألواح شرائح رأسية، ودواليب تخزين طويلة على الجانبين، ووحدة منخفضة معلقة، وإضاءة مخفية ناعمة. أرسل لنا مقاسات الحائط على واتساب لنناقش الفكرة.' }),

  product(5, 'six-seat-dining-table', 'dining-rooms', true,
    { en: 'Six-Seat Dining Table', ar: 'طاولة سفرة لستة أشخاص' },
    { en: 'A warm wooden dining table with six upholstered chairs and a matching sideboard.', ar: 'طاولة سفرة خشبية دافئة مع ستة كراسي منجّدة وبوفيه متناسق.' },
    { en: 'A rectangular wooden dining table with framed legs, paired with six slat-back chairs and soft upholstered seats. Shown with a matching sideboard. Ask us about table size, wood tone and chairs.',
      ar: 'طاولة سفرة خشبية مستطيلة بأرجل متينة، مع ستة كراسي بظهر شرائح ومقاعد منجّدة مريحة، وتظهر مع بوفيه متناسق. اسألنا عن مقاس الطاولة ودرجة الخشب والكراسي.' }),

  product(6, 'fluted-sideboard', 'dining-rooms', false,
    { en: 'Fluted Sideboard', ar: 'بوفيه بواجهة مضلّعة' },
    { en: 'A light wooden sideboard with fluted doors and a soft rounded profile.', ar: 'بوفيه خشبي فاتح بأبواب مضلّعة وحواف ناعمة.' },
    { en: 'Fluted door fronts and rounded corners give this light wooden sideboard a soft, tactile look. A practical piece for dining rooms, living rooms or entrances. Get in touch to discuss length and interior shelving.',
      ar: 'واجهات الأبواب المضلّعة والزوايا المستديرة تمنح هذا البوفيه الخشبي الفاتح مظهرًا ناعمًا وملمسًا مميزًا، وهو قطعة عملية لغرفة السفرة أو المعيشة أو المدخل. تواصل معنا لمناقشة الطول والأرفف الداخلية.' }),

  product(7, 'wood-and-black-kitchen', 'kitchens', false,
    { en: 'Wood & Black Modern Kitchen', ar: 'مطبخ مودرن بالخشب والأسود' },
    { en: 'Warm wood cabinetry with black accents, a central island and built-in ovens.', ar: 'وحدات خشبية دافئة مع لمسات سوداء وجزيرة في المنتصف وأفران مدمجة.' },
    { en: 'A bold modern kitchen that pairs warm wood fronts with black counters and accents. A tall oven column, a central island and an open shelf complete the layout. Share your kitchen plan with us on WhatsApp.',
      ar: 'مطبخ مودرن جريء يجمع بين واجهات الخشب الدافئة والأسطح واللمسات السوداء، مع عمود أفران طويل وجزيرة في المنتصف ورف مفتوح. شاركنا مخطط مطبخك على واتساب.' }),

  product(8, 'light-wood-kitchen', 'kitchens', false,
    { en: 'Light Wood Kitchen with Island', ar: 'مطبخ خشبي فاتح بجزيرة' },
    { en: 'A long, bright kitchen with light wood cabinets, a large island and under-cabinet lighting.', ar: 'مطبخ طويل ومشرق بوحدات خشبية فاتحة وجزيرة كبيرة وإضاءة أسفل الوحدات.' },
    { en: 'Light wood cabinetry runs the full length of this airy kitchen, with a generous island, integrated appliances and soft lighting along the base units. Contact us to talk through layout and finishes.',
      ar: 'وحدات خشبية فاتحة تمتد بطول هذا المطبخ الواسع، مع جزيرة كبيرة وأجهزة مدمجة وإضاءة ناعمة أسفل الوحدات. تواصل معنا لمناقشة التوزيع والتشطيبات.' }),

  product(9, 'sliding-wardrobe-dressing', 'wardrobes', false,
    { en: 'Sliding Wardrobe with Dressing Area', ar: 'دولاب بأبواب منزلقة وركن تسريحة' },
    { en: 'Sliding-door wardrobe with lit open shelving and an integrated dressing table.', ar: 'دولاب بأبواب منزلقة مع أرفف مفتوحة مضاءة وتسريحة مدمجة.' },
    { en: 'A complete wardrobe wall: sliding doors, glass-fronted sections with lighting, open shelves and an integrated dressing table with a round mirror. Send us your wall size to plan yours.',
      ar: 'حائط دولاب متكامل: أبواب منزلقة، وأقسام بواجهات زجاجية مضاءة، وأرفف مفتوحة، وتسريحة مدمجة بمرآة دائرية. أرسل لنا مقاس الحائط لنخطط دولابك.' }),

  product(10, 'wardrobe-with-mirror-doors', 'wardrobes', false,
    { en: 'Wardrobe with Mirror Doors', ar: 'دولاب بأبواب مرايا' },
    { en: 'A full-height wooden wardrobe with two mirror doors, drawers and top cabinets.', ar: 'دولاب خشبي بارتفاع كامل ببابين بمرايا وأدراج ووحدات علوية.' },
    { en: 'A generous wooden wardrobe with hinged doors, two full-length mirror doors, drawers and extra cabinets above for seasonal storage. Message us to discuss size and interior layout.',
      ar: 'دولاب خشبي واسع بأبواب مفصلية، وبابين بمرايا بطول كامل، وأدراج، ووحدات علوية إضافية لتخزين المستلزمات الموسمية. راسلنا لمناقشة المقاس والتقسيم الداخلي.' }),

  product(11, 'classic-wooden-entrance-door', 'doors', false,
    { en: 'Classic Wooden Entrance Door', ar: 'باب مدخل خشبي كلاسيكي' },
    { en: 'A raised-panel wooden entrance door with a glazed transom above.', ar: 'باب مدخل خشبي بحشوات بارزة ونافذة زجاجية علوية.' },
    { en: 'A timeless entrance: a rich wooden door with raised panels, a decorative glazed transom and classic hardware. Ask us about sizes and finishes for your entrance.',
      ar: 'مدخل كلاسيكي خالد: باب خشبي بحشوات بارزة ونافذة زجاجية علوية مزخرفة وإكسسوارات كلاسيكية. اسألنا عن المقاسات والتشطيبات المناسبة لمدخلك.' }),

  product(12, 'classic-panel-interior-door', 'doors', false,
    { en: 'Classic Panel Interior Door', ar: 'باب داخلي كلاسيكي بحشوات' },
    { en: 'A white six-panel interior door with a clean painted casing.', ar: 'باب داخلي أبيض بست حشوات وحلق مدهون بسيط.' },
    { en: 'Raised panels and a clean casing give this interior door a timeless character that suits both classic and modern homes. Contact us to discuss color, panel style and hardware.',
      ar: 'الحشوات البارزة والحلق البسيط يمنحان هذا الباب الداخلي طابعًا خالدًا يناسب البيوت الكلاسيكية والعصرية. تواصل معنا لمناقشة اللون وشكل الحشوات والإكسسوارات.' }),

  product(13, 'office-desk-lit-shelving', 'office-furniture', false,
    { en: 'Office Desk with Lit Shelving', ar: 'مكتب مع أرفف مضاءة' },
    { en: 'A wooden desk set in front of a wall of open shelves with warm integrated lighting.', ar: 'مكتب خشبي أمام حائط من الأرفف المفتوحة بإضاءة دافئة مدمجة.' },
    { en: 'A focused workspace: a wooden desk in front of a full wall of open shelving, lit from within for a warm glow, with closed storage below. Ask us about desk size and shelf layout.',
      ar: 'مساحة عمل مركزة: مكتب خشبي أمام حائط كامل من الأرفف المفتوحة المضاءة من الداخل لتوهج دافئ، مع وحدات تخزين مغلقة بالأسفل. اسألنا عن مقاس المكتب وتوزيع الأرفف.' }),

  product(14, 'home-library-shelving', 'office-furniture', false,
    { en: 'Home Library Shelving', ar: 'مكتبة منزلية بأرفف' },
    { en: 'Floor-to-ceiling wooden bookshelves that turn a wall into a library.', ar: 'أرفف كتب خشبية من الأرض حتى السقف تحوّل الحائط إلى مكتبة.' },
    { en: 'Turn a wall into a library with tall wooden bookshelves from floor to ceiling, built to hold books, display pieces and everyday items. Send us your wall dimensions to explore a layout.',
      ar: 'حوّل الحائط إلى مكتبة بأرفف خشبية طويلة من الأرض حتى السقف، تتسع للكتب وقطع الديكور والمستلزمات اليومية. أرسل لنا مقاسات الحائط لنقترح توزيعًا مناسبًا.' }),

  product(15, 'arched-built-in-shelving', 'custom-furniture', true,
    { en: 'Arched Built-in Shelving', ar: 'أرفف مدمجة بتصميم مقوس' },
    { en: 'A built-in wooden niche with an arched top, open shelves and display lighting.', ar: 'تجويف خشبي مدمج بقوس علوي وأرفف مفتوحة وإضاءة للعرض.' },
    { en: 'A custom built-in niche with a graceful arched top, warm wooden shelves and picture lighting above — ideal for displaying ceramics, books and keepsakes. Every built-in starts with your space: share a photo and measurements with us on WhatsApp.',
      ar: 'تجويف مدمج حسب الطلب بقوس علوي أنيق وأرفف خشبية دافئة وإضاءة علوية، مثالي لعرض الخزف والكتب والمقتنيات. كل وحدة مدمجة تبدأ من مساحتك: شاركنا صورة ومقاسات المكان على واتساب.' }),

  product(16, 'built-in-hallway-cabinetry', 'custom-furniture', false,
    { en: 'Built-in Hallway Cabinetry', ar: 'وحدة تخزين مدمجة للممر' },
    { en: 'Painted built-in cabinets with glazed upper doors and panelled lower storage.', ar: 'دواليب مدمجة مدهونة بأبواب علوية زجاجية ووحدات سفلية بحشوات.' },
    { en: 'Classic built-in storage that makes the most of a hallway: glazed upper cabinets for display, panelled lower doors for everyday storage and a finish matched to the walls. Contact us to plan yours.',
      ar: 'تخزين مدمج كلاسيكي يستغل الممر بأفضل شكل: دواليب علوية بأبواب زجاجية للعرض، وأبواب سفلية بحشوات للتخزين اليومي، وتشطيب متناسق مع الحوائط. تواصل معنا لتخطيط وحدتك.' }),

  // ---- Ultra-modern collection ----------------------------------------------
  product(17, 'floating-panel-bedroom', 'bedrooms', true,
    { en: 'Wood-Panel Headboard Bedroom', ar: 'غرفة نوم بحائط خشبي خلف السرير' },
    { en: 'A hotel-style bedroom with a full-width wooden panel wall behind an upholstered bed.', ar: 'غرفة نوم بطابع فندقي مع حائط خشبي بعرض كامل خلف سرير منجّد.' },
    { en: 'Calm and refined: a full-width wooden wall panel frames the bed and integrates the bedside surfaces, while an upholstered headboard adds softness. Clean lines, warm tones and nothing unnecessary. Send us your room size to plan yours.',
      ar: 'هدوء ورُقي: حائط خشبي بعرض كامل يحيط بالسرير ويدمج أسطح الكومودينو، وظهر منجّد يضيف لمسة ناعمة. خطوط نظيفة ودرجات دافئة بلا أي زوائد. أرسل لنا مقاس الغرفة لنخطط تصميمك.' }),

  product(18, 'master-suite-headboard-wall', 'bedrooms', false,
    { en: 'Master Suite with Built-in Wall', ar: 'جناح نوم رئيسي بحائط مدمج' },
    { en: 'A master bedroom with a built-in headboard wall, floating desk and full-height wardrobes.', ar: 'غرفة نوم رئيسية بحائط مدمج خلف السرير ومكتب معلّق ودواليب بارتفاع كامل.' },
    { en: 'A complete master suite designed as one composition: an upholstered bed set into a built-in headboard wall, a floating desk with lighting and seamless full-height wardrobe doors. Talk to us on WhatsApp about planning the whole room.',
      ar: 'جناح نوم متكامل مصمم كوحدة واحدة: سرير منجّد داخل حائط مدمج، ومكتب معلّق بإضاءة، ودواليب بأبواب ممتدة بارتفاع كامل. تحدث معنا على واتساب لتخطيط الغرفة بالكامل.' }),

  product(19, 'modular-low-sofa', 'living-rooms', true,
    { en: 'Modular Low Sofa', ar: 'كنبة منخفضة متعددة الوحدات' },
    { en: 'A deep, low-profile modular sofa paired with a sculptural dark side table.', ar: 'كنبة منخفضة وعميقة متعددة الوحدات مع طاولة جانبية داكنة بتصميم نحتي.' },
    { en: 'Ultra-relaxed and architectural: a low, deep modular sofa with generous cushions, shown with a sculptural dark side table. Ideal for open, contemporary living spaces. Ask us about configuration and size.',
      ar: 'راحة تامة بشكل معماري: كنبة منخفضة وعميقة متعددة الوحدات بوسائد واسعة، مع طاولة جانبية داكنة بتصميم نحتي، مثالية للمساحات العصرية المفتوحة. اسألنا عن التشكيل والمقاس.' }),

  product(20, 'sculpted-oval-coffee-table', 'living-rooms', false,
    { en: 'Sculpted Oval Coffee Table', ar: 'طاولة قهوة بيضاوية بتصميم نحتي' },
    { en: 'An organic oval wooden tabletop floating on a curved metal base.', ar: 'سطح خشبي بيضاوي انسيابي يبدو معلقًا فوق قاعدة معدنية منحنية.' },
    { en: 'A statement centrepiece: a soft, organic oval tabletop in warm wood that appears to float on a slim curved base. Designed to anchor modern living rooms. Contact us to discuss size and finish.',
      ar: 'قطعة محورية لافتة: سطح بيضاوي انسيابي بدرجة خشب دافئة يبدو معلقًا فوق قاعدة منحنية نحيفة، مصمم ليكون مركز غرفة المعيشة العصرية. تواصل معنا لمناقشة المقاس والتشطيب.' }),

  product(21, 'fluted-pedestal-dining-table', 'dining-rooms', true,
    { en: 'Fluted Pedestal Dining Table', ar: 'طاولة سفرة بقاعدة مضلّعة' },
    { en: 'A dark dining table on sculptural fluted pedestals, styled with modern wishbone-style chairs.', ar: 'طاولة سفرة داكنة على قواعد مضلّعة نحتية مع كراسي عصرية.' },
    { en: 'Bold and contemporary: a long dark tabletop resting on two fluted pedestal bases, paired with light, open-frame chairs for contrast. Perfect for open-plan homes. Ask us about length and finish.',
      ar: 'جرأة وعصرية: سطح طاولة داكن وطويل يرتكز على قاعدتين مضلّعتين، مع كراسي خفيفة بإطار مفتوح لتباين جميل، مثالية للبيوت المفتوحة. اسألنا عن الطول والتشطيب.' }),

  product(22, 'panelled-wall-dining-set', 'dining-rooms', false,
    { en: 'Dining Set with Panelled Wall', ar: 'طقم سفرة مع حائط خشبي' },
    { en: 'A sleek dark dining table and soft chairs set against a full wood-panelled wall.', ar: 'طاولة سفرة داكنة أنيقة وكراسي ناعمة أمام حائط خشبي كامل.' },
    { en: 'An intimate, high-end dining corner: a dark wooden wall panel creates a dramatic backdrop for a slim dining table and softly upholstered chairs under a statement chandelier. Message us to plan your dining wall.',
      ar: 'ركن سفرة راقٍ ودافئ: حائط خشبي داكن يشكّل خلفية مميزة لطاولة سفرة نحيفة وكراسي منجّدة ناعمة أسفل نجفة لافتة. راسلنا لتخطيط حائط السفرة.' }),

  product(23, 'handleless-island-kitchen', 'kitchens', true,
    { en: 'Handleless Kitchen with Island', ar: 'مطبخ بدون مقابض بجزيرة خشبية' },
    { en: 'Seamless handleless cabinetry, built-in ovens and a warm wooden island with stools.', ar: 'وحدات بدون مقابض بخطوط متصلة وأفران مدمجة وجزيرة خشبية دافئة مع كراسي.' },
    { en: 'Pure, architectural lines: full-height handleless cabinetry in a soft neutral tone, integrated ovens and a warm wooden island that doubles as a breakfast bar. Share your kitchen plan with us on WhatsApp.',
      ar: 'خطوط معمارية نقية: وحدات بارتفاع كامل بدون مقابض بلون محايد ناعم، وأفران مدمجة، وجزيرة خشبية دافئة تعمل كركن للإفطار. شاركنا مخطط مطبخك على واتساب.' }),

  product(24, 'matte-black-kitchen', 'kitchens', false,
    { en: 'Matte Black Kitchen', ar: 'مطبخ أسود مطفي' },
    { en: 'Matte black handleless cabinets with a bright stone-look island and slim pendant lights.', ar: 'وحدات سوداء مطفية بدون مقابض مع جزيرة فاتحة وإضاءة معلقة نحيفة.' },
    { en: 'Dramatic and minimal: matte black cabinetry with integrated pulls, contrasted by a bright island and clean worktops, finished with slim pendant lights. Contact us to talk through layout and finishes.',
      ar: 'جرأة وبساطة: وحدات سوداء مطفية بمقابض مدمجة، تتباين مع جزيرة فاتحة وأسطح نظيفة، مع إضاءة معلقة نحيفة. تواصل معنا لمناقشة التوزيع والتشطيبات.' }),

  product(25, 'linear-walk-in-closet', 'wardrobes', true,
    { en: 'Linear Walk-in Closet', ar: 'غرفة ملابس طولية' },
    { en: 'A long walk-in closet with continuous shelving, drawers and linear LED lighting.', ar: 'غرفة ملابس طولية بأرفف وأدراج متصلة وإضاءة LED خطية.' },
    { en: 'A boutique-style dressing room: continuous wall-to-wall storage with open shelves, pull-out drawers and hanging space, all lit by crisp linear lighting. Send us your room dimensions to plan yours.',
      ar: 'غرفة ملابس بطابع البوتيك: تخزين متصل من الحائط للحائط بأرفف مفتوحة وأدراج منزلقة وأماكن تعليق، مع إضاءة خطية واضحة. أرسل لنا مقاسات الغرفة لنخطط غرفتك.' }),

  product(26, 'dark-walk-in-wardrobe', 'wardrobes', false,
    { en: 'Dark Walk-in Wardrobe', ar: 'غرفة ملابس داكنة' },
    { en: 'A dark-toned walk-in wardrobe with lit shelves, hanging rails and drawers.', ar: 'غرفة ملابس بدرجات داكنة مع أرفف مضاءة وأماكن تعليق وأدراج.' },
    { en: 'Moody and luxurious: dark-toned open wardrobe units with integrated shelf lighting, hanging rails, drawers and space for luggage. Message us to discuss size and interior layout.',
      ar: 'فخامة بأجواء دافئة: وحدات دولاب مفتوحة بدرجات داكنة مع إضاءة مدمجة للأرفف، وأماكن تعليق، وأدراج، ومساحة للحقائب. راسلنا لمناقشة المقاس والتقسيم الداخلي.' }),

  product(27, 'fluted-pivot-door', 'doors', true,
    { en: 'Fluted Pivot Door', ar: 'باب محوري بواجهة مضلّعة' },
    { en: 'Tall fluted wooden pivot doors that turn an opening into a design feature.', ar: 'أبواب محورية خشبية طويلة بواجهة مضلّعة تحوّل الفتحة إلى عنصر تصميم.' },
    { en: 'Floor-to-ceiling pivot doors clad in vertical fluting give a modern home a dramatic, gallery-like entrance between spaces. Ask us about height, width and finish.',
      ar: 'أبواب محورية من الأرض حتى السقف بتكسية مضلّعة رأسية تمنح البيت العصري مدخلًا مميزًا بين المساحات أشبه بالمعارض الفنية. اسألنا عن الارتفاع والعرض والتشطيب.' }),

  product(28, 'inlaid-modern-entrance-door', 'doors', false,
    { en: 'Modern Entrance Door with Inlay Lines', ar: 'باب مدخل عصري بخطوط مطعّمة' },
    { en: 'A warm wooden entrance door with fine horizontal inlay lines and a clean flush frame.', ar: 'باب مدخل خشبي دافئ بخطوط أفقية مطعّمة رفيعة وإطار مستوٍ.' },
    { en: 'Understated and modern: a warm wooden door with fine horizontal inlay lines set flush within a minimal frame — a simple, elegant first impression. Contact us to discuss sizes and finishes.',
      ar: 'بساطة عصرية: باب خشبي دافئ بخطوط أفقية مطعّمة رفيعة داخل إطار بسيط مستوٍ، انطباع أول أنيق وهادئ. تواصل معنا لمناقشة المقاسات والتشطيبات.' }),

  product(29, 'executive-office-suite', 'office-furniture', true,
    { en: 'Executive Office Suite', ar: 'مكتب تنفيذي متكامل' },
    { en: 'A complete executive office with a sculpted desk, wall cabinetry and integrated lighting.', ar: 'مكتب تنفيذي متكامل بمكتب نحتي ووحدات حائط وإضاءة مدمجة.' },
    { en: 'A fully fitted executive office: a sculpted desk, floor-to-ceiling wall cabinetry with open display niches, a media wall and integrated linear lighting. Talk to us about fitting out your office.',
      ar: 'مكتب تنفيذي مجهّز بالكامل: مكتب بتصميم نحتي، ووحدات حائط من الأرض للسقف مع تجاويف عرض مفتوحة، وحائط للشاشة، وإضاءة خطية مدمجة. تحدث معنا عن تجهيز مكتبك.' }),

  product(30, 'mid-century-writing-desk', 'office-furniture', false,
    { en: 'Mid-Century Writing Desk', ar: 'مكتب كتابة بطابع منتصف القرن' },
    { en: 'A warm wooden writing desk with drawers on both sides and slim tapered legs.', ar: 'مكتب كتابة خشبي دافئ بأدراج على الجانبين وأرجل نحيفة مدببة.' },
    { en: 'Timeless mid-century lines: a warm wooden writing desk with drawers on both sides, a slim profile and tapered legs — at home in a study or a bedroom corner. Ask us about size and drawer layout.',
      ar: 'خطوط كلاسيكية من منتصف القرن: مكتب كتابة خشبي دافئ بأدراج على الجانبين وتصميم نحيف وأرجل مدببة، يناسب غرفة المكتب أو ركن غرفة النوم. اسألنا عن المقاس وتوزيع الأدراج.' }),

  product(31, 'floating-bathroom-vanity', 'custom-furniture', true,
    { en: 'Floating Bathroom Vanity', ar: 'وحدة حمام معلّقة' },
    { en: 'A wall-hung wooden vanity with a stone-look top and an arched mirror.', ar: 'وحدة حمام خشبية معلّقة بسطح بمظهر الحجر ومرآة مقوسة.' },
    { en: 'Spa-like and minimal: a floating wooden vanity cabinet under a solid stone-look countertop, paired with an arched mirror and matte black fittings. Every bathroom is different — send us your measurements on WhatsApp.',
      ar: 'أجواء السبا ببساطة: وحدة خشبية معلّقة أسفل سطح بمظهر الحجر، مع مرآة مقوسة وإكسسوارات سوداء مطفية. كل حمام مختلف — أرسل لنا المقاسات على واتساب.' }),

  product(32, 'slatted-wall-panelling', 'custom-furniture', false,
    { en: 'Slatted Wall Panelling', ar: 'تكسية حوائط بالشرائح الخشبية' },
    { en: 'Floor-to-ceiling vertical wooden slats that add warmth and rhythm to any wall.', ar: 'شرائح خشبية رأسية من الأرض حتى السقف تضيف دفئًا وإيقاعًا لأي حائط.' },
    { en: 'A modern feature wall made of tightly spaced vertical wooden slats — ideal behind a sofa, bed or reception desk, or to hide doors and storage. Send us your wall dimensions to explore the idea.',
      ar: 'حائط مميز عصري من شرائح خشبية رأسية متقاربة، مثالي خلف الكنبة أو السرير أو مكتب الاستقبال، أو لإخفاء الأبواب ووحدات التخزين. أرسل لنا مقاسات الحائط لنناقش الفكرة.' }),
];

// Extended catalogue (generated from tools/catalog/*.json by tools/build-catalog.mjs).
export const PRODUCTS = [
  ...BASE_PRODUCTS,
  ...EXTRA_PRODUCTS.map((p) => product(p.n, p.slug, p.category, false, p.name, p.shortDescription, p.description)),
];
