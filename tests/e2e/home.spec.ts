import { test, expect } from '@playwright/test';
import { COLLECTIONS } from '../../lib/data';
import { localizeCollection } from '../../lib/i18n';

// The homepage: the maison's front door.

test('opens on red with the house name, the newest show as a second line and a way into it', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^LALI, Couture house of Lali Fazilova, Tashkent$/);
  await expect(page.locator('.hm')).toHaveAttribute('data-tone', 'red');
  // the home has its own opening, not the show page's aperture
  await expect(page.locator('.op')).toHaveCount(0);
  await expect(page.locator('.hm-show')).toHaveText('The Gold of Bukhara');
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

test('each fact once: no quote or shows timeline on the home, one line to Lali; the shop entry has three doors', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('blockquote')).toHaveCount(0);
  await expect(page.locator('.h-dates, .hs-years')).toHaveCount(0);
  await expect(page.locator('.h-lali a')).toHaveAttribute('href', '/en/lali/');
  const shop = page.locator('.h-shop');
  for (const [name, path] of [['Women', 'women'], ['Men', 'men'], ['Accessories', 'accessories']]) {
    await expect(shop.getByRole('link', { name: new RegExp(`^${name}`) })).toHaveAttribute('href', `/en/shop/${path}/`);
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('no scroll scenes', async ({ page }) => {
    await page.goto('/en/');
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(300);
    await expect(page.locator('.is-live')).toHaveCount(0);
  });
});

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('title, chapters and shop links are all present', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('.hm-word')).toBeVisible();
    await expect(page.locator('.hc-item')).toHaveCount(COLLECTIONS.length);
    await expect(page.locator('.h-shop a')).toHaveCount(3);
  });
});
