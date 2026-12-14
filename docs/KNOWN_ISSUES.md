# Known issues and missing data

## Blocking commerce (needs the business)
1. **No catalogue.** No SKUs, prices, currency policy, sizes/size charts, variants, colours, stock, materials composition, care, made-to-order lead times. 41 pieces are identified from campaign photos only; we don't know which are for sale.
2. **No commercial policies.** Shipping zones and rates (Uzbekistan / CIS / international), returns, exchanges, made-to-order cancellation, customs/duties, tax/VAT, legal entity details for receipts and offer agreement (публичная оферта).
3. **No payment merchant accounts.** Payme and Click merchant IDs/sandbox keys, Stripe account (and whether Stripe can serve this entity), settlement currency.
4. **Languages.** Which are required (assumed uz / ru / en) and who supplies translations.
5. **Men's and women's split** is not confirmed against a real catalogue; menswear exists as one collection.

## Assets
6. **Photography resolution.** 99 images are Instagram captures at ~501×672 px; 14 hero images ~993–1124 px wide. Too small for product zoom or retina hero. Need originals.
7. **No product packshots.** Nearly all images are editorial on location. A store needs consistent product shots (front/back/detail, same background and crop) per variant. Only the ikat pyramid bag is close to a packshot.
8. **No logo source file** (vector wordmark / Lali circle). Current favicon.svg is generated.
9. **No 3D or scan data** of garments or embroidery. Any garment 3D needs scans or reference photography of real pieces.
10. **Video**: none supplied (runway footage from Paris / Tashkent would be strong).

## Technical
11. Current site is `output: "export"` (static). Cart, accounts, checkout and webhooks need a server; this changes.
12. node_modules not installed; Next.js docs in node_modules/next/dist/docs not yet read.

## Needs house confirmation
13. Pieces described as "gold embroidery" are tagged Zardozi (zardozi = gold embroidery). Confirm which pieces are hand zardozi by gulbur masters.
14. ~~Site metadata says "worldwide shipping"~~ Resolved: removed from the metadata and site copy (no source in lib/data.ts); e2e asserts "worldwide" never appears.
15. Product pages show Shipping and Returns as pending ("Details to follow from the atelier") until the policies in 2 are supplied.

## Quality findings (Task 10, 2026-12-11; numbers in docs/TEST_STATUS.md)
16. **Shop listing LCP is unstable (1.6 to 3.3 s mobile; perf 90 to 96).** Lighthouse names the LCP element as a tile image in the first visible row that is not the one marked `fetchpriority="high"` (only tile 0 is), with about 600 ms element-render delay. Suggested fix: give the whole first row (index < 2 on mobile, < 4 on desktop) `fetchPriority="high"`, or reduce the first image bytes; Lighthouse also flags ~1 MiB of image delivery savings (resize/recompress the 501 px captures, see 6).
17. **Desktop `/en/` CLS 0.042** (all 3 runs). The only shift is `<main>` when the lazily loaded GSAP chunk switches the layout to the page-turn diptych. Under the 0.1 "good" threshold; to reach 0, reserve the diptych layout in CSS before JS (class on first paint) so GSAP only adds behaviour.
18. Resolved 2026-12-11 (final fix wave): the bar's button is now named "Add to bag: <piece>". Original finding: **Add-to-bag accessible name does not contain its visible label** (WCAG 2.5.3 Label in Name; Lighthouse `label-content-name-mismatch`, weight 0, axe does not flag it). The PDP button reads "Add to bag" but is named "Add Green silk coat, Bukhara gold to bag", so voice-control users saying "click Add to bag" may fail. Suggested fix: name it "Add to bag: Green silk coat" (change `addNamed` in `lib/i18n.ts` and the one e2e assertion in `tests/e2e/product.spec.ts`). Not fixed here: cross-file change.
19. **Cache headers are the host's job.** Lighthouse "cache-insight" reports 0.8 to 1.7 MiB of assets without long-lived cache headers (localhost `serve` default). Set `Cache-Control: immutable` for `/_next/static/` and `/img/` on the production host.
20. **One TBT outlier**: first PDP run scored perf 76 (TBT 1.17 s, "Other"/unattributable main-thread time); two re-runs gave 99. Treated as cold-start noise, but worth re-measuring on the deployed host.
21. **No image error fallback yet.** The spec's "Errors and fallbacks" asks for a fallback when a photograph fails to load (`onError` swapping in the labelled "Photograph pending" placeholder). Not built: every current image resolves, so nothing shows a broken image today. Add it before images come from the commerce API or a CDN.

## Maison rebuild, wave 1 (2026-12-12)
22. **HD photographs** (resolves part of 6): 80 licensed originals are in `public/img/hd/` (800/1440 webp) with a registry in `lib/media.ts`. Collection assignment is by visual match; `verified: false` marks photographs whose garment is not already in that collection's set (Melancholia 1, Two Heroines 3, Menswear 1, Gold of Bukhara 1, plus the ornament/source images). Thin sets: Menswear 5, Tashkent Sets the Rhythm 6, Melancholia 6 photographs; the source has no more. A 2024 studio suzani shoot (bob wig, brown backdrop) and several 2023 posts match no current collection and were left out. Posters with text, collaborator posts and an archival Prokudin-Gorsky photograph were excluded.
23. **ru/uz dictionaries are not wired yet.** `lib/i18n.ts` returns English for ru/uz (marked TODO(coordinator)); the translator's `lib/i18n-strings/{ru,uz}.ts` and `lib/content/{ru,uz}.ts` plug into `OVERLAYS` and `CONTENT` there. Until then /ru/ and /uz/ pages are English apart from the shell section strings.
24. **The header links to /lali/ (designer page), built in wave 2;** it 404s until then.
25. **Segment prefetch 404s: a Windows build bug, not a host one.** `next/dist/export/index.js` builds each segment file name with `convertSegmentPathToStaticExportFilename`, which replaces only `/` with `.`; on Windows `collectSegmentPaths` returns `\` separators, so the export writes `__next.$d$lang/house/__PAGE__.txt` (nested folders) while the client asks for `__next.$d$lang.house.__PAGE__.txt`. Navigation still works (the router falls back to the full `index.txt` payload). Fix: build the deployable `out/` on Linux/macOS (CI), where the names match; no host rewrite is needed then. If `out/` must be built on Windows, a post-build step has to rename every nested `__next.…/…/X.txt` to its dot-joined name. Next's own options do not help: `prefetch={false}` on every link would hide the error by dropping prefetch, and `partialPrefetching` is unsupported with `output: 'export'`.

## Fix round 1 (2026-12-13)
26. **Gold of Bukhara show date: month only.** The house's reel (7 July 2025) and ELLE do not give a show day, and FHCM lists the couture week as 7–10 July 2025, so the site says "Shown in Paris, July 2025". The client should confirm the date (and whether it fell inside the official week) before a day is published.
27. **No runway photographs.** The show pages' "The looks" is an editorial sequence of the house's verified lookbook photographs (lib/media.ts `verified`), not a runway. Runway photographs or video from Paris (2024, 2025) and Tashkent are needed from the client for a real show sequence.
28. **Shipping, returns, opening hours not published.** Rows with unknown values are hidden; one line ("Shipping, returns and opening hours: ask the atelier") sits in the footer and on product pages. Add the rows back when the house supplies the values.
29. **Provisional crafts are hidden.** Products whose craft is inferred (lib/catalog.ts `provisional: true`) no longer show it; the flag stays in data. Confirm crafts with the atelier to show them.
30. **No 1080w HD rendition.** public/img/hd has 800w and 1440w only. On 3x phones the show opening and product gallery deliberately use the 800w file to keep LCP under 2.5 s (about 2x density). scripts/build-hd-images.py should add a 1080w step; then drop the caps in components/shop/sizes.ts and the show page opening.
31. **Lali's portrait and biography** are client content: /lali/ opens on her name only until the house supplies them.
