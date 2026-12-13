// Product text and photographs as the shop shows them: localized (ru/uz) and, where verified, in HD.
import type { Product, Craft } from '@/lib/catalog';
import { COLLECTIONS, CRAFT, type Line } from '@/lib/data';
import { localizeCollection, localizeCraft, localizeLook, section, type Locale } from '@/lib/i18n';
import { getMedia, hdSrc, hdSrcSet } from '@/lib/media';
import ru from '@/lib/content/ru';
import uz from '@/lib/content/uz';
import shop from '@/lib/i18n-strings/sections/shop';

/**
 * Product slug -> HD photograph (lib/media.ts code) of the product's FIRST image. Every pair was checked by eye:
 * the same frame of the same shoot, only larger. Pieces whose HD photograph is a different frame stay on the capture.
 */
export const HD: Record<string, string> = {
  'black-tulle-gown': 'De0sLe8iJpU',
  'ruby-velvet-zardozi-jacket': 'DfFDO2FCIA0',
  'ruby-silk-coat': 'DfbmM9jCOeJ',
  'ruby-taffeta-bow-dress': 'DcpvI3piGNU',
  'black-jacket-embroidered-belt': 'DdqAFT8CHhA',
  'black-silk-robe-ruby-sash': 'DeJ5rHqiKiz',
  'floral-embroidered-jacket': 'DasXo4-CEq2',
  'burgundy-velvet-robe': 'DZeIduIiP_j',
  'gold-border-black-coat': 'DZ7ciZaCD_A',
  'ikat-silk-dress': 'DYt62oVCARy',
  'velvet-vest-puff-sleeves': 'DZy_CL0iFVO',
  'oversized-black-blazer': 'DZO6IzxCFNd',
  'blue-ikat-coat': 'DYRlAPQCJWy',
  'coral-ikat-coat': 'DYJQZwQCCr1',
  'navy-velvet-chapan': 'DcLUFIQiJwk',
  'black-bomber-gold-motifs': 'DbHz1stiLYP',
  'green-silk-coat': 'DTjlwYFCMi1',
  'pink-silk-coat': 'DR31Y11iB1X',
  'black-coat-rose-stripes': 'DTSAsjoCIfY',
  'ruby-velvet-trousers': 'DQ_rROfiM43',
  'black-roses-gown': 'DRq5llViDfH',
  'miniature-sweater': 'DF7pWoxo5Y0',
  'ikat-balloon-dress': 'DFef7wNJdro',
  'embroidered-collar-jacket': 'DDyPnoSI7kT',
  'suzani-patch-denim-jacket': 'DDt4yTQo4hk',
  'ikat-pyramid-bag': 'DVTZRrMiA-P',
  'suzani-frame-bag': 'DKCqStVIb5Z',
};

/** A photograph ready for <img>: `big` = sharp enough to show large (HD, or a ~1000px original). */
export type Pic = { src: string; srcSet?: string; alt: string; w: number; h: number; big: boolean; full: string };

export function pics(p: Product, lang: Locale): Pic[] {
  const name = localProduct(p, lang).name;
  const s = section(shop, lang);
  return p.images.map((im, i) => {
    const m = i === 0 && HD[p.slug] ? getMedia(HD[p.slug]) : undefined;
    if (m) return { src: hdSrc(m.code, 800), srcSet: hdSrcSet(m.code), alt: m.alt[lang], w: m.w, h: m.h, big: true, full: hdSrc(m.code) };
    const original = im.source === 'original';
    // captures are 501x672, the originals about 993x1249
    return { src: im.src, alt: s.view(name, i + 1), w: original ? 993 : 501, h: original ? 1249 : 672, big: original, full: im.src };
  });
}

/** The product with its name and note in this language (the bag, URLs and filters keep the English keys). */
export function localProduct(p: Product, lang: Locale): Product {
  if (lang === 'en') return p;
  const l = localizeLook({ slug: p.slug, name: p.name, note: p.note, line: p.line, collection: p.collection, images: [] }, lang);
  return { ...p, name: l.name, note: l.note };
}

const LINES: Record<Locale, Record<Line, string> | undefined> = { en: undefined, ru: ru.lines, uz: uz.lines };
export const lineLabel = (line: Line, lang: Locale) => LINES[lang]?.[line] ?? line;

export function collectionOf(slug: string, lang: Locale) {
  const c = COLLECTIONS.find((x) => x.slug === slug);
  return c && localizeCollection(c, lang);
}

const craftIndex = (craft: Craft) => CRAFT.findIndex((k) => k.title.startsWith(craft));
/** The house's craft entry (title, sub, text, img) for a craft tag, localized. */
export function craftEntry(craft: Craft, lang: Locale) {
  const i = craftIndex(craft);
  return i < 0 ? undefined : localizeCraft(CRAFT[i], i, lang);
}
export const craftLabel = (craft: Craft, lang: Locale) => (lang === 'en' ? craft : craftEntry(craft, lang)?.title ?? craft);
