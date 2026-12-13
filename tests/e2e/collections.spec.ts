import { test, expect } from '@playwright/test';
import { COLLECTIONS } from '../../lib/data';
import { getProduct } from '../../lib/catalog';
import { localizeCollection, LOCALES } from '../../lib/i18n';

// Show pages (/collections/<slug>/) and the collections index. pages.spec.ts covers pieces and the photograph sheet.

for (const lang of LOCALES) {
  test(`${lang}: every show page has its localized title as the only h1, and next wraps`, async ({ page }) => {
    for (const [i, base] of COLLECTIONS.entries()) {
      await page.goto(`/${lang}/collections/${base.slug}/`);
      const c = localizeCollection(base, lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(c.title);
      await expect(page).toHaveTitle(new RegExp(c.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
      const next = COLLECTIONS[(i + 1) % COLLECTIONS.length];
      const link = page.locator('a.col-next');
      await expect(link).toHaveAttribute('href', `/${lang}/collections/${next.slug}/`);
      await expect(link).toContainText(localizeCollection(next, lang).title);
    }
  });
}

test('stage looks with a name link to a real product page', async ({ page }) => {
  for (const c of COLLECTIONS) {
    await page.goto(`/en/collections/${c.slug}/`);
    await expect(page.locator('.stg-look')).not.toHaveCount(0);
    const hrefs = await page.locator('.stg-cap a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    for (const h of hrefs) expect(getProduct(h.match(/^\/en\/shop\/([^/]+)\/$/)![1]), h).toBeDefined();
    // the counter the brief rules out
    await expect(page.locator('.stg')).not.toContainText(/\d+\s*\/\s*\d+/);
  }
});

test('the Gold of Bukhara carries the source chapter, Lali’s quote and the credits; other shows do not', async ({ page }) => {
  await page.goto('/en/collections/fw25-couture/');
  await expect(page.locator('#source .src-lines path')).not.toHaveCount(0);
  await expect(page.locator('.qt figcaption')).toHaveText('Lali Fazilova, designer');
  await expect(page.locator('.credits')).toContainText('SALTANAT Diamonds Gallery');
  await expect(page.locator('.credits')).toContainText('OFS Officiel');
  await page.goto('/ru/collections/fw25-couture/');
  await expect(page.locator('.qt figcaption')).toHaveText('Лали Фазылова, дизайнер');
  await page.goto('/en/collections/menswear/');
  await expect(page.locator('.qt, #source, .credits')).toHaveCount(0);
});

test('desktop with motion: the opening and the stage are scroll-driven', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the stage is a sequence below 900px');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/collections/fw25-couture/');
  await expect(page.locator('.op.is-live')).toHaveCount(1);
  await expect(page.locator('.stg.is-stage')).toHaveCount(1);
  await expect(page.locator('.src.is-live')).toHaveCount(1);
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('final states: no scroll scenes, line-work drawn, photographs and captions visible', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/collections/fw25-couture/');
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(300);
    await expect(page.locator('.is-live, .is-stage')).toHaveCount(0);
    const offsets = await page.locator('.src-lines path').evaluateAll((ps) => ps.map((p) => getComputedStyle(p).strokeDashoffset));
    expect(new Set(offsets)).toEqual(new Set(['0px']));
    await expect(page.locator('.src-garment')).toHaveCSS('clip-path', 'none');
    for (const cap of await page.locator('.stg-cap').all()) {
      await cap.scrollIntoViewIfNeeded();
      await expect(cap).toBeVisible();
    }
  });
});

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a sparse show reads complete: title, story, looks, pieces, next', async ({ page }) => {
    await page.goto('/en/collections/menswear/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.story-lede')).toBeVisible();
    await expect(page.locator('.stg-look img').first()).toBeAttached();
    await expect(page.locator('a.col-next')).toBeAttached();
  });
});

test('index: localized titles in data order, each linking to its show', async ({ page }) => {
  await page.goto('/uz/collections/');
  const rows = page.locator('.cx-row');
  for (const [i, c] of COLLECTIONS.entries()) {
    await expect(rows.nth(i).locator('.chap-title')).toHaveText(localizeCollection(c, 'uz').title);
    await expect(rows.nth(i).getByRole('link')).toHaveAttribute('href', `/uz/collections/${c.slug}/`);
  }
});
