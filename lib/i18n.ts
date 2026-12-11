export const LOCALES = ['en'] as const;
export type Locale = (typeof LOCALES)[number];

// UI strings only; content (products, stories) lives in the catalogue. ru/uz = another dictionary of this shape.
const en = {
  nav: { home: 'Home', shop: 'Shop', collections: 'Collections', archive: 'Archive', house: 'The House', visit: 'Visit' },
  skip: 'Skip to content',
  pending: 'Photograph pending',
  notFound: { title: 'Page not found', body: 'This page is not in the house.', back: 'Back to LALI' },
  root: { continue: 'Continue to LALI' },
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
