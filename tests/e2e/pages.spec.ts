import { test, expect } from '@playwright/test';
import { ARCHIVE, COLLECTIONS, CRAFT, HOUSE, PRESS, SHOWS } from '../../lib/data';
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

test('house: designer link, ornament-to-garment chain, crafts, every show, partners, press in a new tab', async ({ page }) => {
  await page.goto('/en/house/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The House');
  await expect(page.getByRole('link', { name: 'Lali Fazilova' }).first()).toHaveAttribute('href', '/en/lali/');
  await expect(page.locator('.hs-step')).toHaveCount(3);
  await expect(page.locator('.hs-step-3').getByRole('link')).toHaveAttribute('href', '/en/collections/fw25-couture/');
  await expect(page.locator('.hs-crafts > li')).toHaveCount(CRAFT.length);
  await expect(page.locator('.hs-year-shows > li')).toHaveCount(SHOWS.length);
  await expect(page.locator('.hs-partners dd')).toHaveText(['SALTANAT Diamonds Gallery, Kazakhstan', 'OFS Officiel', 'ACDF Uzbekistan', 'Uzbekistan Airways']);
  const press = page.locator('.hs-press a');
  await expect(press).toHaveCount(PRESS.length);
  for (const a of await press.all()) {
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noopener/);
  }
});

const VISIT = {
  en: { h1: 'Visit the boutique', address: 'Nukus street 32', hours: 'Opening hours to be confirmed' },
  ru: { h1: 'Бутик LALI', address: 'Нукус', hours: 'Часы работы уточняются' },
  uz: { h1: 'Butikka tashrif', address: 'Nukus', hours: 'Ish vaqti aniqlanmoqda' },
};
for (const [lang, v] of Object.entries(VISIT)) {
  test(`visit (${lang}): localized address, map in a new tab, hours pending, email, Instagram, Telegram`, async ({ page }) => {
    await page.goto(`/${lang}/visit/`);
    await expect(page.locator('html')).toHaveAttribute('lang', /^(en|ru|uz)/);
    const main = page.locator('main');
    await expect(main.getByRole('heading', { level: 1 })).toHaveText(v.h1);
    await expect(main.locator('address')).toContainText(v.address);
    const map = main.locator('a.vs-map');
    await expect(map).toHaveAttribute('href', HOUSE.map);
    await expect(map).toHaveAttribute('target', '_blank');
    await expect(map).toHaveAttribute('rel', /noopener/);
    await expect(main.locator('[data-pending]')).toHaveText(v.hours);
    await expect(main.getByRole('link', { name: HOUSE.email })).toHaveAttribute('href', `mailto:${HOUSE.email}`);
    await expect(main.getByRole('link', { name: /@lalifashion/ })).toHaveAttribute('href', HOUSE.instagram);
    await expect(main.locator(`a[href="${HOUSE.telegram}"]`)).toHaveAttribute('rel', /noopener/);
    await expect(main.locator('.vs-photo img')).toHaveJSProperty('complete', true);
  });
}

for (const lang of ['ru', 'uz']) {
  test(`house and archive (${lang}): localized title and alternates`, async ({ page }) => {
    for (const path of ['/house/', '/archive/']) {
      await page.goto(`/${lang}${path}`);
      await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(/^(The House|Archive)$/);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', new RegExp(`/en${path}$`));
    }
  });
}

test('404: plain page with the ways back in and the other languages', async ({ page }) => {
  const res = await page.goto('/en/no-such-page/');
  expect(res!.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page is not in the house.');
  await expect(page.getByRole('link', { name: 'Lali Fazilova' })).toHaveAttribute('href', '/en/lali/');
  await expect(page.getByRole('link', { name: 'Русский' })).toHaveAttribute('href', '/ru/');
});

test('archive grid lightbox: Esc closes and focus returns to the opener; page scroll locked while open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/archive/');
  const opener = page.getByRole('button', { name: 'Enlarge photograph 5', exact: true });
  await opener.click();
  const box = page.getByRole('dialog', { name: 'LALI photograph from the archive' });
  await expect(box).toBeVisible();
  await expect(box).toContainText(`5 of ${ARCHIVE.length}`);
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
