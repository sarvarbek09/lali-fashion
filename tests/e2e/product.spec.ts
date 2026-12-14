import { test, expect } from '@playwright/test';

const PIECE = { slug: 'green-silk-coat', name: 'Green silk coat, Bukhara gold' };
const bagButton = (page: import('@playwright/test').Page) => page.getByRole('banner').getByRole('button', { name: /^Bag \(\d+\)$/ });

test('product page: one h1, no provisional craft or empty rows, no old facts, adds to bag', async ({ page }) => {
  await page.goto(`/en/shop/${PIECE.slug}/`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(PIECE.name);
  // provisional craft: kept as a data flag, never shown to visitors
  await expect(page.getByText(/to be confirmed/)).toHaveCount(0);
  await expect(page.locator('#made-h')).toHaveCount(0);
  await expect(page.locator('.pdp-info strong', { hasText: 'Zardozi' })).toHaveCount(0);
  await expect(page.getByText('Size confirmed with the atelier after your request')).toBeVisible();
  await expect(page.locator('.pdp-info').getByRole('link', { name: 'The Gold of Bukhara' })).toHaveAttribute('href', '/en/collections/fw25-couture/');
  await expect(page.locator('.pdp-info [data-pending]')).toHaveCount(0);
  await expect(page.locator('.pv-ask')).toHaveText('Shipping, returns and opening hours: ask the atelier');
  await expect(page.getByText('Worldwide')).toHaveCount(0);
  await expect(page.getByText('Made in Central Asia')).toHaveCount(0);
  await expect(page.locator('[data-slot="loupe"]')).toBeAttached();
  await expect(page.getByRole('heading', { name: 'From the same story' })).toBeVisible();
  await expect(page.locator('.related .tile')).toHaveCount(4);
  await expect(page.locator(`.related a[href="/en/shop/${PIECE.slug}/"]`)).toHaveCount(0);

  await expect(bagButton(page)).toHaveText('Bag (0)');
  await page.getByRole('button', { name: 'Add to bag' }).click();
  await expect(page.getByRole('dialog', { name: /Bag/ }).getByText(PIECE.name)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(bagButton(page)).toHaveText('Bag (1)');
});

test('mobile: gallery counter; sticky Add bar whenever the main Add is off screen', async ({ page }) => {
  // 700px tall: the main Add starts below the fold
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto(`/en/shop/${PIECE.slug}/`);
  await expect(page.getByText('1 / 3')).toBeVisible();
  const bar = page.locator('.pdp-bar');
  const barAdd = bar.getByRole('button', { name: `Add to bag: ${PIECE.name}` });
  await expect(bar).toBeVisible();
  await expect(barAdd).toBeVisible();
  await page.locator('.pdp-add').scrollIntoViewIfNeeded();
  await expect(bar).toBeHidden();
  await expect(page.getByRole('button', { name: 'Add to bag', exact: true })).toHaveCount(1);
  await page.locator('.pdp-add').evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().bottom + window.scrollY + 200));
  await expect(bar).toBeVisible();
  await barAdd.click();
  await expect(page.getByRole('dialog', { name: /Bag/ }).getByText(PIECE.name)).toBeVisible();
});

test('desktop: no sticky bar, info leaf beside the images', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`/en/shop/${PIECE.slug}/`);
  await expect(page.locator('.pdp-bar')).toBeHidden();
  await page.locator('.related').scrollIntoViewIfNeeded();
  await expect(page.locator('.pdp-bar')).toBeHidden();
  const g = await page.locator('.pdp-gallery').boundingBox();
  const i = await page.locator('.pdp-info').boundingBox();
  expect(i!.x).toBeGreaterThan(g!.x + g!.width - 1);
});

test('without JS the product page still offers a way to ask', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(`/en/shop/${PIECE.slug}/`);
  const ask = page.getByRole('link', { name: 'Ask the atelier about this piece by email' });
  await expect(ask).toBeVisible();
  await expect(ask).toHaveAttribute('href', /^mailto:.+\?subject=Green%20silk%20coat/);
  await ctx.close();
});

test('detail view: a photograph opens a modal, arrows step, Esc closes and focus returns', async ({ page }) => {
  await page.goto(`/en/shop/${PIECE.slug}/`);
  const opener = page.getByRole('button', { name: /^Enlarge/ }).first();
  await opener.click();
  const zoom = page.getByRole('dialog', { name: `${PIECE.name}: photographs in detail` });
  await expect(zoom).toBeVisible();
  await expect(zoom.getByText('1 / 3')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(zoom.getByText('2 / 3')).toBeVisible();
  await zoom.getByRole('button', { name: 'Actual size' }).click();
  await expect(zoom.getByRole('button', { name: 'Actual size' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(zoom).toBeHidden();
  await expect(opener).toBeFocused();
});

for (const [lang, name, related] of [
  ['ru', 'Пальто из зелёного шёлка, бухарское золото', 'Из той же истории'],
  ['uz', 'Yashil shoyi palto, Buxoro oltini', null],
] as const) {
  test(`${lang}: product name and bag line are translated`, async ({ page }) => {
    await page.goto(`/${lang}/shop/${PIECE.slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    await expect(page).toHaveTitle(new RegExp(name));
    if (related) await expect(page.locator('#rel-h')).toHaveText(related);
    await page.locator('.pdp-add .add').click();
    await expect(page.getByRole('dialog').getByRole('link', { name })).toBeVisible();
  });
}
