import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { listProducts, listCollections } from '../../lib/catalog';

const routes = [
  '/en/', '/en/shop/', '/en/shop/women/', '/en/shop/men/', '/en/shop/accessories/',
  ...listProducts().map((p) => `/en/shop/${p.slug}/`),
  '/en/collections/', ...listCollections().map((c) => `/en/collections/${c.slug}/`),
  '/en/house/', '/en/visit/', '/en/archive/', '/en/bag/', '/en/404/',
];

const axe = async (page: Page) => (await new AxeBuilder({ page }).analyze()).violations;

// one test per project: 60 routes in one page, failures name the route
test('every static route has no axe violations', async ({ page }) => {
  test.setTimeout(240_000);
  const found: Record<string, string[]> = {};
  for (const r of routes) {
    await page.goto(r);
    const v = await axe(page);
    if (v.length) found[r] = v.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].target.join(' ')}`);
  }
  expect(found).toEqual({});
});

test('axe is clean with each dialog open', async ({ page, isMobile }) => {
  const bagButton = page.getByRole('banner').getByRole('button', { name: /^Bag \(\d+\)$/ });
  const opened = async (name: string | RegExp) => { const d = page.getByRole('dialog', { name }); await expect(d).toBeVisible(); return d; };

  await page.goto('/en/');
  await bagButton.click();
  await opened(/Bag/);
  expect(await axe(page)).toEqual([]);
  await page.keyboard.press('Escape');

  await page.getByRole('banner').getByRole('button', { name: 'Search' }).click();
  await opened('Search');
  expect(await axe(page)).toEqual([]);
  await page.keyboard.press('Escape');

  if (isMobile) {
    await page.getByRole('banner').getByRole('button', { name: 'Menu' }).click();
    await opened('Menu');
    expect(await axe(page)).toEqual([]);
    await page.keyboard.press('Escape');
  }

  await page.goto('/en/archive/');
  await page.getByRole('button', { name: /^Enlarge/ }).first().click();
  await opened(/Photo/i);
  expect(await axe(page)).toEqual([]);
});
