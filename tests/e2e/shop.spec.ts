import { test, expect, type Page } from '@playwright/test';
import { listProducts } from '../../lib/catalog';

const tiles = (page: Page) => page.locator('.tile');
const columns = (page: Page) =>
  page.locator('.tiles').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);

test('all pieces on /en/shop/, each priced "Price on request"', async ({ page }) => {
  await page.goto('/en/shop/');
  await expect(tiles(page)).toHaveCount(41);
  expect(listProducts()).toHaveLength(41);
  await expect(tiles(page).filter({ hasText: 'Price on request' })).toHaveCount(41);
});

test('/en/shop/men/ shows only Menswear', async ({ page }) => {
  await page.goto('/en/shop/men/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Men');
  const n = listProducts({ gender: 'men' }).length;
  await expect(tiles(page)).toHaveCount(n);
  await expect(tiles(page).filter({ hasText: 'Menswear' })).toHaveCount(n);
});

test('women and accessories categories render their pieces', async ({ page }) => {
  await page.goto('/en/shop/women/');
  await expect(tiles(page)).toHaveCount(listProducts({ gender: 'women' }).length);
  await page.goto('/en/shop/accessories/');
  await expect(tiles(page)).toHaveCount(listProducts({ gender: 'unisex' }).length);
});

test('craft filter Ikat narrows the grid, writes ?craft=Ikat, survives reload, toggles off', async ({ page }) => {
  await page.goto('/en/shop/');
  const ikat = page.getByRole('button', { name: 'Ikat', exact: true });
  await expect(ikat).toHaveAttribute('aria-pressed', 'false');
  await ikat.click();
  const n = listProducts({ craft: 'Ikat' }).length;
  expect(n).toBeGreaterThan(0);
  await expect(tiles(page)).toHaveCount(n);
  await expect(page).toHaveURL(/\/en\/shop\/\?craft=Ikat$/);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Ikat', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(tiles(page)).toHaveCount(n);
  await page.getByRole('button', { name: 'Ikat', exact: true }).click();
  await expect(tiles(page)).toHaveCount(41);
  await expect(page).toHaveURL(/\/en\/shop\/$/);
});

test('line filter combines with category', async ({ page }) => {
  await page.goto('/en/shop/women/?line=Couture');
  await expect(tiles(page)).toHaveCount(listProducts({ gender: 'women', line: 'Couture' }).length);
});

test('unknown or inapplicable filter values are ignored', async ({ page }) => {
  await page.goto('/en/shop/?craft=Nope');
  await expect(tiles(page)).toHaveCount(41);
  await expect(page.getByRole('button', { name: 'Clear filters' })).toHaveCount(0);
  await page.goto('/en/shop/men/?line=Couture'); // men has one line, so no line group
  await expect(tiles(page)).toHaveCount(listProducts({ gender: 'men' }).length);
});

test('a zero-result combination shows the empty state; Clear filters restores every piece', async ({ page }) => {
  const lines = [...new Set(listProducts().map((p) => p.line))];
  const crafts = [...new Set(listProducts().flatMap((p) => p.crafts.map((c) => c.craft)))];
  const combo = lines.flatMap((line) => crafts.map((craft) => ({ line, craft }))).find((f) => listProducts(f).length === 0);
  expect(combo).toBeDefined();
  await page.goto(`/en/shop/?line=${encodeURIComponent(combo!.line)}&craft=${combo!.craft}`);
  await expect(page.getByText('No piece matches these filters.')).toBeVisible();
  await expect(tiles(page)).toHaveCount(0);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(tiles(page)).toHaveCount(41);
  await expect(page).toHaveURL(/\/en\/shop\/$/);
  await expect(page.getByRole('button', { name: 'Clear filters' })).toHaveCount(0);
});

test('2 columns at 390px, 4 at 1440px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/shop/');
  await expect.poll(() => columns(page)).toBe(2); // polls: the fallback grid is swapped on hydration
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect.poll(() => columns(page)).toBe(4);
});

test('compact add from a tile puts the piece in the bag', async ({ page }) => {
  await page.goto('/en/shop/');
  const first = listProducts()[0];
  await page.getByRole('button', { name: `Add: ${first.name}` }).click();
  await expect(page.getByRole('button', { name: `In bag (1): ${first.name}` })).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the full grid is in the HTML', async ({ page }) => {
    await page.goto('/en/shop/');
    await expect(tiles(page)).toHaveCount(41);
  });
});

test('ru and uz shops show translated piece names and every piece', async ({ page }) => {
  await page.goto('/ru/shop/');
  await expect(tiles(page)).toHaveCount(41);
  await expect(page.getByRole('link', { name: 'Платье из чёрного тюля', exact: true })).toBeVisible();
  await page.goto('/uz/shop/');
  await expect(tiles(page)).toHaveCount(41);
  await expect(page.getByRole('link', { name: 'Qora tyul libos', exact: true })).toBeVisible();
});

test('the wall is grouped by show, each group titled and linked to its show page', async ({ page }) => {
  await page.goto('/en/shop/');
  const groups = page.locator('.wall-group');
  expect(await groups.count()).toBeGreaterThan(1);
  await expect(groups.first().getByRole('heading', { level: 2 }).getByRole('link')).toHaveAttribute('href', /^\/en\/collections\/[^/]+\/$/);
});
