import { COLLECTIONS, LOOKS, img, type Look, type Line } from '@/lib/data';

export type Craft = 'Zardozi' | 'Ikat' | 'Suzani' | 'Beshik';
export type Gender = 'women' | 'men' | 'unisex';
export type Availability = 'unknown' | 'in_stock' | 'made_to_order' | 'sold_out';
export type Money = { amount: number; currency: 'UZS' | 'USD' | 'EUR' }; // minor units
export type Size = { label: string; available: boolean };
export type ProductImage = { src: string; alt: string; source: 'original' | 'capture' };
export type CraftTag = { craft: Craft; provisional: boolean };
export type Product = {
  slug: string; name: string; line: Line; gender: Gender; collection: string;
  crafts: CraftTag[]; images: ProductImage[]; note: string;
  price: Money | null; sizes: Size[] | null; availability: Availability;
};
export type ProductFilter = { gender?: Gender; line?: Line; collection?: string; craft?: Craft };

// Only explicit words in the house's own copy; "gold embroidery" is an inference, so provisional.
export function deriveCrafts(text: string): CraftTag[] {
  const tags: CraftTag[] = [];
  if (/gold[- ](embroider|thread)|zardozi|bukhara gold/i.test(text)) tags.push({ craft: 'Zardozi', provisional: true });
  if (/ikat/i.test(text)) tags.push({ craft: 'Ikat', provisional: false });
  if (/suzani/i.test(text)) tags.push({ craft: 'Suzani', provisional: false });
  return tags;
}

const genderOf = (line: Line): Gender => (line === 'Menswear' ? 'men' : line === 'Accessories' ? 'unisex' : 'women');

const toProduct = (l: Look): Product => ({
  slug: l.slug, name: l.name, line: l.line, gender: genderOf(l.line), collection: l.collection,
  crafts: deriveCrafts(`${l.name} ${l.note}`),
  images: l.images.map((id, i) => ({
    src: img(id),
    alt: `${l.name}, view ${i + 1}`,
    source: id.startsWith('p') ? 'capture' : 'original',
  })),
  note: l.note,
  // No price, sizes or stock are published by the house; the commerce API supplies them later.
  price: null, sizes: null, availability: 'unknown',
});

const PRODUCTS = LOOKS.map(toProduct);
const collectionTitle = (slug: string) => COLLECTIONS.find((c) => c.slug === slug)?.title ?? '';

export function listProducts(f: ProductFilter = {}): Product[] {
  return PRODUCTS.filter(
    (p) =>
      (!f.gender || p.gender === f.gender) &&
      (!f.line || p.line === f.line) &&
      (!f.collection || p.collection === f.collection) &&
      (!f.craft || p.crafts.some((c) => c.craft === f.craft)),
  );
}

export const getProduct = (slug: string): Product | undefined => PRODUCTS.find((p) => p.slug === slug);

export function searchProducts(q: string): Product[] {
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  return PRODUCTS.filter((p) =>
    [p.name, collectionTitle(p.collection), p.line, ...p.crafts.map((c) => c.craft)].some((s) => s.toLowerCase().includes(needle)),
  );
}

/** Collections, newest first (the order of COLLECTIONS; no dates exist). */
export const listCollections = () => COLLECTIONS;
