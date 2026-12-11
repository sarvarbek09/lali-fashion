import { getProduct } from '@/lib/catalog';

export type BagLine = { slug: string; size: string | null; qty: number };
export const BAG_KEY = 'lali-bag';
export const LEGACY_KEY = 'lali-list';
export const MAX_QTY = 9;

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.trunc(n)));
const same = (l: BagLine, slug: string, size: string | null) => l.slug === slug && l.size === size;

export function addLine(bag: BagLine[], slug: string, size: string | null): BagLine[] {
  return bag.some((l) => same(l, slug, size))
    ? bag.map((l) => (same(l, slug, size) ? { ...l, qty: clamp(l.qty + 1) } : l))
    : [...bag, { slug, size, qty: 1 }];
}

export function setQty(bag: BagLine[], slug: string, size: string | null, qty: number): BagLine[] {
  if (!(qty >= 1)) return removeLine(bag, slug, size);
  return bag.map((l) => (same(l, slug, size) ? { ...l, qty: clamp(qty) } : l));
}

export const removeLine = (bag: BagLine[], slug: string, size: string | null): BagLine[] =>
  bag.filter((l) => !same(l, slug, size));

export const bagCount = (bag: BagLine[]): number => bag.reduce((n, l) => n + l.qty, 0);

function read(json: string | null): unknown {
  try { return json === null ? null : JSON.parse(json); } catch { return null; }
}

// Never throws: storage is user-editable. Prefers the bag, falls back to the legacy enquiry list (slug strings).
export function parseBag(raw: string | null, legacy: string | null): BagLine[] {
  const bag = read(raw);
  const items = Array.isArray(bag) ? bag : raw === null && Array.isArray(read(legacy)) ? (read(legacy) as unknown[]).map((slug) => ({ slug })) : [];
  const out: BagLine[] = [];
  for (const it of items) {
    if (!it || typeof it !== 'object') continue;
    const { slug, size, qty } = it as { slug?: unknown; size?: unknown; qty?: unknown };
    if (typeof slug !== 'string' || !getProduct(slug)) continue;
    const s = typeof size === 'string' ? size : null;
    const n = typeof qty === 'number' && Number.isFinite(qty) ? clamp(qty) : 1;
    const i = out.findIndex((l) => same(l, slug, s));
    if (i >= 0) out[i] = { ...out[i], qty: clamp(out[i].qty + n) };
    else out.push({ slug, size: s, qty: n });
  }
  return out;
}
