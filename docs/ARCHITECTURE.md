# Architecture

## Today
Static Next.js 16 export. All content in lib/data.ts; images in public/img. No server, no database, no tests.

## Target (proposed, not approved)
- **Storefront:** Next.js 16 App Router, server-rendered, deployed on Vercel. Client components only for bag, filters, motion and 3D islands.
- **Commerce:** Medusa v2 (Node/TS) on Railway or Render, PostgreSQL, Redis. Owns products, variants, inventory, carts, orders, customers, pricing.
- **Payments:** Payme and Click (UZS, local cards), Stripe (international, if the entity qualifies). Status only from verified webhooks.
- **Content:** Sanity for editorial (collections, stories, pages, translations); products stay in Medusa.
- **i18n:** locale route segment (uz / ru / en assumed).

Open: hosting region for UZ customers, Stripe eligibility, whether made-to-order needs a separate order flow. Decided by the CTO once docs/KNOWN_ISSUES.md items 1–3 are answered.
