# Project context

LALI Fashion Asia: a commercial online store for LALI (LALI Fashion House, Tashkent, designer Lali Fazylova). Goal: discover, inspect and buy real LALI pieces, with editorial storytelling at international luxury level. Full brief: kept by the user; key rules below.

## Non-negotiables
- Commerce first: navigation, sizes, stock, bag and checkout are reachable immediately and work without WebGL or animation.
- Never invent products, prices, collections, stock, materials or brand facts. Missing → labelled placeholder + docs/KNOWN_ISSUES.md.
- Original layout. Do not reuse the composition of the earlier generated site (dark page, giant serif heading, centred model, image row).
- No generic AI patterns (three-card sections, glassmorphism, purple gradients, fake stats/reviews, decorative 3D).
- Mobile is a first-class target. Measure performance; no "production-ready" claim without passing tests.

## Palette — Pomegranate identity
| Token | Hex | Role |
|---|---|---|
| Pomegranate | #751D2B | signature accent |
| Ink Black | #171514 | type, cinematic sections |
| Silk Ivory | #F0E8DC | primary surface |
| Muted Bronze | #B18A64 | restrained detail, never metallic effects |
| Warm Stone | #C8B8A5 | secondary surfaces, dividers |

Rough balance 55 / 25 / 12 / 8 (ivory / ink / pomegranate / others), per page, not mechanical.

## Verified brand facts (source: lib/data.ts, from @lalifashion and ELLE Uzbekistan / Afisha.uz)
- Tashkent house; boutique at Nukus street 32, Yakkasaray. Email lali.moda@gmail.com, Instagram @lalifashion.
- Crafts: zardozi (Bukhara gold embroidery by gulbur masters), ikat (abr), suzani, beshik woodwork.
- "LAL" means ruby; the ruby shade and the Lali circle are house signatures.
- Lines: Couture, Ready-to-wear, Menswear, Accessories. 6 collections, 41 identified pieces, 6 shows (Paris couture week 2024/2025, Urumqi 2025, Bukhara Biennale pop-up, Tashkent Bolshoi 2024, Moscow 2019).
- Collabs: SELFIE × LALI (everyday line), Fly Khiva × LALI (uniforms).
- The house publishes no prices.

## Current codebase (as of 2026-12-11)
Next.js 16.5.1 static export, React 19.3, GSAP (homepage page turn only; Lenis, three and the WebGL hero are removed). Pages: home (diptych spreads), shop + 41 product pages, bag (order request by email/Instagram, no prices), collections (6), house, visit, archive (121 photos). Playwright e2e (desktop + mobile) and Vitest. No backend.
The data layer (lib/data.ts) and photography are reusable; the layout is the one the brief says not to reuse.
