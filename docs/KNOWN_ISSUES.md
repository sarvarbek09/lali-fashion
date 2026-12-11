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
14. Site metadata says "worldwide shipping": no source for this in lib/data.ts. Confirm or remove.
15. Product pages show Shipping and Returns as pending ("Details to follow from the atelier") until the policies in 2 are supplied.
