import { LOOKS, type Collection } from '@/lib/data';
import { MEDIA, getMedia, type Media } from '@/lib/media';
import { localizeLook, href, type Locale } from '@/lib/i18n';

/*
 * Which HD photograph shows which piece. Only `verified` media (same garment, same shoot as a lib/data.ts photograph),
 * matched by the garment described in its alt text against the look's name and note. Unmatched photographs carry no name.
 */
export const LOOK_OF: Record<string, string> = {
  De0sLe8iJpU: 'black-tulle-gown',
  DfFDO2FCIA0: 'ruby-velvet-zardozi-jacket',
  DfbmM9jCOeJ: 'ruby-silk-coat',
  DcpvI3piGNU: 'ruby-taffeta-bow-dress',
  DdqAFT8CHhA: 'black-jacket-embroidered-belt',
  DeJ5rHqiKiz: 'black-silk-robe-ruby-sash',
  'DasXo4-CEq2': 'floral-embroidered-jacket',
  DZeIduIiP_j: 'burgundy-velvet-robe',
  DZ7ciZaCD_A: 'gold-border-black-coat',
  DYt62oVCARy: 'ikat-silk-dress',
  DZy_CL0iFVO: 'velvet-vest-puff-sleeves',
  DZO6IzxCFNd: 'oversized-black-blazer',
  DcLUFIQiJwk: 'navy-velvet-chapan',
  DbHz1stiLYP: 'black-bomber-gold-motifs',
  DZ_6kQeiEPB: 'embroidered-black-suit',
  DYRlAPQCJWy: 'blue-ikat-coat',
  DYJQZwQCCr1: 'coral-ikat-coat',
  DYBc6AGiOH7: 'monochrome-ikat-coat',
  DXogy24CAGx: 'zigzag-ikat-coat',
  'DVTZRrMiA-P': 'ikat-pyramid-bag',
  DTjlwYFCMi1: 'green-silk-coat',
  DNha17LIRVT: 'pink-silk-coat',
  DTSAsjoCIfY: 'black-coat-rose-stripes',
  DSkRqdbCG5x: 'black-velvet-silver-embroidery',
  DQ_rROfiM43: 'ruby-velvet-trousers',
  DMzz3VXoF7H: 'saffron-embroidered-dress',
  DRq5llViDfH: 'black-roses-gown',
  DP6aYptCN4R: 'ruby-velvet-jacket-fw25',
  DF7pWoxo5Y0: 'miniature-sweater',
  DFef7wNJdro: 'ikat-balloon-dress',
  DDyPnoSI7kT: 'embroidered-collar-jacket',
  DDt4yTQo4hk: 'suzani-patch-denim-jacket',
  DKCqStVIb5Z: 'suzani-frame-bag',
};

/** The photograph behind each collection's aperture (verified, portrait), and the field colour of its opening. */
export const HERO: Record<string, string> = {
  melancholia: 'DfbmM9jCOeJ',
  ss26: 'DcpvI3piGNU',
  menswear: 'DcLUFIQiJwk',
  'spring-2026': 'DYJQZwQCCr1',
  'fw25-couture': 'DTjlwYFCMi1',
  'ss25-scheherazade': 'DFef7wNJdro',
};
// Melancholia is shot in low light: its fields are ink, every other show's are the house red.
export const toneOf = (slug: string): 'red' | 'dark' => (slug === 'melancholia' ? 'dark' : 'red');

/** Gold of Bukhara source chain: the painted niche, then the garment. */
export const SOURCE = { mural: 'DLsxTogIRa8', garment: 'DR__gKLCHnN' } as const;

export type Frame = { code: string; media: Media; name?: string; href?: string };

const STAGE_MAX = 5; // full, pair, two offset singles: the Looks rhythm once

/** The looks: verified photographs of the collection, named pieces first (in LOOKS order), the hero left out. */
export function stageFrames(c: Collection, lang: Locale): Frame[] {
  const own = MEDIA.filter((m) => m.collection === c.slug && m.verified && m.kind !== 'ornament' && m.code !== HERO[c.slug]);
  const order = LOOKS.filter((l) => l.collection === c.slug).map((l) => l.slug);
  const rank = (m: Media) => (LOOK_OF[m.code] ? order.indexOf(LOOK_OF[m.code]) : order.length);
  const seen = new Set<string>();
  return [...own]
    .sort((a, b) => rank(a) - rank(b))
    .filter((m) => { const s = LOOK_OF[m.code]; if (!s) return true; if (seen.has(s)) return false; seen.add(s); return true; })
    .slice(0, STAGE_MAX)
    .map((m) => {
      const look = LOOKS.find((l) => l.slug === LOOK_OF[m.code]);
      return look
        ? { code: m.code, media: m, name: localizeLook(look, lang).name, href: href(lang, `/shop/${look.slug}/`) }
        : { code: m.code, media: m };
    });
}

/** Photographs for the story chapter: ones the looks do not show (group shots, portraits). They carry no piece name. */
export function storyPhotos(c: Collection, lang: Locale, n = 2): Media[] {
  const onStage = new Set(stageFrames(c, lang).map((f) => f.code));
  return MEDIA.filter((m) => m.collection === c.slug && m.kind !== 'ornament' && m.code !== HERO[c.slug] && !onStage.has(m.code)).slice(0, n);
}

export const heroOf = (slug: string) => getMedia(HERO[slug])!;
