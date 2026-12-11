// Mirrors the en dictionary in lib/i18n.ts at commit f3107cb
// Swap the Dict import for `typeof import('./en').default` once en moves here.
import type { Dict } from '../i18n';

// Uzbek takes no plural after a number: 1 ta buyum, 5 ta buyum.
const pieces = (n: number) => `${n} ta buyum`;
const photos = (n: number) => `${n} ta surat`;

const uz: Dict = {
  nav: {
    home: 'Bosh sahifa', shop: 'Katalog', collections: 'Kolleksiyalar', archive: 'Arxiv', house: 'Moda uyi', visit: 'Butik',
    women: 'Ayollar', men: 'Erkaklar', accessories: 'Aksessuarlar', main: 'Asosiy menyu', homeLabel: 'LALI, bosh sahifa',
    menu: 'Menyu', close: 'Yopish', search: 'Qidiruv',
    pieces,
    searchLabel: 'Buyumlar, kolleksiyalar va hunarlar bo‘yicha qidirish',
    results: (n: number, total: number) => (total ? (total > n ? `${total} ta buyumdan ${n} tasi` : pieces(total)) : 'Hech narsa topilmadi'),
  },
  skip: 'Asosiy mazmunga o‘tish',
  pending: 'Surat tez orada qo‘shiladi',
  shop: {
    all: 'Barcha buyumlar',
    note: 'LALI o‘z buyumlarini Toshkentdagi butikda sotadi. Narxlar so‘rov bo‘yicha aytiladi: yoqqan buyumlarni saqlab qo‘ying va ro‘yxatni atelyega bitta xabarda yuboring.',
    filters: 'Filtrlar',
    line: 'Liniya',
    collection: 'Kolleksiya',
    craft: 'Hunar',
    shown: pieces,
    clear: 'Filtrlarni tozalash',
    none: 'Bu filtrlarga mos buyum topilmadi.',
  },
  product: {
    size: 'O‘lcham',
    sizeTbc: 'O‘lcham so‘rovingizdan so‘ng atelye bilan aniqlanadi',
    chooseSize: 'O‘lchamni tanlang',
    askNoJs: 'Bu buyum haqida atelyedan elektron pochta orqali so‘rash',
    addNamed: (name: string) => `Savatga qo‘shish: ${name}`,
    // craft arrives as the English catalogue key
    craftTbc: (craft: string) => (craft === 'Zardozi' ? 'Zardo‘zlik (aniqlanmoqda)' : `${craft} (aniqlanmoqda)`),
    madeWith: 'Texnika',
    shipping: 'Yetkazib berish',
    returns: 'Qaytarish',
    detailsTbc: 'Tafsilotlarni atelye keyinroq ma’lum qiladi',
    related: 'Shu hikoyadan',
    gallery: (name: string) => `${name}: suratlar`,
  },
  home: {
    title: 'LALI moda uyi',
    readStory: 'Hikoyani o‘qish',
    piecesIn: (title: string, n: number) => `${title}: ${pieces(n)}`,
    shopStory: (n: number) => `Shu hikoyadagi buyumlar (${n})`,
    cover: (title: string) => `${title}, hikoyadan surat`,
    shown: 'Namoyishlar',
    visit: 'Butikka tashrif',
    hoursTbc: 'Ish vaqti keyinroq ma’lum qilinadi',
    map: 'Google Xaritada ochish',
  },
  footer: {
    nav: 'Sayt',
    shipping: 'Yetkazib berish va qaytarish: tafsilotlarni atelye keyinroq ma’lum qiladi',
    credit: '© LALI moda uyi, Toshkent · Suratlar: LALI, @lalifashion sahifasidan',
  },
  collections: {
    title: 'Kolleksiyalar',
    photo: (title: string, n: number) => `${title}, ${n}-surat`,
    photos: (title: string) => `${title}: suratlar`,
    pieces: (title: string) => `«${title}» kolleksiyasidan buyumlar`,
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
    hours: 'Ish vaqti',
    orders: 'Buyurtma va kiyib ko‘rish',
    ordersText: 'Moda uyiga Instagram’da yoki elektron pochta orqali yozing — atelye narx, o‘lchamlar va mavjudligi haqida javob beradi.',
    email: 'Elektron pochta',
    message: 'LALIga Instagram’da yozish',
  },
  notFound: { title: 'Sahifa topilmadi', body: 'Moda uyida bunday sahifa yo‘q.', back: 'LALIga qaytish' },
  root: { continue: 'LALI saytiga o‘tish' },
  bag: {
    title: 'Savat',
    close: 'Yopish',
    empty: 'Savatingiz bo‘sh.',
    size: (s: string) => `O‘lcham: ${s}`,
    sizeTbc: 'O‘lcham aniqlanadi',
    price: 'Narxi so‘rov bo‘yicha',
    fewer: (name: string) => `Kamaytirish: ${name}`,
    more: (name: string) => `Ko‘paytirish: ${name}`,
    qty: 'Soni',
    remove: 'O‘chirish',
    removeLabel: (name: string) => `O‘chirish: ${name}`,
    replies: 'Atelye narx va mavjudligi haqida javob beradi.',
    email: 'Elektron pochta orqali yuborish',
    instagram: 'Instagram’da yuborish',
    copied: 'Buyurtmangiz nusxalandi. Uni Instagram chatiga joylashtiring.',
    copyThis: 'Ushbu xabarni nusxalab, chatga joylashtiring',
    openChat: 'Instagram chatini ochish',
    add: 'Savatga qo‘shish',
    addShort: 'Qo‘shish',
    inBag: (n: number) => `Savatda (${n})`,
    noscript: 'Buyumlarni savatga saqlash uchun JavaScript kerak. Atelyega baribir shu manzil orqali yozishingiz mumkin:',
  },
};

export { uz };
export default uz;
