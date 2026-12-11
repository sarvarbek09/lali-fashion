import { expect, test } from 'vitest';
import { orderMessage, mailtoHref } from '@/lib/order-request';
import { listProducts } from '@/lib/catalog';

test('message lists piece, size or "to confirm", qty, link', () => {
  const m = orderMessage([{ slug: 'pink-silk-coat', size: null, qty: 2 }], 'https://lali.uz');
  expect(m).toContain('Pink silk coat');
  expect(m).toContain('size to confirm');
  expect(m).toContain('× 2');
  expect(m).toContain('https://lali.uz/en/shop/pink-silk-coat/');
});
test('mailto goes to the house and stays under 1800 chars for a full bag', () => {
  const all = listProducts().map((p) => ({ slug: p.slug, size: null, qty: 1 }));
  const h = mailtoHref(all, 'https://lali.uz');
  expect(h.startsWith('mailto:lali.moda@gmail.com?')).toBe(true);
  expect(h.length).toBeLessThanOrEqual(1800);
});
