import { test, expect, type Page } from '@playwright/test';
import { listProducts, searchProducts } from '../../lib/catalog';

const banner = (page: Page) => page.getByRole('banner');

test('desktop categories visible and route correctly', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop bar only');
  await page.goto('/en/');
  const nav = banner(page).getByRole('navigation', { name: 'Main' });
  for (const [name, path] of [['Women', '/en/shop/women/'], ['Men', '/en/shop/men/'], ['Accessories', '/en/shop/accessories/'], ['Collections', '/en/collections/'],
    ['The House', '/en/house/'], ['Lali', '/en/lali/'], ['Visit', '/en/visit/']]) {
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', path);
  }
  await expect(banner(page).getByRole('button', { name: 'Menu' })).toBeHidden();
  await nav.getByRole('link', { name: 'Men', exact: true }).click();
  await expect(page).toHaveURL(/\/en\/shop\/men\/$/); // the category page itself lands in Task 6
});

test('mobile menu opens, lists Women/Men/Accessories with counts, Esc closes and focus returns to Menu', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'burger only below 768px');
  await page.goto('/en/');
  await expect(banner(page).getByRole('link', { name: 'Women', exact: true })).toBeHidden();
  const menu = banner(page).getByRole('button', { name: 'Menu' });
  await menu.click();
  const sheet = page.getByRole('dialog', { name: 'Menu' });
  await expect(sheet).toBeVisible();
  for (const [name, gender] of [['Women', 'women'], ['Men', 'men'], ['Accessories', 'unisex']] as const) {
    const n = listProducts({ gender }).length;
    await expect(sheet.getByRole('link', { name: `${name} ${n} pieces` })).toHaveAttribute('href', `/en/shop/${name.toLowerCase()}/`);
  }
  for (const name of ['Collections', 'The House', 'Lali', 'Visit']) await expect(sheet.getByRole('link', { name, exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(menu).toBeFocused();
});

test('search "ikat" shows ledger rows linking to pieces; empty query shows nothing; Enter on a row navigates', async ({ page }) => {
  await page.goto('/en/');
  await banner(page).getByRole('button', { name: 'Search' }).click();
  const sheet = page.getByRole('dialog', { name: 'Search' });
  const box = sheet.getByRole('searchbox');
  await expect(box).toBeFocused();
  await box.fill('ikat');
  const want = searchProducts('ikat').slice(0, 12);
  expect(want.length).toBeGreaterThan(0);
  const rows = sheet.getByRole('listitem');
  await expect(rows).toHaveCount(want.length);
  for (const [i, p] of want.entries()) {
    await expect(rows.nth(i).getByRole('link')).toHaveAttribute('href', `/en/shop/${p.slug}/`);
    await expect(rows.nth(i)).toContainText(p.name);
  }
  await box.fill('   ');
  await expect(rows).toHaveCount(0);
  await box.fill('ikat');
  await rows.first().getByRole('link').focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`/en/shop/${want[0].slug}/$`));
  await expect(sheet).toBeHidden();
});

test('language switcher links to the same page in each locale and keeps the path', async ({ page, isMobile }) => {
  await page.goto('/en/shop/women/');
  let langs;
  if (isMobile) {
    await banner(page).getByRole('button', { name: 'Menu' }).click();
    langs = page.getByRole('dialog', { name: 'Menu' }).getByRole('navigation', { name: 'Language' });
    await expect(langs.getByRole('link', { name: 'Русский' })).toHaveAttribute('href', '/ru/shop/women/');
    await expect(langs.getByRole('link', { name: 'O‘zbekcha' })).toHaveAttribute('href', '/uz/shop/women/');
    await expect(langs.getByRole('link', { name: 'English' })).toHaveAttribute('aria-current', 'true');
    await langs.getByRole('link', { name: 'Русский' }).click();
  } else {
    langs = banner(page).getByRole('navigation', { name: 'Language' });
    await expect(langs.getByRole('link', { name: 'Ru', exact: true })).toHaveAttribute('href', '/ru/shop/women/');
    await expect(langs.getByRole('link', { name: 'Uz', exact: true })).toHaveAttribute('href', '/uz/shop/women/');
    await expect(langs.getByRole('link', { name: 'En', exact: true })).toHaveAttribute('aria-current', 'true');
    await langs.getByRole('link', { name: 'Ru', exact: true }).click();
  }
  await expect(page).toHaveURL(/\/ru\/shop\/women\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
});

test('header is transparent with ivory type over a red stage, solid ivory on a light page', async ({ page }) => {
  await page.goto('/en/maison/');
  await expect(banner(page)).toHaveAttribute('data-tone', 'red');
  await expect(banner(page)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.goto('/en/shop/');
  await expect(banner(page)).toHaveAttribute('data-tone', 'light');
  await expect(banner(page)).toHaveCSS('background-color', 'rgb(240, 232, 220)');
});

test('header hides on scroll down past 140px, returns on scroll up; stays under reduced motion', async ({ page }) => {
  // a page whose height settles once loaded (the pre-rebuild home page shifts its own scroll while images arrive)
  await page.goto('/en/shop/', { waitUntil: 'networkidle' });
  await page.evaluate(() => scrollTo(0, 1500));
  await expect(banner(page)).not.toBeInViewport();
  await page.evaluate(() => scrollTo(0, 1200));
  await expect(banner(page)).toBeInViewport();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => scrollTo(0, 0));
  await page.evaluate(() => scrollTo(0, 1500));
  await page.waitForTimeout(300);
  await expect(banner(page)).toBeInViewport();
});

test('ru search finds a piece by its Russian name and shows it in Russian', async ({ page }) => {
  await page.goto('/ru/');
  await banner(page).getByRole('button', { name: 'Поиск' }).click();
  const sheet = page.getByRole('dialog', { name: 'Поиск' });
  await sheet.getByRole('searchbox').fill('тюля');
  await expect(sheet.getByRole('link', { name: /Платье из чёрного тюля/ })).toHaveAttribute('href', '/ru/shop/black-tulle-gown/');
});
