// ---------------------------------------------------------------------------
// Carpenters (static data).
//
// Field reference:
//   id               stable identifier
//   name             { en, ar } — full name
//   role             { en, ar } — title / main specialty
//   experienceYears  number or null (null hides it). Only enter verified values.
//   bio              { en, ar } — 1–2 sentences
//   specialties      category ids from js/data/categories.js (shown as links)
//   phone            international digits only, e.g. '201001234567' (null hides call/WhatsApp)
//   phoneDisplay     how the number is shown, e.g. '+20 100 123 4567'
//   whatsapp         true → show a WhatsApp button for this number
//   photo            square portrait (480×480), e.g. 'assets/images/team/name.webp' (null → initials)
//                    originals live in assets/images/carpenters/
//   portrait         optional tall photo (800×1000) for the owner spotlight
//   initials         optional override, string or { en, ar }
//   owner            true → shows an "Owner" badge
//   cover            workshop photo shown at the top of the card
//   placeholder      true → shows a "Placeholder profile" badge
// ---------------------------------------------------------------------------
export const TEAM = [
  {
    id: 'metwally-gomaa',
    placeholder: false,
    owner: true,
    name: { en: 'Metwally Gomaa', ar: 'متولى جمعه' },
    role: { en: 'Workshop Owner & Master Carpenter', ar: 'صاحب الورشة ونجار رئيسي' },
    experienceYears: null, // add verified years, e.g. 25
    bio: {
      en: 'Owner of the workshop. Talk to him directly about any new project, design or quotation.',
      ar: 'صاحب الورشة. تواصل معه مباشرة بخصوص أي مشروع جديد أو تصميم أو عرض سعر.',
    },
    specialties: [], // optional category ids, e.g. ['bedrooms', 'kitchens']
    phone: '201276896358',
    phoneDisplay: '+20 127 689 6358',
    whatsapp: true,
    photo: 'assets/images/team/metwally-gomaa.webp',
    portrait: 'assets/images/team/metwally-gomaa-portrait.webp', // tall photo for the "Meet the owner" section
    initials: { en: 'MG', ar: 'م ج' },
    cover: 'assets/images/team/work-1.webp',
  },
  {
    id: 'youssef-metwally',
    placeholder: false,
    name: { en: 'Youssef Metwally', ar: 'يوسف متولى' },
    role: { en: 'Carpenter', ar: 'نجار' },
    experienceYears: null,
    bio: {
      en: 'Part of the workshop team. Call or message him to follow up on your order.',
      ar: 'من فريق الورشة. اتصل به أو راسله لمتابعة طلبك.',
    },
    specialties: [],
    phone: '201055787531',
    phoneDisplay: '+20 105 578 7531',
    whatsapp: true,
    photo: 'assets/images/team/youssef-metwally.webp',
    initials: { en: 'YM', ar: 'ي م' },
    cover: 'assets/images/team/work-2.webp',
  },
  {
    id: 'mohamed-ibrahim',
    placeholder: false,
    name: { en: 'Mohamed Ibrahim', ar: 'محمد ابراهيم' },
    role: { en: 'Carpenter', ar: 'نجار' },
    experienceYears: null,
    bio: {
      en: 'Part of the workshop team. Reach him through the main WhatsApp number.',
      ar: 'من فريق الورشة. يمكنك التواصل معه عبر رقم واتساب الرئيسي.',
    },
    specialties: [],
    phone: null, // no direct number
    phoneDisplay: null,
    whatsapp: false,
    photo: 'assets/images/team/mohamed-ibrahim.webp',
    initials: { en: 'MI', ar: 'م إ' },
    cover: 'assets/images/team/work-3.webp',
  },
];
