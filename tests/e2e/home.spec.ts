import { test, expect } from '@playwright/test';
import { COLLECTIONS, SHOWS } from '../../lib/data';
import { localizeCollection } from '../../lib/i18n';

// The homepage: the maison's front door.

test('opens on red with the Gold of Bukhara and a way into the show', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('.op')).toHaveAttribute('data-tone', 'red');
  await expect(page.locator('.op-title')).toHaveText('The Gold of Bukhara');
  await expect(page.getByRole('link', { name: /Enter the show/ })).toHaveAttribute('href', '/en/collections/fw25-couture/');
});

test('every show is a chapter linking to its show page, in data order', async ({ page }) => {
  await page.goto('/ru/');
  const items = page.locator('.hc-item');
  await expect(items).toHaveCount(COLLECTIONS.length);
  for (const [i, c] of COLLECTIONS.entries()) {
    await expect(items.nth(i).locator('.hc-title')).toHaveText(localizeCollection(c, 'ru').title);
    await expect(items.nth(i).getByRole('link')).toHaveAttribute('href', `/ru/collections/${c.slug}/`);
  }
});

test('Lali’s quote is attributed; the stage lists the dated shows; the shop entry has three doors', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('.qt figcaption')).toHaveText('Lali Fazilova, designer');
  await expect(page.locator('.h-dates li')).toHaveCount(SHOWS.length);
  await expect(page.locator('.h-dates .is-paris')).toHaveCount(2);
  const shop = page.locator('.h-shop');
  for (const [name, path] of [['Women', 'women'], ['Men', 'men'], ['Accessories', 'accessories']]) {
    await expect(shop.getByRole('link', { name: new RegExp(`^${name}`) })).toHaveAttribute('href', `/en/shop/${path}/`);
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('no scroll scenes; the source line-work is drawn', async ({ page }) => {
    await page.goto('/en/');
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(300);
    await expect(page.locator('.is-live, .is-stage')).toHaveCount(0);
    await expect(page.locator('.src-lines path').first()).toHaveCSS('stroke-dashoffset', '0px');
  });
});

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('title, chapters and shop links are all present', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('.op-title')).toBeVisible();
    await expect(page.locator('.hc-item')).toHaveCount(COLLECTIONS.length);
    await expect(page.locator('.h-shop a')).toHaveCount(3);
  });
});
