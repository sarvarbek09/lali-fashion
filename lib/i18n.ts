export const LOCALES = ['en'] as const;
export type Locale = (typeof LOCALES)[number];

// UI strings only; content (products, stories) lives in the catalogue. ru/uz = another dictionary of this shape.
const en = {
  nav: {
    home: 'Home', shop: 'Shop', collections: 'Collections', archive: 'Archive', house: 'The House', visit: 'Visit',
    women: 'Women', men: 'Men', accessories: 'Accessories', main: 'Main', homeLabel: 'LALI, home',
    menu: 'Menu', close: 'Close', search: 'Search',
    pieces: (n: number) => `${n} pieces`,
    searchLabel: 'Search pieces, collections, crafts',
    results: (n: number, total: number) => (total ? (total > n ? `${n} of ${total} pieces` : `${total} pieces`) : 'Nothing matches'),
  },
  skip: 'Skip to content',
  pending: 'Photograph pending',
  shop: {
    all: 'All pieces',
    note: 'LALI sells from its Tashkent boutique. Prices are given on request: save the pieces you like and send the list to the atelier in one message.',
    filters: 'Filters',
    line: 'Line',
    collection: 'Collection',
    craft: 'Craft',
    shown: (n: number) => (n === 1 ? '1 piece' : `${n} pieces`),
    clear: 'Clear filters',
    none: 'No piece matches these filters.',
  },
  product: {
    size: 'Size',
    sizeTbc: 'Size confirmed with the atelier after your request',
    chooseSize: 'Choose a size',
    askNoJs: 'Ask the atelier about this piece by email',
    addNamed: (name: string) => `Add to bag: ${name}`,
    // provisional crafts are inferred from the house's copy, not confirmed by it (see KNOWN_ISSUES)
    craftTbc: (craft: string) => (craft === 'Zardozi' ? 'Gold embroidery (zardozi, to be confirmed)' : `${craft} (to be confirmed)`),
    madeWith: 'Made with',
    shipping: 'Shipping',
    returns: 'Returns',
    detailsTbc: 'Details to follow from the atelier',
    related: 'From the same story',
    gallery: (name: string) => `Photographs of ${name}`,
  },
  home: {
    title: 'LALI Fashion House',
    readStory: 'Read the story',
    piecesIn: (title: string, n: number) => `${title}: ${n === 1 ? '1 piece' : `${n} pieces`}`,
    shopStory: (n: number) => `Shop this story (${n})`,
    cover: (title: string) => `${title}, photograph from the story`,
    shown: 'Shown at',
    visit: 'Visit the boutique',
    hoursTbc: 'Opening hours to follow',
    map: 'Open in Google Maps',
  },
  footer: {
    nav: 'Site',
    shipping: 'Shipping and returns: details to follow from the atelier',
    credit: '© LALI Fashion House, Tashkent · Photographs: LALI, from @lalifashion',
  },
  collections: {
    title: 'Collections',
    photo: (title: string, n: number) => `${title}, photograph ${n}`,
    photos: (title: string) => `${title}: photographs`,
    pieces: (title: string) => `Pieces from ${title}`,
    next: 'Next collection',
  },
  archive: {
    title: 'Archive',
    count: (n: number) => `${n} photographs`,
    drag: 'drag to explore',
    stage: (n: number) => `Archive of ${n} photographs. Drag, scroll or use the arrow keys to move; click a photograph, or press Enter for the one in the centre, to enlarge it.`,
    enlarge: (n: number) => `Enlarge photograph ${n}`,
    photo: 'LALI photograph from the archive',
  },
  visit: {
    title: 'Visit the boutique',
    hours: 'Hours',
    orders: 'Orders and fittings',
    ordersText: 'Message the house on Instagram or write by email; the atelier answers with price, sizes and availability.',
    email: 'Email',
    message: 'Message LALI on Instagram',
  },
  notFound: { title: 'Page not found', body: 'This page is not in the house.', back: 'Back to LALI' },
  root: { continue: 'Continue to LALI' },
  bag: {
    title: 'Bag',
    close: 'Close',
    empty: 'Your bag is empty.',
    size: (s: string) => `Size: ${s}`,
    sizeTbc: 'Size to confirm',
    price: 'Price on request',
    fewer: (name: string) => `Fewer: ${name}`,
    more: (name: string) => `More: ${name}`,
    qty: 'Quantity',
    remove: 'Remove',
    removeLabel: (name: string) => `Remove ${name}`,
    replies: 'The atelier replies with price and availability.',
    email: 'Send by email',
    instagram: 'Send on Instagram',
    copied: 'Your order is copied. Paste it in the Instagram chat.',
    copyThis: 'Copy this message, then paste it in the chat',
    openChat: 'Open the Instagram chat',
    add: 'Add to bag',
    addShort: 'Add',
    inBag: (n: number) => `In bag (${n})`,
    noscript: 'Saving pieces to the bag needs JavaScript. You can still write to the atelier at',
  },
};
export type Dict = typeof en;
const DICTS: Record<Locale, Dict> = { en };

export function isLocale(s: string): s is Locale {
  return (LOCALES as readonly string[]).includes(s);
}

export function t(lang: Locale): Dict {
  return DICTS[lang];
}

/** href('en', '/shop/') → '/en/shop/'. `path` must start with '/'. */
export function href(lang: Locale, path: string): string {
  return `/${lang}${path}`;
}
