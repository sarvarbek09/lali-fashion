# LALI — storefront

Next.js 16 (App Router, `output: "export"` static site), React 19, GSAP + ScrollTrigger for the homepage page turn only. No WebGL, no smooth-scroll library.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint
npm test           # Vitest unit tests
npx playwright test   # e2e, desktop + mobile, against out/ served on :4321 (build first)
```

Deploy `out/` to any static host. Before launch set the real domain so share images get absolute URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.uz npm run build
```

## Routes (all under `/en/`; `/` forwards there)

| Route | What it is |
|---|---|
| `/en/` | One diptych spread per collection (story leaf + its pieces), page turn on desktop, then craft spreads and a visit block |
| `/en/shop/`, `/en/shop/women/`, `/men/`, `/accessories/` | Product tiles with line / collection / craft filters |
| `/en/shop/[slug]/` | Product page: photographs, size slot, Add to bag, craft, related pieces |
| `/en/bag/` | The bag (saved in the browser); sends an order request by email or Instagram |
| `/en/collections/`, `/en/collections/[slug]/` | Ledger of collections; each story page = spread, photographs, its pieces, next collection |
| `/en/house/`, `/en/visit/` | Crafts, shows, collaborations, press; address, map, contacts |
| `/en/archive/` | 121 photographs: drag wall with a mouse, plain grid on touch or reduced motion |

## Where things live

- Content and photographs: `lib/data.ts`, `public/img/`. Components read products only through `lib/catalog.ts` (the seam for a real commerce API).
- UI strings: `lib/i18n.ts` (one dictionary per locale; `en` only today).
- Design tokens and all styles: `app/globals.css`.

## Pending (see docs/KNOWN_ISSUES.md)

Prices, sizes, stock, shipping and returns policies, opening hours, and original-resolution photographs are not supplied by the house. The site shows them as labelled placeholders ("Price on request", "Details to follow from the atelier", "Opening hours to follow") and never invents them.
