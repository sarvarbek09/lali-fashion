# LALI Storefront (Diptych) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the LALI site as an ivory-led storefront where every collection story sits beside its shoppable pieces, ending in a working order request instead of checkout.

**Architecture:** Next.js 16 App Router static export with a root layout under `app/[lang]/` (English only). All product reads go through `lib/catalog.ts`, which maps `lib/data.ts` to a commerce-shaped `Product` with null price/sizes; Project 2 swaps that module's source. Bag is client state in localStorage; pure logic in `lib/bag.ts` and `lib/order-request.ts`, UI in components.

**Tech Stack:** Next.js 16.5.1, React 19.3, TypeScript, plain CSS custom properties in `app/globals.css`, GSAP + ScrollTrigger (page turn only), Vitest, Playwright + @axe-core/playwright.

**Spec:** `docs/superpowers/specs/2026-12-11-lali-storefront-diptych-design.md`

## Global Constraints

- Read `node_modules/next/dist/docs/` for any Next API you use; this version differs from training data. Root layout under a dynamic segment: `app/[lang]/layout.tsx`. Static export does not support redirects, headers or proxy.
- Colour tokens exactly: `--ivory #F0E8DC`, `--ink #171514`, `--pom #751D2B`, `--bronze #B18A64`, `--stone #C8B8A5`. Bronze never carries body text.
- Type: Archivo for UI, product names, body; Bodoni Moda italic only for one story line per collection. Type scale 12 / 14 / 16 / 20 / 28 / 40 px. No giant centred serif heading.
- Product images 4:5. Missing image → Warm Stone block labelled "Photograph pending".
- No price, size, stock, material or shipping claim that is not in `lib/data.ts`. Unsupplied: "Price on request", "Size confirmed with the atelier after your request", shipping/returns "Details to follow from the atelier".
- Only three motions: page turn (~600 ms), image crossfade, bag sheet. `prefers-reduced-motion: reduce` → instant.
- Remove: HeroGL, preloader, marquee, Statement, cursor, curtain transition, Lenis. Uninstall `lenis`, `three`, `@types/three` once unused.
- No rounded cards, gradients, glass, three-card rows, fake stats or reviews.
- Components never import `lib/data.ts` for products; use `lib/catalog.ts`. Editorial data (COLLECTIONS, CRAFT, SHOWS, PRESS, HOUSE, COLLABS, ARCHIVE) may still be read from `lib/data.ts`.
- Targets: Lighthouse mobile performance ≥ 90 and accessibility 100 on `/en/`, `/en/shop/`, one product page; zero axe violations on every route.

## Review Focus

1. **Old or corrupt saved bag:** a visitor from the current site has `lali-list` (string array); others may have malformed JSON or slugs that no longer exist → bag migrates or loads empty, never throws. Tests in Task 2.
2. **Storage unavailable** (private mode, storage throws) → bag works for the session in memory. Test in Task 2.
3. **Long order message:** 20+ pieces makes a mailto body too long for mail clients → body drops links when the encoded href exceeds 1800 chars. Test in Task 2.
4. **Clipboard denied** when sending by Instagram → the message is shown in a read-only textarea to copy by hand; DM still opens. Test in Task 5.
5. **Product with sizes later** (Project 2): when `sizes` is an array and none is chosen, Add to bag is disabled with "Choose a size"; when `null`, Add works. Test in Task 7 with a fixture product.

---

### Task 0: Branch and baseline

- [ ] **Step 1:** `git switch -c storefront-diptych`
- [ ] **Step 2:** Commit the existing uncommitted site as the baseline so later diffs are readable.

```bash
git add -A && git commit -m "chore: baseline of existing LALI site before diptych rebuild"
```
Expected: `git status` clean (node_modules, .next, out ignored).

### Task 1: Catalogue seam and tooling

**Files:**
- Create: `lib/catalog.ts`, `tests/unit/catalog.test.ts`, `vitest.config.ts`
- Modify: `package.json` (scripts `test`, `test:e2e`; devDeps `vitest`)

**Interfaces:**
- Produces:
```ts
export type Craft = 'Zardozi' | 'Ikat' | 'Suzani' | 'Beshik';
export type Gender = 'women' | 'men' | 'unisex';
export type Availability = 'unknown' | 'in_stock' | 'made_to_order' | 'sold_out';
export type Money = { amount: number; currency: 'UZS' | 'USD' | 'EUR' }; // minor units
export type Size = { label: string; available: boolean };
export type ProductImage = { src: string; alt: string; source: 'original' | 'capture' };
export type CraftTag = { craft: Craft; provisional: boolean };
export type Product = {
  slug: string; name: string; line: Line; gender: Gender; collection: string;
  crafts: CraftTag[]; images: ProductImage[]; note: string;
  price: Money | null; sizes: Size[] | null; availability: Availability;
};
export type ProductFilter = { gender?: Gender; line?: Line; collection?: string; craft?: Craft };
export function deriveCrafts(text: string): CraftTag[];
export function listProducts(filter?: ProductFilter): Product[];
export function getProduct(slug: string): Product | undefined;
export function searchProducts(q: string): Product[];
```

- [ ] **Step 1: Install and configure Vitest.** `npm i -D vitest`; `vitest.config.ts` with `@` alias to repo root, include `tests/unit/**`. Scripts: `"test": "vitest run"`.
- [ ] **Step 2: Write failing tests** in `tests/unit/catalog.test.ts`:

```ts
test('deriveCrafts maps explicit words only', () => {
  expect(deriveCrafts('Blue ikat coat')).toEqual([{ craft: 'Ikat', provisional: false }]);
  expect(deriveCrafts('Embroidered suzani panels')).toEqual([{ craft: 'Suzani', provisional: false }]);
  expect(deriveCrafts('Velvet with gold embroidery')).toEqual([{ craft: 'Zardozi', provisional: true }]);
  expect(deriveCrafts('Black long coat')).toEqual([]);
  expect(deriveCrafts('Ikat and suzani, gold thread').map((c) => c.craft)).toEqual(['Zardozi', 'Ikat', 'Suzani']);
});
test('no product gets Beshik', () => expect(listProducts({ craft: 'Beshik' })).toEqual([]));
test('gender from line', () => {
  expect(getProduct('navy-velvet-chapan')!.gender).toBe('men');
  expect(getProduct('ikat-pyramid-bag')!.gender).toBe('unisex');
  expect(getProduct('green-silk-coat')!.gender).toBe('women');
});
test('unsupplied commerce fields are empty, never invented', () => {
  for (const p of listProducts()) { expect(p.price).toBeNull(); expect(p.sizes).toBeNull(); expect(p.availability).toBe('unknown'); }
});
test('41 products, filters combine', () => {
  expect(listProducts()).toHaveLength(41);
  expect(listProducts({ gender: 'men', collection: 'menswear' }).every((p) => p.line === 'Menswear')).toBe(true);
});
test('images: capture vs original by size class', () => {
  expect(getProduct('ruby-silk-coat')!.images[0].source).toBe('original'); // /img/hero-red.webp, ~1124px
  expect(getProduct('green-silk-coat')!.images[0].source).toBe('capture'); // /img/lk/p87.webp, ~501px
});
test('search is case-insensitive over name, collection title, crafts, line', () => {
  expect(searchProducts('IKAT').length).toBeGreaterThan(3);
  expect(searchProducts('bukhara').some((p) => p.slug === 'green-silk-coat')).toBe(true);
  expect(searchProducts('  ')).toEqual([]);
  expect(() => searchProducts('(*[')).not.toThrow();
});
test('unknown slug', () => expect(getProduct('nope')).toBeUndefined());
test('no product slug collides with a shop category route', () =>
  expect(['women', 'men', 'accessories'].every((c) => !getProduct(c))).toBe(true));
```
- [ ] **Step 3:** `npm test` → FAIL (module not found).
- [ ] **Step 4: Implement `lib/catalog.ts`.** Crafts from `name + ' ' + note`; Zardozi regex `/gold (embroider|thread)|zardozi|bukhara gold/i` (provisional true); order Zardozi, Ikat, Suzani. Gender: Menswear→men, Accessories→unisex, else women. `source` = `'capture'` when id starts with `p`, else `'original'`. Alt = `${name}, view ${n}`. Search: trim, lower-case `includes` (no regex).
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** Commit `feat: catalogue seam over lib/data.ts`.

### Task 2: Bag logic and order request

**Files:**
- Create: `lib/bag.ts`, `lib/order-request.ts`, `tests/unit/bag.test.ts`, `tests/unit/order-request.test.ts`

**Interfaces:**
- Consumes: `getProduct` (Task 1), `HOUSE` from `lib/data.ts`.
- Produces:
```ts
export type BagLine = { slug: string; size: string | null; qty: number };
export const BAG_KEY = 'lali-bag'; export const LEGACY_KEY = 'lali-list'; export const MAX_QTY = 9;
export function addLine(bag: BagLine[], slug: string, size: string | null): BagLine[];
export function setQty(bag: BagLine[], slug: string, size: string | null, qty: number): BagLine[];
export function removeLine(bag: BagLine[], slug: string, size: string | null): BagLine[];
export function parseBag(raw: string | null, legacy: string | null): BagLine[];
export function bagCount(bag: BagLine[]): number;
// order-request.ts
export function orderMessage(bag: BagLine[], origin: string): string;
export function mailtoHref(bag: BagLine[], origin: string): string;
```

- [ ] **Step 1: Failing tests** `tests/unit/bag.test.ts`:
```ts
test('add merges same slug+size, caps at 9', () => {
  let b = addLine([], 'green-silk-coat', null); b = addLine(b, 'green-silk-coat', null);
  expect(b).toEqual([{ slug: 'green-silk-coat', size: null, qty: 2 }]);
  expect(setQty(b, 'green-silk-coat', null, 50)[0].qty).toBe(9);
  expect(addLine(b, 'green-silk-coat', 'M')).toHaveLength(2);
});
test('qty below 1 removes', () => expect(setQty([{ slug: 'a', size: null, qty: 2 }], 'a', null, 0)).toEqual([]));
test('parseBag: corrupt json, unknown slugs, bad qty', () => {
  expect(parseBag('{oops', null)).toEqual([]);
  expect(parseBag(JSON.stringify([{ slug: 'gone', size: null, qty: 1 }, { slug: 'green-silk-coat', size: null, qty: -3 }]), null))
    .toEqual([{ slug: 'green-silk-coat', size: null, qty: 1 }]);
});
test('parseBag migrates legacy enquiry list when no bag', () => {
  expect(parseBag(null, JSON.stringify(['pink-silk-coat', 'gone']))).toEqual([{ slug: 'pink-silk-coat', size: null, qty: 1 }]);
});
```
`tests/unit/order-request.test.ts`:
```ts
test('message lists piece, size or "to confirm", qty, link', () => {
  const m = orderMessage([{ slug: 'pink-silk-coat', size: null, qty: 2 }], 'https://lali.uz');
  expect(m).toContain('Pink silk coat');
  expect(m).toContain('size to confirm');
  expect(m).toContain('× 2');
  expect(m).toContain('https://lali.uz/en/shop/pink-silk-coat/');
});
test('mailto goes to the house and stays under 1800 chars for a full bag', () => {
  const all = listProducts().map((p) => ({ slug: p.slug, size: null, qty: 1 }));
  const h = mailtoHref(all, 'https://lali.uz');
  expect(h.startsWith('mailto:lali.moda@gmail.com?')).toBe(true);
  expect(h.length).toBeLessThanOrEqual(1800);
});
```
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3: Implement.** `parseBag`: prefer `raw`; if null use `legacy` (string[]); drop entries whose slug fails `getProduct`, coerce qty to integer clamped 1–9, never throw. `orderMessage` opening: "Hello LALI, I would like to order the following pieces. Please reply with price and availability." `mailtoHref`: subject "Order request from the LALI website"; if encoded href > 1800 chars, rebuild body without links; if still over, keep the first N lines that fit and append "…and {k} more pieces (list in the next message)".
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: bag and order request logic`.

### Task 3: Locale routing, design tokens, strip old motion

**Files:**
- Create: `app/[lang]/layout.tsx`, `app/(root)/layout.tsx`, `app/(root)/page.tsx`, `app/global-not-found.tsx`, `lib/i18n.ts`, `playwright.config.ts`, `tests/e2e/smoke.spec.ts`
- Move: every route folder under `app/[lang]/` (`page.tsx`, `shop`, `collections`, `archive`, `house`, `visit`)
- Delete: `app/layout.tsx`, `app/not-found.tsx`, `components/HeroGL.tsx`, `components/HomeHero.tsx`, `components/Motion.tsx` (keep nothing from it), `components/Lookbook.tsx`, `components/CollectionIndex.tsx`, `components/TLink.tsx` (use `next/link`)
- Rewrite: `app/globals.css` (tokens, reset, type scale, grid, `.pending` placeholder block), `components/Shell.tsx` (bag provider only, see Task 5)
- Modify: `next.config.ts` (`experimental.globalNotFound: true`), `package.json` (remove `lenis`, `three`, `@types/three`; add `@playwright/test`, `@axe-core/playwright`)

**Interfaces:**
- Produces:
```ts
// lib/i18n.ts
export const LOCALES = ['en'] as const; export type Locale = (typeof LOCALES)[number];
export function isLocale(s: string): s is Locale;
export function t(lang: Locale): Dict; // Dict = typeof en, plain object of UI strings
export function href(lang: Locale, path: string): string; // href('en','/shop/') → '/en/shop/'
```
- `app/[lang]/layout.tsx`: `generateStaticParams = () => LOCALES.map(lang => ({ lang }))`, `dynamicParams = false`, `<html lang={lang}>`, fonts as today, `themeColor '#F0E8DC'`, metadata description without "worldwide shipping".
- `app/(root)/page.tsx`: `<meta httpEquiv="refresh" content="0; url=/en/">` plus a link "Continue to LALI" and an inline `location.replace('/en/')`.

- [ ] **Step 1: Failing e2e smoke** `tests/e2e/smoke.spec.ts` (Playwright projects: `desktop` Desktop Chrome, `mobile` Pixel 7; webServer `npx serve out -l 4321` after `npm run build`):
```ts
test('root forwards to /en/', async ({ page }) => { await page.goto('/'); await expect(page).toHaveURL(/\/en\/$/); });
test('every route renders with html lang=en and no console errors', async ({ page }) => {
  for (const p of ['/en/', '/en/shop/', '/en/collections/', '/en/house/', '/en/visit/', '/en/archive/']) {
    const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(p); await expect(page.locator('html')).toHaveAttribute('lang', 'en'); expect(errors).toEqual([]);
  }
});
test('unknown path shows LALI 404', async ({ page }) => { await page.goto('/en/nope/'); await expect(page.getByText('Page not found')).toBeVisible(); });
test('no canvas, no preloader', async ({ page }) => { await page.goto('/en/'); await expect(page.locator('canvas, .preloader')).toHaveCount(0); });
```
Add `npx serve` as devDep (`serve`) since static export 404 needs a static server.
- [ ] **Step 2:** `npm run build && npx playwright test smoke` → FAIL.
- [ ] **Step 3:** Do the moves/deletes/rewrites above. Pages keep working with minimal markup for now; later tasks rebuild each.
- [ ] **Step 4:** `npm run lint && npm run build && npx playwright test smoke` → PASS both projects.
- [ ] **Step 5:** Commit `feat: locale root layout, design tokens, remove WebGL and smooth scroll`.

### Task 4: Header, mobile menu, search

**Files:**
- Create: `components/Header.tsx`, `components/MenuSheet.tsx`, `components/Search.tsx`, `components/Ledger.tsx`, `tests/e2e/nav.spec.ts`
- Delete: `components/Nav.tsx`

**Interfaces:**
- Consumes: `listProducts`, `searchProducts` (Task 1), `href`, `t` (Task 3), `useBag()` (Task 5). **Run Task 5 before Task 4.**
- Produces: `<Ledger rows={Product[]} lang />` — rows of 56 px thumbnail, name, line, collection title; used by Search and MenuSheet.

Behaviour (spec "Header and navigation"): desktop flat bar: `LALI` (pom) · Women · Men · Accessories · Collections | Search · Bag n. Sticky; hides on scroll down past 140 px, shows on scroll up. Mobile < 768 px: LALI | Search · Menu · Bag. MenuSheet: full-screen ivory, categories with counts from `listProducts({gender})`, then Collections, House, Visit. Language control hidden while `LOCALES.length === 1`. Esc closes sheets; focus moves in and returns.

- [ ] **Step 1: Failing tests** `tests/e2e/nav.spec.ts`:
```ts
test('desktop categories visible and route correctly', /* click Men → URL /en/shop/men/ */);
test('mobile menu opens, lists Women/Men/Accessories with counts, Esc closes and focus returns to Menu');
test('search "ikat" shows ledger rows linking to pieces; empty query shows nothing; Enter on a row navigates');
test('no language switcher while only en exists');
```
- [ ] **Step 2:** run → FAIL. **Step 3:** implement. **Step 4:** `npm run build && npx playwright test nav` → PASS. **Step 5:** commit `feat: header, menu sheet and search`.

### Task 5: Bag provider, bag sheet, /bag page, order request UI

**Files:**
- Rewrite: `components/Shell.tsx` → `BagProvider` + `useBag()`
- Create: `components/BagSheet.tsx`, `components/AddToBag.tsx`, `app/[lang]/bag/page.tsx`, `tests/e2e/bag.spec.ts`

**Interfaces:**
- Consumes: Task 2 functions, `getProduct`.
- Produces:
```ts
export function useBag(): { lines: BagLine[]; count: number; add(slug: string, size: string | null): void;
  setQty(slug: string, size: string | null, qty: number): void; remove(slug: string, size: string | null): void; open(): void };
export function AddToBag(props: { product: Product; size?: string | null; compact?: boolean }): JSX.Element;
```
Provider reads `parseBag(localStorage[BAG_KEY], localStorage[LEGACY_KEY])` in try/catch; writes BAG_KEY and removes LEGACY_KEY in try/catch; on storage failure keeps state in memory. Sheet: right side desktop, bottom on mobile; lines show image, name, "Size: M" or "Size to confirm", qty stepper 1–9, "Price on request", Remove. Footer copy: "The atelier replies with price and availability." Buttons: "Send by email" (`mailtoHref`) and "Send on Instagram" (copy `orderMessage` with `navigator.clipboard.writeText`, then open `HOUSE.dm` in a new tab; on rejection show the message in a read-only textarea with "Copy this message, then paste it in the chat"). `/bag` page renders the same list full-page; `<noscript>` text explains saving needs JavaScript and links the email address.

- [ ] **Step 1: Failing tests** `tests/e2e/bag.spec.ts`:
```ts
test('add from a product page, count updates, persists after reload');
test('legacy lali-list in storage is migrated into the bag on first load');
test('email button href starts with mailto:lali.moda@gmail.com and contains the piece name');
test('instagram with clipboard denied shows the message textarea', async ({ page, context }) => {
  await context.clearPermissions(); /* stub navigator.clipboard.writeText to reject via addInitScript */ });
test('storage throwing (addInitScript overrides localStorage.setItem to throw) → add still works in-session');
test('sheet: Esc closes, focus returns to Bag button; background is inert while open');
```
- [ ] **Step 2–4:** fail → implement → `npx playwright test bag` PASS.
- [ ] **Step 5:** Commit `feat: bag sheet and order request`.

### Task 6: Shop listing

**Files:**
- Rewrite: `app/[lang]/shop/page.tsx`
- Create: `app/[lang]/shop/[category]/page.tsx` (`women | men | accessories`, static params), `components/ProductTile.tsx`, `components/ShopFilters.tsx`, `tests/e2e/shop.spec.ts`
- Delete: `components/Shop.tsx`

Note: `/shop/[category]` and `/shop/[slug]` collide. Put products at `/en/shop/[slug]/` and categories at `/en/shop/c/[category]/`? No — spec routes are `/shop/women`. Use one dynamic segment `app/[lang]/shop/[slug]/page.tsx` whose `generateStaticParams` returns the three categories plus all product slugs, and renders `<ShopListing>` or `<ProductPage>` by lookup. Task 1's tests already assert no product slug equals a category name.

**Interfaces:**
- Produces: `<ProductTile product lang />` (4:5 image, second image on hover if present, name, line, price slot "Price on request", `AddToBag compact`). Filters: line, collection, craft as toggle buttons with `aria-pressed`, state in URL search params (read client-side; static export).

- [ ] **Step 1: Failing tests:** grid shows 41 on `/en/shop/`, `/en/shop/men/` shows only Menswear, craft filter Ikat narrows and updates URL `?craft=Ikat`, reload keeps filter, tiles say "Price on request", 2 columns at 390 px width, 4 at 1440.
- [ ] **Step 2–4:** fail → implement → PASS. **Step 5:** commit `feat: shop listing and filters`.

### Task 7: Product page

**Files:**
- Create: `components/ProductPage.tsx`, `components/SizePicker.tsx`, `components/Pending.tsx`, `tests/e2e/product.spec.ts`, `tests/unit/size-picker.test.tsx` (Vitest + `@testing-library/react`, jsdom)

Layout per spec "Product page": desktop diptych, left image stack, right sticky info (name, collection link, line, crafts — provisional ones shown as "Gold embroidery (zardozi, to be confirmed)", note, price slot, size area, AddToBag, "Made with" paragraphs from `CRAFT`, shipping/returns as `<Pending>` "Details to follow from the atelier", "From the same story" tiles). Mobile: horizontal snap gallery, info, sticky bottom Add bar. Remove the old "Made in Central Asia" and "Worldwide" facts. Reserve `<div data-slot="loupe" hidden />` under the gallery.

**Interfaces:**
- Produces: `<SizePicker sizes={Size[] | null} value onChange />`; `<Pending label />` (Warm Stone block or inline text with `data-pending`).

- [ ] **Step 0:** `npm i -D @testing-library/react jsdom`; Vitest `environment: 'jsdom'` for `*.test.tsx` only.
- [ ] **Step 1: Failing tests:** unit — sizes `null` → text "Size confirmed with the atelier after your request", Add enabled; sizes `[{label:'S',available:true},{label:'M',available:false}]` with none chosen → Add disabled, text "Choose a size"; M is disabled. E2E — page has one `h1` with the name, no text "Worldwide", Add puts the piece in the bag, mobile sticky Add bar visible at 390 px.
- [ ] **Step 2–4:** fail → implement → PASS. **Step 5:** commit `feat: product page`.

### Task 8: Homepage diptych

**Files:**
- Rewrite: `app/[lang]/page.tsx`
- Create: `components/Spread.tsx`, `components/PageTurn.tsx` (client), `components/StoryStrip.tsx` (mobile), `tests/e2e/home.spec.ts`

Structure (spec "Homepage"): one `Spread` per `COLLECTIONS` entry in data order; left leaf ink with cover image, title, `season · place`, `lede` in Bodoni italic, link "Read the story"; right leaf ivory with that collection's products as rows (4:5 image, name, line, AddToBag, link). Then four craft spreads (Zardozi, Ikat, Suzani: pieces with that craft; Beshik: editorial only, the Bukhara Biennale `SHOWS` entry with image `p117`, no products). Then Visit block (address, "Opening hours to follow" as Pending, map link), footer.
`PageTurn`: desktop ≥ 1024 px and not reduced motion: left leaf `position: sticky; height: 100vh`; ScrollTrigger on each right-leaf section `start: 'top 33%'` sets active spread; outgoing left content rotates `rotateY(-90deg)` with `transform-origin: right`, incoming from `90deg`, 600 ms total, perspective 1600 px. Otherwise (mobile, reduced motion, no JS): spreads stack, no sticky. Server renders all leaves; JS only toggles classes.
Mobile < 768: each spread = cover 4:5, title, lede, `StoryStrip` (horizontal snap list of tiles with compact Add) and a sticky pill "Shop this story (n)" opening a bottom sheet with the same products, visible only while that spread is in view.

- [ ] **Step 1: Failing tests:** first viewport at 1440×900 contains at least one "Add to bag" button (story beside shop); 6 collection spreads + 4 craft spreads; Beshik spread has no Add buttons; with `reducedMotion: 'reduce'` no element has an inline rotate transform after scrolling; at 390 px the pill text matches /Shop this story \(\d+\)/ and opens a sheet; with JS disabled all 6 collection titles are visible.
- [ ] **Step 2–4:** fail → implement → PASS. **Step 5:** commit `feat: diptych homepage with page turn`.

### Task 9: Remaining pages on the new system

**Files:**
- Rewrite: `app/[lang]/collections/page.tsx`, `app/[lang]/collections/[slug]/page.tsx`, `app/[lang]/house/page.tsx`, `app/[lang]/visit/page.tsx`, `app/[lang]/archive/page.tsx`, `components/Archive.tsx`, `components/Footer.tsx`
- Test: `tests/e2e/pages.spec.ts`

Collections index = Ledger-style list (title, season, place, piece count) with one hover image. Collection page = one `Spread` for that collection then all its images in a 4:5 / full-width rhythm and all pieces as `ProductTile`s, then "Next collection" link (no curtain). House, Visit: same content as today, new type and grid; Visit hours as Pending. Archive: keep the drag wall but no Lenis; reduced motion → plain scrolling grid. Footer on ink: address, email, Instagram, links, "Shipping and returns: details to follow".

- [ ] **Step 1: Failing tests:** each collection page lists exactly the products whose `collection` matches; next-collection link wraps from last to first; archive with reduced motion renders a scrollable grid of 121 images; footer has no "worldwide".
- [ ] **Step 2–4:** fail → implement → PASS. **Step 5:** commit `feat: collections, house, visit, archive on the new system`.

### Task 10: Accessibility, performance, records (QA agent)

**Files:**
- Create: `tests/e2e/a11y.spec.ts`
- Modify: `docs/TEST_STATUS.md`, `docs/KNOWN_ISSUES.md`, `docs/PROGRESS.md`, `README.md`

- [ ] **Step 1:** `a11y.spec.ts`: for every static route (all locales, categories, products, collections) run `new AxeBuilder({ page }).analyze()` and expect `violations` to equal `[]`, in desktop and mobile projects.
- [ ] **Step 2:** `npm run build && npx playwright test` → all PASS. Fix failures in the owning task's files.
- [ ] **Step 3:** Lighthouse mobile (`npx lighthouse http://localhost:4321/en/ --preset=perf --form-factor=mobile` and the same for `/en/shop/`, `/en/shop/green-silk-coat/`, plus `--only-categories=accessibility`). Expected ≥ 90 performance, 100 accessibility. Record numbers in `docs/TEST_STATUS.md`.
- [ ] **Step 4:** Update README (routes, scripts, where data lives, what is pending), PROGRESS, KNOWN_ISSUES.
- [ ] **Step 5:** Commit `test: accessibility and performance records`.
