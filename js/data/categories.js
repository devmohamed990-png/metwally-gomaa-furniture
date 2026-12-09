// ---------------------------------------------------------------------------
// Product categories (static data).
// - `id` is stable and referenced by products[].category.
// - Only categories that contain at least one product are shown on the site.
// - `order` controls display order.
// ---------------------------------------------------------------------------
export const CATEGORIES = [
  {
    id: 'bedrooms',
    order: 1,
    icon: 'bed-double',
    image: 'assets/images/categories/bedrooms.webp',
    name: { en: 'Bedrooms', ar: 'غرف النوم' },
    description: { en: 'Beds, headboards and nightstands for restful spaces.', ar: 'أسرّة وظهور سرير وكومودينو لمساحات هادئة ومريحة.' },
  },
  {
    id: 'living-rooms',
    order: 2,
    icon: 'armchair',
    image: 'assets/images/categories/living-rooms.webp',
    name: { en: 'Living Rooms', ar: 'غرف المعيشة' },
    description: { en: 'Sofas, TV units and pieces made for everyday living.', ar: 'كنب ووحدات تلفزيون وقطع مصممة للحياة اليومية.' },
  },
  {
    id: 'dining-rooms',
    order: 3,
    icon: 'utensils-crossed',
    image: 'assets/images/categories/dining-rooms.webp',
    name: { en: 'Dining Rooms', ar: 'غرف السفرة' },
    description: { en: 'Dining tables, chairs and sideboards for gathering.', ar: 'طاولات سفرة وكراسي وبوفيهات للمّة العائلة.' },
  },
  {
    id: 'kitchens',
    order: 4,
    icon: 'cooking-pot',
    image: 'assets/images/categories/kitchens.webp',
    name: { en: 'Kitchens', ar: 'المطابخ' },
    description: { en: 'Kitchen cabinetry planned around how you cook.', ar: 'وحدات مطبخ مخططة حسب طريقة استخدامك.' },
  },
  {
    id: 'wardrobes',
    order: 5,
    icon: 'shirt',
    image: 'assets/images/categories/wardrobes.webp',
    name: { en: 'Wardrobes', ar: 'الدواليب' },
    description: { en: 'Hinged and sliding wardrobes with organized storage.', ar: 'دواليب بأبواب مفصلية أو منزلقة مع تنظيم داخلي.' },
  },
  {
    id: 'doors',
    order: 6,
    icon: 'door-open',
    image: 'assets/images/categories/doors.webp',
    name: { en: 'Doors', ar: 'الأبواب' },
    description: { en: 'Entrance and interior doors with a crafted finish.', ar: 'أبواب مداخل وأبواب داخلية بتشطيب متقن.' },
  },
  {
    id: 'office-furniture',
    order: 7,
    icon: 'briefcase',
    image: 'assets/images/categories/office-furniture.webp',
    name: { en: 'Office Furniture', ar: 'أثاث المكاتب' },
    description: { en: 'Desks and shelving for focused work at home or office.', ar: 'مكاتب وأرفف للعمل بتركيز في البيت أو المكتب.' },
  },
  {
    id: 'custom-furniture',
    order: 8,
    icon: 'pencil-ruler',
    image: 'assets/images/categories/custom-furniture.webp',
    name: { en: 'Custom Furniture', ar: 'أثاث حسب الطلب' },
    description: { en: 'Built-in and made-to-measure ideas for unique spaces.', ar: 'أفكار مدمجة وتفصيل على المقاس للمساحات الخاصة.' },
  },
];
