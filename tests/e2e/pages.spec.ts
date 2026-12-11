import { test, expect } from '@playwright/test';
import { ARCHIVE, COLLECTIONS, HOUSE } from '../../lib/data';
import { listProducts } from '../../lib/catalog';

test('collections index: one row per collection with season, place and piece count', async ({ page }) => {
  await page.goto('/en/collections/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Collections');
  const rows = page.locator('.cx-row');
  await expect(rows).toHaveCount(COLLECTIONS.length);
  for (const [i, c] of COLLECTIONS.entries()) {
    const n = listProducts({ collection: c.slug }).length;
    await expect(rows.nth(i).getByRole('link')).toHaveAttribute('href', `/en/collections/${c.slug}/`);
    await expect(rows.nth(i)).toContainText(c.title);
    await expect(rows.nth(i)).toContainText(c.place);
    await expect(rows.nth(i)).toContainText(n === 1 ? '1 piece' : `${n} pieces`);
  }
});

test('collections index: hovering a row shows its image (desktop)', async ({ page, isMobile }) => {
  test.skip(isMobile, 'hover image is desktop only; mobile rows carry thumbnails');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/collections/');
  const pic = (i: number) => page.locator('.cx-row').nth(i).locator('img');
  await expect(pic(0)).toHaveCSS('opacity', '1');
  await page.locator('.cx-row').nth(2).hover();
  await expect(pic(2)).toHaveCSS('opacity', '1');
  await expect(pic(0)).toHaveCSS('opacity', '0');
});

for (const [i, c] of COLLECTIONS.entries()) {
  test(`collection ${c.slug}: its pieces exactly, all photographs, next wraps`, async ({ page }) => {
    await page.goto(`/en/collections/${c.slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(c.title);
    const names = listProducts({ collection: c.slug }).map((p) => p.name);
    await expect(page.locator('.col-pieces .tile-name')).toHaveText(names);
    await expect(page.locator('.col-photos img')).toHaveCount(c.images.filter((s) => s !== c.cover).length);
    const next = COLLECTIONS[(i + 1) % COLLECTIONS.length];
    await expect(page.getByRole('link', { name: /Next collection/ })).toHaveAttribute('href', `/en/collections/${next.slug}/`);
  });
}

test('archive with reduced motion: scrollable grid of every photograph, no drag wall', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/archive/');
  await expect(page.locator('.ar-grid img')).toHaveCount(ARCHIVE.length);
  expect(ARCHIVE.length).toBe(121);
  await expect(page.locator('.ar-stage')).toHaveCount(0);
  await expect(page.locator('html')).not.toHaveClass(/lock/);
  await expect(page.locator('.ar-grid img').nth(60)).toHaveAttribute('loading', 'lazy');
  await page.mouse.wheel(0, 2000);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
});

test('archive drag wall (desktop, fine pointer) sits below the header', async ({ page, isMobile }) => {
  test.skip(isMobile, 'coarse pointer gets the grid');
  await page.goto('/en/archive/');
  const stage = page.locator('.ar-stage');
  await expect(stage).toBeVisible();
  const header = await page.locator('.hdr').boundingBox();
  const box = await stage.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(header!.y + header!.height - 1);
});

test('archive on a touch phone is the grid', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/en/archive/');
  await expect(page.locator('.ar-grid img')).toHaveCount(ARCHIVE.length);
  await expect(page.locator('.ar-stage')).toHaveCount(0);
});

test('footer: address, contacts, category links, shipping pending, never "worldwide"', async ({ page }) => {
  await page.goto('/en/house/');
  const f = page.locator('footer');
  await expect(f).toContainText(HOUSE.address);
  await expect(f.getByRole('link', { name: HOUSE.email })).toHaveAttribute('href', `mailto:${HOUSE.email}`);
  await expect(f.getByRole('link', { name: '@lalifashion' })).toHaveAttribute('href', HOUSE.instagram);
  for (const [name, path] of [['All pieces', '/shop/'], ['Women', '/shop/women/'], ['Men', '/shop/men/'], ['Accessories', '/shop/accessories/'], ['Collections', '/collections/'], ['The House', '/house/'], ['Visit', '/visit/']]) {
    await expect(f.getByRole('link', { name, exact: true })).toHaveAttribute('href', `/en${path}`);
  }
  await expect(f).toContainText('Shipping and returns: details to follow from the atelier');
  await expect(page.locator('body')).not.toContainText(/worldwide/i);
});

test('house: crafts, shows, press open in a new tab', async ({ page }) => {
  await page.goto('/en/house/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.house-shows li')).toHaveCount(6);
  const press = page.locator('.house-press a');
  await expect(press).toHaveCount(4);
  await expect(press.first()).toHaveAttribute('rel', /noopener/);
});

test('visit: address, map in new tab, hours pending, email, Instagram', async ({ page }) => {
  await page.goto('/en/visit/');
  const main = page.locator('main');
  await expect(main).toContainText('Nukus street 32');
  const map = main.getByRole('link', { name: /map/i });
  await expect(map).toHaveAttribute('target', '_blank');
  await expect(map).toHaveAttribute('rel', /noopener/);
  await expect(main.locator('[data-pending]')).toHaveText('Opening hours to follow');
  await expect(main.getByRole('link', { name: HOUSE.email })).toBeVisible();
  await expect(main.getByRole('link', { name: '@lalifashion' })).toBeVisible();
});

test('archive grid lightbox: Esc closes and focus returns to the opener; page scroll locked while open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/archive/');
  const opener = page.getByRole('button', { name: 'Enlarge photograph 5', exact: true });
  await opener.click();
  const box = page.getByRole('dialog', { name: 'LALI photograph from the archive' });
  await expect(box).toBeVisible();
  await expect(box.getByRole('button', { name: 'Close' })).toBeFocused();
  await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');
  // the page behind a modal dialog is inert: Tab never lands on a page control (it may leave for the browser chrome, i.e. body)
  for (let k = 0; k < 3; k++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => { const a = document.activeElement; return !a || a === document.body || !!a.closest('dialog'); })).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(box).toBeHidden();
  await expect(opener).toBeFocused();
});
