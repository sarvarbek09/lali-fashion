import { test, expect } from '@playwright/test';

test('root forwards to /en/', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en\/$/);
});

for (const [lang, attr] of [['en', 'en'], ['ru', 'ru'], ['uz', 'uz-Latn']]) {
  test(`every ${lang} route renders with html lang=${attr}, hreflang alternates and no page errors`, async ({ page }) => {
    for (const p of ['/', '/shop/', '/shop/green-silk-coat/', '/collections/', '/collections/melancholia/', '/house/', '/visit/', '/archive/', '/bag/']) {
      const url = `/${lang}${p}`;
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      const res = await page.goto(url);
      expect(res?.status(), url).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', attr);
      await expect(page.locator('link[rel="alternate"][hreflang="uz-Latn"]')).toHaveAttribute('href', new RegExp(`/uz${p}$`));
      expect(errors, url).toEqual([]);
    }
  });
}

test('unknown path shows LALI 404', async ({ page }) => {
  await page.goto('/en/nope/');
  await expect(page.getByText('Page not found')).toBeVisible();
});

test('no canvas, no preloader', async ({ page }) => {
  await page.goto('/en/');
  await expect(page.locator('canvas, .preloader')).toHaveCount(0);
});
