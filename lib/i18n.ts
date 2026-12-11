/*
 * i18n for en / ru / uz. Every [lang] route is generated for all three; missing translations fall back to English.
 *
 * UI strings
 *   lib/i18n-strings/en.ts   the English dictionary (the shape every locale mirrors)
 *   lib/i18n-strings/ru.ts   lib/i18n-strings/uz.ts   (translator; wired in DICTS below)
 *   t(lang) / getDict(lang)  the dictionary for a locale, English filling any key a translation lacks
 *
 * Section strings (wave 2): each new area keeps its own strings in one file, so parallel work never touches en.ts.
 *   // lib/i18n-strings/sections/show.ts
 *   import type { SectionStrings } from '@/lib/i18n';
 *   const en = { title: 'The show', looks: (n: number) => `${n} looks` };
 *   export default { en, ru: { title: 'Показ' }, uz: {} } satisfies SectionStrings<typeof en>;
 *   // in a component
 *   import show from '@/lib/i18n-strings/sections/show';
 *   const s = section(show, lang); // ru/uz may be partial; English fills the gaps
 *
 * Content (lib/data.ts text): localizeCollection / localizeLook / localizeShow / localizeCraft take a locale and an
 * optional overlay map keyed by slug (collections, looks) or index (shows, crafts). English is the base.
 *
 * Paths: href(lang, '/shop/') -> '/en/shop/'; switchLocale(pathname, 'ru') for the language switcher;
 * alternates(lang, '/shop/') for page metadata (canonical + hreflang).
 */
import { en, type Dict } from './i18n-strings/en';
import type { Collection, CRAFT, Look, SHOWS } from './data';

export type { Dict };
export const LOCALES = ['en', 'ru', 'uz'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Value for <html lang> and hreflang: Uzbek is written in Latin script on this site. */
export const HTML_LANG: Record<Locale, string> = { en: 'en', ru: 'ru', uz: 'uz-Latn' };
/** Each language named in itself, for the switcher. */
export const LOCALE_NAME: Record<Locale, string> = { en: 'English', ru: 'Русский', uz: 'O‘zbekcha' };
export const LOCALE_SHORT: Record<Locale, string> = { en: 'En', ru: 'Ru', uz: 'Uz' };

type Fn = (...args: never[]) => unknown;
export type DeepPartial<T> = T extends Fn ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

/** Deep merge of plain objects: overlay wins where it has a value, base fills the rest. */
export function withFallback<T>(base: T, overlay?: DeepPartial<T>): T {
  if (overlay === undefined || overlay === null) return base;
  if (typeof base !== 'object' || base === null || Array.isArray(base)) return overlay as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(overlay as Record<string, unknown>)) {
    if (v !== undefined) out[k] = withFallback(out[k], v as DeepPartial<unknown>);
  }
  return out as T;
}

// TODO(coordinator): import { ru } from './i18n-strings/ru'; import { uz } from './i18n-strings/uz'; and put them here.
const OVERLAYS: Record<Locale, DeepPartial<Dict> | undefined> = { en: undefined, ru: undefined, uz: undefined };
const DICTS = Object.fromEntries(LOCALES.map((l) => [l, withFallback(en, OVERLAYS[l])])) as Record<Locale, Dict>;

export function isLocale(s: string): s is Locale {
  return (LOCALES as readonly string[]).includes(s);
}

export const getDict = (lang: Locale): Dict => DICTS[lang] ?? en;
export const t = getDict;

export type SectionStrings<T> = { en: T; ru?: DeepPartial<T>; uz?: DeepPartial<T> };
export const section = <T>(s: SectionStrings<T>, lang: Locale): T => (lang === 'en' ? s.en : withFallback(s.en, s[lang]));

/** href('en', '/shop/') → '/en/shop/'. `path` must start with '/'. */
export function href(lang: Locale, path: string): string {
  return `/${lang}${path}`;
}

/** The same page in another locale: '/en/shop/x/' → '/ru/shop/x/'. Paths without a locale go to that locale's home. */
export function switchLocale(pathname: string, to: Locale): string {
  const m = pathname.match(/^\/([^/]+)(\/.*)?$/);
  return m && isLocale(m[1]) ? href(to, m[2] || '/') : href(to, '/');
}

/** Metadata alternates for a page: canonical in this locale, hreflang for every locale, x-default English. */
export function alternates(lang: Locale, path: string) {
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], href(l, path)]));
  languages['x-default'] = href(DEFAULT_LOCALE, path);
  return { canonical: href(lang, path), languages };
}

// ---- content overlays (lib/data.ts text) ----
type ShowEntry = (typeof SHOWS)[number];
type CraftEntry = (typeof CRAFT)[number];
export type CollectionText = Partial<Pick<Collection, 'title' | 'season' | 'place' | 'lede' | 'body'>>;
export type LookText = Partial<Pick<Look, 'name' | 'note'>>;
export type ShowText = Partial<Pick<ShowEntry, 'title' | 'text'>>;
export type CraftText = Partial<Pick<CraftEntry, 'title' | 'sub' | 'text'>>;
export type ContentOverlay = {
  collections?: Record<string, CollectionText>;
  looks?: Record<string, LookText>;
  shows?: Record<number, ShowText>;
  craft?: Record<number, CraftText>;
};

// TODO(coordinator): import the translator's lib/content/ru.ts and lib/content/uz.ts here.
const CONTENT: Record<Locale, ContentOverlay | undefined> = { en: undefined, ru: undefined, uz: undefined };

const pick = <T extends object>(base: T, o: object | undefined): T => (o ? ({ ...base, ...Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) } as T) : base);

export const localizeCollection = (c: Collection, lang: Locale, overlay = CONTENT[lang]?.collections): Collection => pick(c, overlay?.[c.slug]);
export const localizeLook = (l: Look, lang: Locale, overlay = CONTENT[lang]?.looks): Look => pick(l, overlay?.[l.slug]);
export const localizeShow = (s: ShowEntry, i: number, lang: Locale, overlay = CONTENT[lang]?.shows): ShowEntry => pick(s, overlay?.[i]);
export const localizeCraft = (c: CraftEntry, i: number, lang: Locale, overlay = CONTENT[lang]?.craft): CraftEntry => pick(c, overlay?.[i]);
