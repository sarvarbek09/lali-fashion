import { test, expect } from '@playwright/test';
import { NAME, PARIS, QUOTES } from '../../lib/lali';

for (const lang of ['en', 'ru', 'uz'] as const) {
  test(`lali (${lang}): name, both sourced quotes, the Paris chronology, links to collections`, async ({ page }) => {
    await page.goto(`/${lang}/lali/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(NAME[lang]);
    const quotes = page.locator('blockquote');
    await expect(quotes).toHaveCount(2);
    for (const [i, q] of QUOTES.entries()) await expect(quotes.nth(i)).toContainText(q.text[lang][0]);
    // the founder's 2024 words are Russian in the original: every other language says it is a translation
    const cap = page.locator('.ll-quote figcaption').first();
    if (lang === 'ru') await expect(cap).not.toContainText(/перевод/i);
    else await expect(cap).toContainText(lang === 'en' ? 'Translated from Russian.' : 'Rus tilidan tarjima.');
    await expect(page.locator('.ll-show')).toHaveCount(PARIS.length);
    for (const p of PARIS) await expect(page.locator('.ll-chron')).toContainText(p.title[lang]);
    await expect(page.locator('.ll-chron').getByRole('link', { name: /./ }).first()).toHaveAttribute('href', `/${lang}/collections/fw25-couture/`);
    for (const a of await page.locator('a[target="_blank"]').all()) await expect(a).toHaveAttribute('rel', /noopener/);
    await expect(page.locator('link[rel="alternate"][hreflang="ru"]')).toHaveAttribute('href', /\/ru\/lali\/$/);
  });
}
