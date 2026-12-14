// Mirrors the en dictionary in lib/i18n.ts at commit f3107cb
// Swap the Dict import for `typeof import('./en').default` once en moves here.
import type { Dict } from '../i18n';

// Uzbek takes no plural after a number: 1 ta model, 5 ta model. "Model" is what a fashion house calls a design.
const pieces = (n: number) => `${n} ta model`;
const photos = (n: number) => `${n} ta surat`;

const uz: Dict = {
  nav: {
    home: 'Bosh sahifa', shop: 'Katalog', collections: 'Kolleksiyalar', archive: 'Arxiv', house: 'Moda uyi', visit: 'Butik',
    women: 'Ayollar', men: 'Erkaklar', accessories: 'Aksessuarlar', main: 'Asosiy menyu', homeLabel: 'LALI, bosh sahifa',
    menu: 'Menyu', close: 'Yopish', search: 'Qidiruv',
    pieces,
    searchLabel: 'Libos, kolleksiya yoki hunar bo‘yicha qidiring',
    results: (n: number, total: number) => (total ? (total > n ? `${total} ta modeldan ${n} tasi` : pieces(total)) : 'Hech narsa topilmadi'),
  },
  skip: 'Asosiy mazmunga o‘tish',
  pending: 'Surat tez orada qo‘shiladi',
  shop: {
    all: 'Barcha liboslar',
    note: 'LALI liboslari Toshkentdagi butikda sotiladi. Narxini atelye aytadi: yoqqan modellarni savatga qo‘shing va ro‘yxatni bitta xabarda yuboring.',
    filters: 'Filtrlar',
    line: 'Liniya',
    collection: 'Kolleksiya',
    craft: 'Hunar',
    shown: pieces,
    clear: 'Filtrlarni tozalash',
    none: 'Bu filtrlar bo‘yicha hech narsa topilmadi.',
  },
  product: {
    size: 'O‘lcham',
    sizeTbc: 'O‘lchamni atelye siz bilan kelishib oladi',
    chooseSize: 'O‘lchamni tanlang',
    askNoJs: 'Shu model haqida atelyega xat yozish',
    addNamed: (name: string) => `Savatga qo‘shish: ${name}`,
    // craft arrives as the English catalogue key
    madeWith: 'Texnika',
    related: 'Shu kolleksiyadan',
    gallery: (name: string) => `${name}: suratlar`,
  },
  home: {
    title: 'LALI moda uyi',
    readStory: 'Hikoyani o‘qish',
    piecesIn: (title: string, n: number) => `${title}: ${pieces(n)}`,
    shopStory: (n: number) => `Kolleksiyadagi liboslar (${n})`,
    cover: (title: string) => `${title} kolleksiyasidan surat`,
    shown: 'Namoyishlar',
    visit: 'Butikka tashrif',
    map: 'Google Xaritada ochish',
  },
  footer: {
    nav: 'Sayt',
    shipping: 'Yetkazib berish, qaytarish va ish vaqtini atelyedan so‘rang',
    credit: '© LALI moda uyi, Toshkent · Suratlar: LALI, @lalifashion sahifasidan',
  },
  collections: {
    title: 'Kolleksiyalar',
    photo: (title: string, n: number) => `${title}, ${n}-surat`,
    photos: (title: string) => `${title}: suratlar`,
    pieces: (title: string) => `«${title}» liboslari`,
    next: 'Keyingi kolleksiya',
  },
  archive: {
    title: 'Arxiv',
    count: photos,
    drag: 'ko‘rish uchun suring',
    stage: (n: number) => `Arxivda ${photos(n)}. Sichqoncha bilan suring, aylantiring yoki strelka tugmalaridan foydalaning. Suratni kattalashtirish uchun ustiga bosing; Enter tugmasi markazdagi suratni ochadi.`,
    enlarge: (n: number) => `${n}-suratni kattalashtirish`,
    photo: 'Arxivdan LALI surati',
  },
  visit: {
    title: 'Butikka tashrif',
    orders: 'Buyurtma va kiyib ko‘rish',
    ordersText: 'Instagram’da yoki pochta orqali yozing — atelye narxi, o‘lchami va bor-yo‘qligini aytadi.',
    email: 'Elektron pochta',
    message: 'Instagram’da yozish',
  },
  notFound: { title: 'Sahifa topilmadi', body: 'Bunday sahifa yo‘q yoki o‘chirilgan.', back: 'Bosh sahifaga qaytish' },
  root: { continue: 'LALI saytiga o‘tish' },
  bag: {
    title: 'Savat',
    close: 'Yopish',
    empty: 'Savat hozircha bo‘sh.',
    size: (s: string) => `O‘lcham: ${s}`,
    sizeTbc: 'O‘lcham aniqlanadi',
    price: 'Narxi so‘rov bo‘yicha',
    fewer: (name: string) => `Kamaytirish: ${name}`,
    more: (name: string) => `Ko‘paytirish: ${name}`,
    qty: 'Soni',
    remove: 'O‘chirish',
    removeLabel: (name: string) => `O‘chirish: ${name}`,
    replies: 'Atelye narxi va bor-yo‘qligini yozib yuboradi.',
    email: 'Elektron pochta orqali yuborish',
    instagram: 'Instagram’da yuborish',
    copied: 'Buyurtma nusxalandi — uni Instagram chatiga joylang.',
    copyThis: 'Shu xabarni nusxalab, chatga joylang',
    openChat: 'Instagram chatini ochish',
    add: 'Savatga qo‘shish',
    addShort: 'Qo‘shish',
    inBag: (n: number) => `Savatda (${n})`,
    noscript: 'Savat ishlashi uchun JavaScript kerak. Atelyega to‘g‘ridan-to‘g‘ri yozishingiz mumkin:',
  },
};

export { uz };
export default uz;
