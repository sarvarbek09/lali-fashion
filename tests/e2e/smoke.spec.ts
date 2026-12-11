import { test, expect } from '@playwright/test';

test('root forwards to /en/', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
});

test('every route renders with html lang=en and no console errors', async ({ page }) => {
  for (const p of ['/en/', '/en/shop/', '/en/collections/', '/en/house/', '/en/visit/', '/en/archive/', '/en/bag/']) {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(p);
    expect(res?.status(), p).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(errors).toEqual([]);
  }
});

test('unknown path shows LALI 404', async ({ page }) => {
  await page.goto('/en/nope/');
  await expect(page.getByText('Page not found')).toBeVisible();
});

test('no canvas, no preloader', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('canvas, .preloader')).toHaveCount(0);
});
