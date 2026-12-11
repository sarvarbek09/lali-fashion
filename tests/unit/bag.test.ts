import { expect, test } from 'vitest';
import { addLine, setQty, parseBag } from '@/lib/bag';

test('add merges same slug+size, caps at 9', () => {
  let b = addLine([], 'green-silk-coat', null); b = addLine(b, 'green-silk-coat', null);
  expect(b).toEqual([{ slug: 'green-silk-coat', size: null, qty: 2 }]);
  expect(setQty(b, 'green-silk-coat', null, 50)[0].qty).toBe(9);
  expect(addLine(b, 'green-silk-coat', 'M')).toHaveLength(2);
});
test('qty below 1 removes', () => expect(setQty([{ slug: 'a', size: null, qty: 2 }], 'a', null, 0)).toEqual([]));
test('parseBag: corrupt json, unknown slugs, bad qty', () => {
  expect(parseBag('{oops', null)).toEqual([]);
  expect(parseBag(JSON.stringify([{ slug: 'gone', size: null, qty: 1 }, { slug: 'green-silk-coat', size: null, qty: -3 }]), null))
    .toEqual([{ slug: 'green-silk-coat', size: null, qty: 1 }]);
});
test('parseBag migrates legacy enquiry list when no bag', () => {
  expect(parseBag(null, JSON.stringify(['pink-silk-coat', 'gone']))).toEqual([{ slug: 'pink-silk-coat', size: null, qty: 1 }]);
});
