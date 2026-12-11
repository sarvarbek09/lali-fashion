# LALI storefront — Diptych design

Status: approved by the user 2026-12-11 ("Approve design"), including the seven CTO calls.
Background: docs/HOMEPAGE_DIRECTIONS.md, docs/PROJECT_CONTEXT.md, docs/KNOWN_ISSUES.md.

## Intent

A LALI online store where every editorial moment sits next to the pieces it shows, so storytelling and buying happen on the same screen. It has to feel like LALI (gold-thread craft, ruby, the house's pairs), not like a template, and a customer must never be slowed down by it.

## Split into two projects (CTO call)

The brief's store needs data the business has not supplied (prices, sizes, stock, policies, merchant accounts). Building checkout now would mean inventing those. So:

1. **Project 1: storefront (this document).** The full customer-facing site on direction C, built against a typed catalogue interface. Fields the business hasn't supplied show labelled placeholders. The bag ends in a working **order request** (Instagram DM or email), which is how LALI sells today.
2. **Project 2: commerce (separate design, later).** Medusa v2, Postgres, Redis, Payme/Click/Stripe, accounts, orders. It starts when KNOWN_ISSUES 1–3 are answered. Project 1's catalogue interface is the seam: Project 2 replaces its data source, not the UI.

## Goals
- Homepage as a diptych: story leaf + shop leaf, per collection.
- Shop, product page, bag and order request usable on mobile first, without WebGL or animation.
- One consistent design system in the Pomegranate palette.
- Structure ready for uz / ru / en and for real commerce data.
- Measured: Lighthouse mobile ≥ 90 performance and 100 accessibility on home, shop and product pages; zero axe violations.

## Non-goals (Project 1)
- Real prices, payments, checkout, accounts, order history (Project 2).
- WebGL or 3D. The loupe on the product page waits for high-resolution macro photos (KNOWN_ISSUES 6). No 3D is built without a purpose and an asset.
- Translations. The routing supports them; only English ships until texts are supplied.
- A CMS. Content stays in lib/data.ts until Project 2 decides on Sanity.

## Anti-goals (failure even if it works)
- Any invented price, size, stock level, material or fact.
- The old composition: dark page, giant centred serif heading, centred model, image row.
- Generic patterns: three-card rows, rounded cards, glass, gradients, fake reviews or stats, animation on every section.
- A homepage where you must scroll through story before you can see something to buy.

## Constraints
- Next.js 16.5.1 (read node_modules/next/dist/docs before coding; this version differs from training data), React 19.3, TypeScript, Tailwind 4 is installed but the codebase uses plain CSS in app/globals.css — keep plain CSS with custom properties.
- Content source: lib/data.ts (verified facts only) and public/img. Photos: 14 at ~1000 px, 99 at ~500 px.
- Fonts already in the repo, OFL: Bodoni Moda (roman + italic), Archivo (variable weight). No new font downloads in Project 1.
- Static export stays for Project 1 (no server needed: bag is client-side). Project 2 switches to server rendering.

## Approaches considered
- **A. Atelier Ledger** (catalogue-first list): fastest to buy, works with small photos; least distinctive. Not chosen; its ledger survives as search results and the mobile menu.
- **B. The Loupe** (detail-first, WebGL magnifier): most distinctive; blocked by missing macro photos. Not chosen for the homepage; its loupe moves to the product page in a later phase.
- **C. Diptych** (story beside shop): **chosen by the user.** Every story screen is also a shop screen; comes from the house's own pairs (chapan panels, "Two Heroines").

## Design

### Design system
- **Colour:** tokens `--ivory #F0E8DC` (page), `--ink #171514` (type, story leaf), `--pom #751D2B` (wordmark, fold line, active states, bag count, focus ring on ivory), `--bronze #B18A64` (rules, small labels), `--stone #C8B8A5` (secondary surfaces, image placeholders). Text on ivory is ink; text on ink is ivory. Bronze never carries body text (contrast).
- **Type:** inverted from the old site. Archivo is the voice of the store (navigation, product names, sizes, buttons, body). Bodoni Moda italic appears only for story lines on the story leaf (one line per story, never as a giant heading). Sizes on a fixed scale (12 / 14 / 16 / 20 / 28 / 40 px, fluid between mobile and desktop); product names 14–16 px, upper/lower case, no all-caps tracking walls.
- **Grid:** 12 columns desktop, 4 mobile, gutter 16–24 px. The diptych is 6 + 6 columns with a 1 px pomegranate fold rule between.
- **Image ratios:** product 4:5 everywhere; story leaf fills the leaf (object-fit cover, focal point per image set in data). Missing image → Warm Stone block with the label "Photograph pending" (visible, not hidden).
- **Motion:** one easing curve, durations 200–600 ms. Only three motions on the site: the page turn, image crossfade, the bag sheet. `prefers-reduced-motion` → instant swaps.

### Header and navigation
- Desktop: one flat bar on ivory, left `LALI` wordmark (pomegranate), then Women · Men · Accessories · Collections; right: search, language (shown only once a second language exists), Bag (count in pomegranate). Sticky, hides on scroll down, returns on scroll up.
- Women = Couture + Ready-to-wear pieces not in Menswear; Men = Menswear; Accessories = Accessories. **Provisional** until the real catalogue says otherwise (KNOWN_ISSUES 5).
- Mobile: `LALI` left, Search, Menu, Bag right. Menu opens a full-screen ivory sheet: the categories as a large ledger list with piece counts, then Collections, House, Visit.
- Search: client-side over names, collections, crafts and lines; results shown as ledger rows (thumbnail, name, line, collection).

### Homepage
1. **Spreads, one per collection** (6 today, newest first). Desktop: left leaf (ink, sticky, 100vh) holds the campaign image, collection title, season and place, one italic line from `lede`, a "Read the story" link. Right leaf (ivory, scrolls normally) holds that collection's pieces as a vertical list: 4:5 image, name, line, "Add to bag", link to the piece.
2. **Page turn:** when the right leaf's next collection reaches the top third, the left leaf turns (CSS 3D rotateY on the leaf, GSAP ScrollTrigger, ~600 ms) to the next campaign. Reduced motion / no JS: left leaf is not sticky; each spread simply stacks.
3. Collections with fewer than 3 pieces share the right leaf with "More from the house" pieces from the same line, labelled as such.
4. **After the spreads:** crafts as four spreads in the same diptych form (left: craft photo and one line; right: pieces made with that craft), then a short Visit block (address, hours **pending**, map link), then the footer.
- Mobile: no sticky leaf. Each spread = full-width campaign image (4:5), title and line, then a horizontal snap strip of its pieces with an "Add" button on each; a sticky pill "Shop this story (n)" opens a bottom sheet listing them. No parallax.

### Shop (/shop, /shop/women, /shop/men, /shop/accessories)
- Filters: line, collection, craft. Sort: newest. Product tiles in a 4:5 grid, 4 columns desktop, 2 mobile, no rounded corners, no hover zoom; second image on hover if present.
- Tile shows name, line, and price slot. With no price: "Price on request".

### Product page (/shop/[slug])
- Desktop diptych again: left leaf images (vertical stack, full leaf width), right leaf sticky info: name, collection link, line, craft, note, price slot, size selector, Add to bag, then "Made with" (craft paragraph from CRAFT), shipping/returns (**pending** labels), "From the same story" pieces.
- Sizes: when the catalogue has none, the selector is replaced by "Size confirmed with the atelier after your request" and Add to bag still works.
- Mobile: swipeable image gallery, then info, with a sticky bottom Add to bag bar.
- Loupe slot reserved under the gallery (not built in Project 1).

### Bag and order request
- Bag = a side sheet (desktop) / bottom sheet (mobile) reusing the current Shell list state in localStorage, extended to store `{slug, size|null, qty}`.
- Shows pieces, size or "to confirm", quantity, price or "on request". Primary action "Send order request": opens Instagram DM to @lalifashion or a prefilled email to the house address, containing piece names, sizes, quantities and page links. Copy states plainly that the atelier replies with price and availability.
- The /bag page mirrors the sheet for no-JS and deep links.

### Other pages
Collections index and /collections/[slug] (story page: full diptych of the collection, then all its pieces), House, Visit, Archive: rebuilt on the same system, keeping their content. 404 page in the same system.

### Catalogue interface (the seam for Project 2)
`lib/catalog.ts` exports read functions (`listProducts(filter)`, `getProduct(slug)`, `listCollections()`), returning a `Product` type with: slug, name, line, gender (provisional), collection, crafts, images (with `source: 'original' | 'capture'` and focal point), note, `price: Money | null`, `sizes: Size[] | null`, `availability: 'unknown' | 'in_stock' | 'made_to_order' | 'sold_out'`. Today it reads lib/data.ts and returns null/unknown for unsupplied fields. Components never read lib/data.ts directly.

### Crafts per piece
`Look` has no craft field. `crafts` is derived only from words already in each piece's name or note: "ikat" → Ikat, "suzani" → Suzani, "gold embroidery / gold thread / zardozi / Bukhara gold" → Zardozi. The last one is a translation (zardozi means gold embroidery). It is marked `provisional` in data until the house confirms it, and logged in KNOWN_ISSUES. Pieces that match nothing get no craft. Beshik woodwork matches no piece, so its homepage spread is editorial only: the right leaf shows the Bukhara Biennale LALISTORE story, not products.

### Builder's small calls (accepted)
- Instagram DM links can't be prefilled: copy the order message to the clipboard, say so on screen, then open the DM. Email uses a prefilled mailto.
- "Newest first" = the order of COLLECTIONS in lib/data.ts (no dates exist).
- `/` → `/en/`: meta refresh plus a JS redirect (static export has no server redirects).

### i18n
Routes under `/[lang]/…` with `en` as the only enabled locale; `/` redirects to `/en/`. UI strings in `lib/i18n/en.ts`. Adding ru or uz = a dictionary plus translated content, no layout change.

### Removed
HeroGL WebGL hero, preloader, marquee, scrubbed quote, cursor follower, Lenis smooth scroll (native scroll for a store). Their deps are uninstalled if nothing else uses them.

### Errors and fallbacks
- Image fails → Warm Stone block with the piece name.
- JS off → all pages readable, links work, bag page explains it needs JS to save items and offers the email link per piece.
- Reduced motion → no page turn, no crossfades.

### Testing (Agent 06)
- Vitest: catalogue functions (filters, null fields), bag state (add, size, qty, remove, persistence), order-request message builder.
- Playwright (desktop + mobile profiles): home → piece → add → bag → request link contents; shop filters; search; menu; reduced motion; no-JS smoke.
- axe on every route; Lighthouse mobile on home, shop, one product page; numbers recorded in docs/TEST_STATUS.md.

## Left to the builder
File and component naming, CSS organisation, exact breakpoints, GSAP details of the page turn within the stated behaviour, test file layout, the order of pages after the homepage.

## Calls made by the CTO (not yet confirmed by the user)
1. Split into storefront now, commerce later.
2. Bag ends in an Instagram/email order request until checkout exists.
3. Women/Men derived from current lines, marked provisional.
4. Keep Bodoni Moda + Archivo, with the hierarchy inverted.
5. Static export kept for Project 1.
6. No 3D in Project 1.
7. `/[lang]/` routing now, English only.
