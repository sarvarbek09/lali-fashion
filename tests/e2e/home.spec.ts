import { test, expect, type Page } from '@playwright/test';
import { COLLECTIONS } from '../../lib/data';
import { listProducts } from '../../lib/catalog';

const spreads = (page: Page, kind: 'collection' | 'craft') => page.locator(`.spread[data-kind="${kind}"]`);
const addButtons = (scope: ReturnType<Page['locator']>) => scope.getByRole('button', { name: /^Add/ });

test('first viewport at 1440x900 shows story beside an Add button', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop diptych');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/');
  const first = spreads(page, 'collection').first();
  await expect(first.getByRole('heading', { name: COLLECTIONS[0].title })).toBeInViewport();
  await expect(addButtons(first.locator('.leaf-r')).first()).toBeInViewport();
});

test('6 collection spreads in data order, 4 craft spreads; Beshik has no Add buttons', async ({ page }) => {
  await page.goto('/en/');
  await expect(spreads(page, 'collection')).toHaveCount(6);
  await expect(spreads(page, 'craft')).toHaveCount(4);
  for (const [i, c] of COLLECTIONS.entries()) {
    const s = spreads(page, 'collection').nth(i);
    await expect(s.getByRole('heading', { level: 2 })).toHaveText(c.title);
    await expect(s.getByRole('link', { name: 'Read the story' })).toHaveAttribute('href', `/en/collections/${c.slug}/`);
    await expect(s.locator('.leaf-r > .rows > .row')).toHaveCount(listProducts({ collection: c.slug }).length);
  }
  const beshik = spreads(page, 'craft').filter({ hasText: 'Beshik' });
  await expect(beshik).toHaveCount(1);
  await expect(beshik.getByText('Bukhara Biennale pop-up')).toBeAttached();
  await expect(addButtons(beshik)).toHaveCount(0);
});

test('visit block: address, hours pending, map opens in a new tab', async ({ page }) => {
  await page.goto('/en/');
  const visit = page.locator('.visit');
  await expect(visit).toContainText('Nukus street 32');
  await expect(visit.locator('[data-pending]')).toHaveText('Opening hours to follow');
  const map = visit.getByRole('link', { name: /map/i });
  await expect(map).toHaveAttribute('target', '_blank');
  await expect(map).toHaveAttribute('rel', /noopener/);
});

test('page turn: scrolling to the next story turns the left leaf (desktop, motion allowed)', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop only');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/');
  const leaves = page.locator('.leaf-l');
  await expect(page.locator('.diptych.turn')).toHaveCount(1);
  await expect(leaves.nth(1)).toHaveCSS('opacity', '0');
  await page.locator('.leaf-r').nth(1).evaluate((el) => scrollTo(0, el.getBoundingClientRect().top + scrollY - 100));
  await expect(leaves.nth(1)).toHaveCSS('opacity', '1');
  await expect(leaves.nth(0)).toHaveCSS('opacity', '0');
  // inactive leaves stay reachable: focus on a story link scrolls its shop leaf to the turn line, so both sides agree
  await leaves.nth(3).getByRole('link').focus();
  await expect(leaves.nth(3)).toHaveCSS('opacity', '1');
  await expect(leaves.nth(1)).toHaveCSS('opacity', '0');
  await expect(page.locator('.leaf-r').nth(3)).toBeInViewport();
  // and back: focus in an earlier shop leaf turns back to its story
  await page.locator('.leaf-r').nth(1).getByRole('link').last().focus();
  await expect(leaves.nth(1)).toHaveCSS('opacity', '1');
  await expect(leaves.nth(3)).toHaveCSS('opacity', '0');
});

test('page turn reverts fully when the window drops below 1024px', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop only');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en/');
  await expect(page.locator('.diptych.turn')).toHaveCount(1);
  await page.locator('.leaf-r').nth(3).evaluate((el) => scrollTo(0, el.getBoundingClientRect().top + scrollY - 100));
  await expect(page.locator('.leaf-l').nth(3)).toHaveCSS('opacity', '1');
  await page.waitForTimeout(100); // mid-turn
  await page.setViewportSize({ width: 900, height: 900 });
  await expect(page.locator('.diptych.turn')).toHaveCount(0);
  const styles = await page.locator('.leaf-l').evaluateAll((ls) => ls.map((l) => [getComputedStyle(l).opacity, getComputedStyle(l).pointerEvents, getComputedStyle(l).transform]));
  for (const [opacity, pe, tf] of styles) {
    expect(opacity).toBe('1');
    expect(pe).not.toBe('none');
    expect(tf).toBe('none');
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });
  test('no turn, no inline rotate after scrolling', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en/');
    for (const y of [1500, 4000, 8000]) {
      await page.evaluate((y) => scrollTo(0, y), y);
      await page.waitForTimeout(200);
    }
    await expect(page.locator('.diptych.turn')).toHaveCount(0);
    await expect(page.locator('[style*="rotate"], [style*="matrix3d"]')).toHaveCount(0);
  });
});

test.describe('mobile 390px', () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test('pill "Shop this story (n)" opens a sheet with the pieces; link closes it', async ({ page }) => {
    await page.goto('/en/');
    const n = listProducts({ collection: COLLECTIONS[0].slug }).length;
    const pill = page.getByRole('button', { name: /^Shop this story \(\d+\)$/ }).filter({ visible: true });
    await expect(pill).toHaveCount(1);
    await expect(pill).toHaveText(`Shop this story (${n})`);
    await pill.click();
    const sheet = page.getByRole('dialog', { name: COLLECTIONS[0].title });
    await expect(sheet).toBeVisible();
    await expect(sheet.locator('.row')).toHaveCount(n);
    await expect(addButtons(sheet)).toHaveCount(n);
    await sheet.locator('.row h3 a').first().click();
    await expect(page).toHaveURL(/\/en\/shop\/[^/]+\/$/);
    await expect(sheet).toBeHidden();
  });

  test('pill follows the spread in view', async ({ page }) => {
    await page.goto('/en/');
    await spreads(page, 'collection').nth(2).scrollIntoViewIfNeeded();
    await page.locator('.spread[data-kind="collection"]').nth(2).evaluate((el) => scrollTo(0, el.getBoundingClientRect().top + scrollY + 100));
    const n = listProducts({ collection: COLLECTIONS[2].slug }).length;
    await expect(page.getByRole('button', { name: /^Shop this story/ }).filter({ visible: true })).toHaveText(`Shop this story (${n})`);
  });
});

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all six collection titles are visible', async ({ page }) => {
    await page.goto('/en/');
    for (const c of COLLECTIONS) {
      const h = spreads(page, 'collection').getByRole('heading', { level: 2, name: c.title, exact: true });
      await h.scrollIntoViewIfNeeded();
      await expect(h).toBeVisible();
    }
  });
});
