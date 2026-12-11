import { expect, test } from 'vitest';
import { deriveCrafts, getProduct, listProducts, searchProducts } from '@/lib/catalog';

test('deriveCrafts maps explicit words only', () => {
  expect(deriveCrafts('Blue ikat coat')).toEqual([{ craft: 'Ikat', provisional: false }]);
  expect(deriveCrafts('Embroidered suzani panels')).toEqual([{ craft: 'Suzani', provisional: false }]);
  expect(deriveCrafts('Velvet with gold embroidery')).toEqual([{ craft: 'Zardozi', provisional: true }]);
  expect(deriveCrafts('Velvet with a gold-embroidered front')).toEqual([{ craft: 'Zardozi', provisional: true }]);
  expect(deriveCrafts('Black long coat')).toEqual([]);
  expect(deriveCrafts('Ikat and suzani, gold thread').map((c) => c.craft)).toEqual(['Zardozi', 'Ikat', 'Suzani']);
});
test('no product gets Beshik', () => expect(listProducts({ craft: 'Beshik' })).toEqual([]));
test('gender from line', () => {
  expect(getProduct('navy-velvet-chapan')!.gender).toBe('men');
  expect(getProduct('ikat-pyramid-bag')!.gender).toBe('unisex');
  expect(getProduct('green-silk-coat')!.gender).toBe('women');
});
test('unsupplied commerce fields are empty, never invented', () => {
  for (const p of listProducts()) { expect(p.price).toBeNull(); expect(p.sizes).toBeNull(); expect(p.availability).toBe('unknown'); }
});
test('41 products, filters combine', () => {
  expect(listProducts()).toHaveLength(41);
  expect(listProducts({ gender: 'men', collection: 'menswear' }).every((p) => p.line === 'Menswear')).toBe(true);
});
test('images: capture vs original by size class', () => {
  expect(getProduct('ruby-silk-coat')!.images[0].source).toBe('original'); // /img/hero-red.webp, ~1124px
  expect(getProduct('green-silk-coat')!.images[0].source).toBe('capture'); // /img/lk/p87.webp, ~501px
});
test('search is case-insensitive over name, collection title, crafts, line', () => {
  expect(searchProducts('IKAT').length).toBeGreaterThan(3);
  expect(searchProducts('bukhara').some((p) => p.slug === 'green-silk-coat')).toBe(true);
  expect(searchProducts('  ')).toEqual([]);
  expect(() => searchProducts('(*[')).not.toThrow();
});
test('unknown slug', () => expect(getProduct('nope')).toBeUndefined());
test('no product slug collides with a shop category route', () =>
  expect(['women', 'men', 'accessories'].every((c) => !getProduct(c))).toBe(true));
