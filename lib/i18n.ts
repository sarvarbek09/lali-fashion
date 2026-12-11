export const LOCALES = ['en'] as const;
export type Locale = (typeof LOCALES)[number];

// UI strings only; content (products, stories) lives in the catalogue. ru/uz = another dictionary of this shape.
const en = {
  nav: { home: 'Home', shop: 'Shop', collections: 'Collections', archive: 'Archive', house: 'The House', visit: 'Visit' },
  skip: 'Skip to content',
  pending: 'Photograph pending',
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
