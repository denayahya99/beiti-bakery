export const FLAVORS = [
  { id: 'amsterdam', nameAr: 'أمستردام' },
  { id: 'red-velvet', nameAr: 'ريدفيلفيت' },
  { id: 'kinder', nameAr: 'كيندر' },
  { id: 'chocolate', nameAr: 'شوكولاتة' },
] as const;

export const ADDONS = [
  { id: 'brown-syrup', nameAr: 'سيروب شوكولاته بني', price: 2 },
  { id: 'feuilletine', nameAr: 'فيوتين', price: 2 },
] as const;

export type FlavorId = (typeof FLAVORS)[number]['id'];

export const DEFAULT_FLAVOR_ID: FlavorId = 'chocolate';

export const ADDON_UNIT_PRICE = 2;
export type AddonId = (typeof ADDONS)[number]['id'];

export interface ProductOption {
  id: number;
  nameAr: string;
  detailsAr?: string;
  price: number;
  pieces?: number;
  badgeAr?: string;
}

export interface Product {
  id: number;
  slug: string;
  nameAr: string;
  descriptionAr: string;
  imageUrl: string;
  hasFlavorSelection?: boolean;
  options: ProductOption[];
}

export const PRODUCTS: Record<string, Product> = {
  'cookie-scoop': {
    id: 1,
    nameAr: 'سكوب كوكيز',
    slug: 'cookie-scoop',
    descriptionAr: 'كوكي طازج محضّر بحب، جاهز للأكل وطازج من الفرن.',
    imageUrl: '/images/cookie-scoop.png',
    hasFlavorSelection: true,
    options: [
      { id: 1, nameAr: 'الوجبة الشخصية', detailsAr: 'قطعتان صغيرتان – تكفي شخصًا واحدًا', price: 18, pieces: 2 },
      { id: 2, nameAr: 'وجبة لشخصين', detailsAr: '4 قطع – تكفي شخصين', price: 35, pieces: 4 },
      { id: 3, nameAr: 'وجبة العائلة الصغيرة', detailsAr: '6 قطع – تكفي 3 أشخاص', price: 50, pieces: 6 },
      { id: 4, nameAr: 'وجبة لأربعة أشخاص', detailsAr: '8 قطع – تكفي 4 أشخاص', price: 65, pieces: 8 },
      { id: 5, nameAr: 'وجبة لخمسة أشخاص', detailsAr: '10 قطع – تكفي 5 أشخاص', price: 80, pieces: 10 },
      { id: 6, nameAr: 'وجبة لستة أشخاص', detailsAr: '12 قطعة – تكفي 6 أشخاص', price: 90, pieces: 12, badgeAr: 'الأكثر طلبًا' },
    ],
  },
  'frozen-cookies': {
    id: 5,
    nameAr: 'كوكيز مجمد',
    slug: 'frozen-cookies',
    descriptionAr: 'سكوب كوكيز مجمّد جاهز للخبز المنزلي — تحكّمي بالوقت واطلبيه متى بدك.',
    imageUrl: '/images/frozen-cookies.png',
    hasFlavorSelection: true,
    options: [
      { id: 15, nameAr: 'الوجبة الشخصية', detailsAr: '2 قطعة صغيرة – 1 شخص', price: 16, pieces: 2, badgeAr: 'الحد الأدنى للطلب' },
      { id: 16, nameAr: 'وجبة العائلة الصغيرة', detailsAr: '6 حبات – 3 أشخاص', price: 45, pieces: 6 },
      { id: 17, nameAr: 'وجبة الستة', detailsAr: '12 حبة – 6 أشخاص', price: 85, pieces: 12 },
      { id: 18, nameAr: 'وجبة المشاركة', detailsAr: '16 حبة – 8 أشخاص', price: 110, pieces: 16 },
      { id: 19, nameAr: 'الوجبة العائلية', detailsAr: '20 حبة – 10 أشخاص', price: 135, pieces: 20 },
      { id: 20, nameAr: 'عرض الدزينة', detailsAr: '24 حبة – 12 شخص', price: 160, pieces: 24 },
    ],
  },
  'cookie-classic': {
    id: 2,
    nameAr: 'كلاسيك كوكيز',
    slug: 'cookie-classic',
    descriptionAr: 'كلاسيك كوكيز طازج بحبيبات الشوكولاتة، مقرمش من الخارج وطري من الداخل.',
    imageUrl: '/images/cookie-classic.png',
    hasFlavorSelection: true,
    options: [
      { id: 7, nameAr: 'حبة واحدة', detailsAr: '1 كوكي', price: 10, pieces: 1 },
      { id: 8, nameAr: 'ثلاث حبات', detailsAr: '3 كوكي', price: 27, pieces: 3 },
      { id: 9, nameAr: 'أربع حبات', detailsAr: '4 كوكي', price: 35, pieces: 4 },
      { id: 10, nameAr: 'ست حبات', detailsAr: '6 كوكي', price: 52, pieces: 6, badgeAr: 'الأكثر طلبًا' },
    ],
  },
  'chocolate-cake': {
    id: 3,
    nameAr: 'كعكة الشوكولاتة',
    slug: 'chocolate-cake',
    descriptionAr: 'كيكة شوكولاتة غنية وطازجة، مناسبة للمناسبات والضيافة.',
    imageUrl: '/images/chocolate-cake.png',
    options: [
      { id: 11, nameAr: 'الحجم الصغير', price: 10 },
      { id: 13, nameAr: 'الحجم الكبير', price: 40 },
    ],
  },
  'strawberry-juice': {
    id: 4,
    nameAr: 'عصير الفراولة',
    slug: 'strawberry-juice',
    descriptionAr: 'عصير فراولة طازج ومنعش.',
    imageUrl: '/images/strawberry-juice.png',
    options: [
      { id: 14, nameAr: 'حجم واحد', price: 18 },
    ],
  },
  'summer-box': {
    id: 6,
    nameAr: 'بوكس الصيف',
    slug: 'summer-box',
    descriptionAr:
      'يشمل لكل شخص عصير توت و10 بالونات ماء وفرد مي. مناسب للطلعات والبحر ولمّات الأصحاب والعائلة.',
    imageUrl: '/images/summer-box.png',
    options: [
      { id: 21, nameAr: 'لشخصين', detailsAr: '2 أشخاص', price: 60, badgeAr: 'الحد الأدنى للطلب' },
      { id: 22, nameAr: '3 أشخاص', detailsAr: '3 أشخاص', price: 80 },
      { id: 23, nameAr: '4 أشخاص', detailsAr: '4 أشخاص', price: 100 },
      { id: 24, nameAr: '5 أشخاص', detailsAr: '5 أشخاص', price: 120 },
      { id: 25, nameAr: '6 أشخاص', detailsAr: '6 أشخاص', price: 140 },
      { id: 26, nameAr: '7 أشخاص', detailsAr: '7 أشخاص', price: 160 },
      { id: 27, nameAr: '8 أشخاص', detailsAr: '8 أشخاص', price: 180 },
      { id: 28, nameAr: '9 أشخاص', detailsAr: '9 أشخاص', price: 200 },
      { id: 29, nameAr: '10 أشخاص', detailsAr: '10 أشخاص', price: 220 },
    ],
  },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);
