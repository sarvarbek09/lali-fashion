# Test status

Owner: Agent 06. Last run: 2026-12-11, branch `storefront-diptych`, against a fresh `npm run build` (static export).

## Suites

| Suite | Command | Result |
|---|---|---|
| Unit (Vitest, 5 files) | `npm test` | 20 / 20 pass |
| E2E (Playwright, 8 spec files, desktop + Pixel 7) | `npm run build && npx playwright test` | 114 tests (57 per project): 106 pass, 8 skipped by design (desktop-only or mobile-only cases), 0 fail |
| Lint | `npm run lint` | 0 errors, 17 warnings (`no-img-element`, deliberate plain `<img>` on a static export) |

## Accessibility (axe-core, `tests/e2e/a11y.spec.ts`)

- Every static route, desktop and mobile: 58 routes (home, shop, 3 categories, 41 products, collections index + 6, house, visit, archive, bag, 404): **0 violations**.
- Dialogs open (bag sheet, search, mobile menu, archive lightbox): **0 violations**.
- One violation found and fixed: `heading-order` on `/en/shop/` and the 3 category pages (tile `h3` directly under `h1`). Fixed with a visually hidden `h2` in `components/ShopListing.tsx`.
- Not covered by axe: the collection-story dialog opened from the pill on `/en/collections/<slug>/` (StoryStrip) was not opened under axe.

## Lighthouse (2026-12-11, v13 via `npx lighthouse`, system Chrome headless, `out/` served by `serve` on localhost, default simulated throttling)

Median of 3 runs. Mobile = Lighthouse mobile form factor (Moto G Power emulation, slow 4G, 4x CPU). Targets: performance >= 90, accessibility 100.

| Page | Profile | Perf (runs) | A11y | LCP | CLS | TBT |
|---|---|---|---|---|---|---|
| `/en/` | mobile | 98 (98, 97, 98) | 100 | 2.2 s | 0 | 80 ms |
| `/en/shop/` | mobile | 92 (92, 90, 96) | 100 | 3.3 s (3.3, 3.3, 1.6) | 0 | 180 ms |
| `/en/shop/green-silk-coat/` | mobile | 99 (76, 99, 99) | 100 | 1.7 s | 0 | 110 ms |
| `/en/` | desktop preset | 95 (97, 90, 95) | 100 | 0.9 s | 0.042 (all 3 runs) | 160 ms |

All targets met. Caveats in KNOWN_ISSUES (16-18): shop LCP is unstable and borderline, PDP first run had a 1.2 s TBT outlier, desktop home CLS is 0.042 (under the 0.1 "good" line, but not 0).

## Not verified

- Safari / WebKit and Firefox: Chromium only (Desktop Chrome and Pixel 7 emulation).
- Real devices: no physical phone or tablet; "mobile" is emulation.
- Screen readers (NVDA, VoiceOver, TalkBack): none run. axe covers only what automation can detect.
- Payment: none exists; the bag sends an order request by email or Instagram DM. Instagram and mailto hand-off were tested with the network stubbed, not against the live service.
- Lighthouse on the other ~55 routes, on a real network, or on a deployed host (numbers are localhost, simulated throttling).
- Visual regression: none.
- Animation smoothness (page turn frame rate) is not measured.
