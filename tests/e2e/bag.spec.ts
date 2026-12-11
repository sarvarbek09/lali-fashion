import { test, expect, type Page } from '@playwright/test';

const PIECE = { slug: 'black-tulle-gown', name: 'Black tulle gown' };
const bagButton = (page: Page) => page.getByRole('banner').getByRole('button', { name: /^Bag \(\d+\)$/ });
const sheet = (page: Page) => page.getByRole('dialog', { name: /Bag/ });
// clicks Send on Instagram and checks a new tab heads to the LALI DM (ig.me is stubbed, no network)
async function sendOnInstagram(page: Page) {
  await page.context().route(/ig\.me/, (r) => r.fulfill({ body: 'dm' }));
  const popup = page.context().waitForEvent('page');
  await sheet(page).getByRole('button', { name: 'Send on Instagram' }).click();
  await (await popup).waitForURL(/^https:\/\/ig\.me\/m\/lalifashion/);
}

async function addPiece(page: Page) {
  await page.goto(`/en/shop/${PIECE.slug}/`);
  await page.getByRole('button', { name: 'Add to bag' }).click();
  await expect(sheet(page)).toBeVisible();
}

test('add from a product page, count updates, persists after reload', async ({ page }) => {
  await page.goto(`/en/shop/${PIECE.slug}/`);
  await expect(bagButton(page)).toHaveText('Bag (0)');
  await page.getByRole('button', { name: 'Add to bag' }).click();
  await expect(sheet(page).getByText(PIECE.name)).toBeVisible();
  await expect(sheet(page).getByText('Size to confirm')).toBeVisible();
  await expect(sheet(page).getByText('Price on request')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(bagButton(page)).toHaveText('Bag (1)');
  await page.reload();
  await expect(bagButton(page)).toHaveText('Bag (1)');
  await page.goto('/en/bag/');
  await expect(page.getByRole('main').getByText(PIECE.name)).toBeVisible();
});

test('legacy lali-list in storage is migrated into the bag on first load', async ({ page }) => {
  await page.goto('/en/');
  await page.evaluate((slug) => localStorage.setItem('lali-list', JSON.stringify([slug])), PIECE.slug);
  await page.reload();
  await expect(bagButton(page)).toHaveText('Bag (1)');
  const stored = await page.evaluate(() => [localStorage.getItem('lali-bag'), localStorage.getItem('lali-list')]);
  expect(JSON.parse(stored[0]!)).toEqual([{ slug: PIECE.slug, size: null, qty: 1 }]);
  expect(stored[1]).toBeNull();
});

test('email button href starts with mailto:lali.moda@gmail.com and contains the piece name', async ({ page }) => {
  await addPiece(page);
  const h = await sheet(page).getByRole('link', { name: 'Send by email' }).getAttribute('href');
  expect(h!.startsWith('mailto:lali.moda@gmail.com')).toBe(true);
  expect(decodeURIComponent(h!)).toContain(PIECE.name);
});

test('instagram with clipboard denied shows the message textarea', async ({ page, context }) => {
  await context.clearPermissions();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('denied')) } });
  });
  await addPiece(page);
  await sendOnInstagram(page);
  await expect(sheet(page).getByText('Copy this message, then paste it in the chat')).toBeVisible();
  const box = sheet(page).getByRole('textbox');
  await expect(box).toHaveAttribute('readonly', '');
  await expect(box).toHaveValue(new RegExp(PIECE.name));
});

test('instagram with clipboard allowed copies the message and opens the DM', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t: string) => { (window as unknown as { copied: string }).copied = t; return Promise.resolve(); } } });
  });
  await addPiece(page);
  await sendOnInstagram(page);
  await expect(sheet(page).getByText('Your order is copied. Paste it in the Instagram chat.')).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { copied: string }).copied)).toContain(PIECE.name);
});

test('following a piece link from the sheet closes it on the new page', async ({ page }) => {
  await page.goto('/en/');
  await page.evaluate((slug) => localStorage.setItem('lali-bag', JSON.stringify([{ slug, size: null, qty: 1 }])), PIECE.slug);
  await page.reload();
  await bagButton(page).click();
  await sheet(page).getByRole('link', { name: PIECE.name }).click();
  await expect(page).toHaveURL(new RegExp(`/en/shop/${PIECE.slug}/$`));
  await expect(sheet(page)).toBeHidden();
  await expect(page.getByRole('heading', { level: 1, name: PIECE.name })).toBeVisible();
});

test('storage throwing → add still works in-session', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new Error('quota'); };
  });
  await addPiece(page);
  await expect(sheet(page).getByText(PIECE.name)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(bagButton(page)).toHaveText('Bag (1)');
});

test('sheet: Esc closes, focus returns to Bag button; background is inert while open', async ({ page }) => {
  await page.goto('/en/');
  await bagButton(page).click();
  await expect(sheet(page)).toBeVisible();
  const focusable = await page.evaluate(() => {
    const a = document.querySelector<HTMLElement>('main a')!;
    a.focus();
    return document.activeElement === a;
  });
  expect(focusable).toBe(false);
  await page.keyboard.press('Escape');
  await expect(sheet(page)).toBeHidden();
  await expect(bagButton(page)).toBeFocused();
});

test('qty stepper stays within 1–9 and Remove empties the bag', async ({ page }) => {
  await addPiece(page);
  const s = sheet(page);
  await expect(s.getByRole('button', { name: `Fewer: ${PIECE.name}` })).toBeDisabled();
  const more = s.getByRole('button', { name: `More: ${PIECE.name}` });
  for (let i = 0; i < 8; i++) await more.click();
  await expect(more).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(bagButton(page)).toHaveText('Bag (9)');
  await bagButton(page).click();
  await s.getByRole('button', { name: `Remove ${PIECE.name}` }).click();
  await expect(s.getByText('Your bag is empty.')).toBeVisible();
});

test('two tabs: a piece added in each, both end up in the bag, counts stay live', async ({ context }) => {
  const a = await context.newPage();
  const b = await context.newPage();
  await a.goto(`/en/shop/${PIECE.slug}/`);
  await b.goto('/en/shop/green-silk-coat/');
  await expect(bagButton(a)).toHaveText('Bag (0)');
  await expect(bagButton(b)).toHaveText('Bag (0)');
  await a.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await expect(bagButton(b)).toHaveText('Bag (1)'); // storage event reached the other tab
  await b.getByRole('button', { name: 'Add to bag', exact: true }).click();
  await expect(sheet(b).getByText(PIECE.name)).toBeVisible();
  await expect(sheet(b).getByText('Green silk coat, Bukhara gold')).toBeVisible();
  await a.keyboard.press('Escape');
  await expect(bagButton(a)).toHaveText('Bag (2)');
  const slugs = await a.evaluate(() => JSON.parse(localStorage.getItem('lali-bag')!).map((l: { slug: string }) => l.slug));
  expect(slugs.sort()).toEqual(['black-tulle-gown', 'green-silk-coat']);
});
