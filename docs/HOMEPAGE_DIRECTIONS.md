# Homepage directions — for approval

Status: proposal, 2026-12-11. Nothing here is built.

## What the material tells us

From the 127 photographs in public/img and the facts in lib/data.ts:

- **The value is in the hand.** Zardozi, ikat, suzani. A LALI coat is worth what it is because of months of gold-thread work. The site has to let people *see* that, up close, or the price will not make sense.
- **The photography is editorial and saturated:** emerald, fuchsia, coral, ruby on location (Paris squares, Tashkent colonnades, carved wood, chequered floors). It is not packshot photography. Ivory as the main surface suits it: these images fight with black around them and sit well on warm paper.
- **The house thinks in pairs.** "Two Heroines" (SS26) is one collection told through two women; the chapan opens in two panels; Couture and ready-to-wear sit side by side; Tashkent and Paris.
- **The catalogue is small** (41 identified pieces, 6 collections). A store of this size should feel curated, not like a marketplace grid.
- **Assets are thin:** most images are ~500 px wide. Any direction that puts one image full-screen needs the originals.

## References studied (patterns, not layouts to copy)

- Text-led catalogues (SSENSE, Our Legacy): product names as type, fast scanning, small images. Lesson: typography can sell.
- Quiet product-first houses (The Row, Toteme, Khaite): ivory space, one product per view, slow pace. Lesson: restraint reads as price.
- Craft storytellers (Loewe, Bottega Veneta, Dries Van Noten): process, material close-ups, makers. Lesson: craft content next to product lifts both.
- Heritage-modern labels (Wales Bonner, Marine Serre): cultural material treated as contemporary, not folkloric. Lesson: avoid souvenir/ethnic clichés; no ornament wallpaper.

## Shared across all three

Palette as approved (ivory-led, ink for type and night sections, pomegranate for the brand mark, active states, the bag, and one editorial moment per page). Bag, search, account and language are always one tap away. Every image has an accessible name. Every motion has a reduced-motion state. No price is shown until the business supplies one.

---

## A. The Atelier Ledger — catalogue-first

**Idea.** A couture house keeps an order book: each piece, its collection, its craft, its status. The homepage *is* that book. Type does the work; images answer it.

```
DESKTOP
┌──────────────────────────────────────────────────────────────┐
│ LALI   Women  Men  Accessories  Collections   ⌕  uz ru en  Bag 2 │
├───────────────────────────────┬──────────────────────────────┤
│ Now — The Gold of Bukhara     │                              │
│ ───────────────────────────── │        [ image of the        │
│ 01 Green silk coat   Couture  │          row under the       │
│ 02 Pink silk coat    Couture  │          cursor, 4:5 ]       │
│ 03 Ruby velvet ...   Couture ▸│                              │
│    S  M  L   · Add to bag     │                              │
│ 04 Saffron dress     Couture  │  zardozi · 4 months · Bukhara│
│ ...                           │                              │
└───────────────────────────────┴──────────────────────────────┘
then: crafts as a glossary · collections as a dated index · visit
```

- **Navigation:** flat top bar, categories visible, no hamburger on desktop.
- **Hero:** the current collection as a numbered list (60%) with one sticky image (40%). Hovering a row swaps the image; clicking a row opens sizes inline.
- **Products:** rows, not cards. Name, line, craft, availability. Add to bag without leaving the page.
- **Mobile:** the list becomes rows with a 56 px thumbnail; tapping a row unfolds image + sizes in place. Bag button fixed bottom-right.
- **Motion / 3D:** almost none. An image crossfade. No WebGL.

**Strengths:** fastest path to buying; honest about a small catalogue; works with today's 500 px images; cheapest to build and to keep fast.
**Weaknesses:** least cinematic; the embroidery is shown small; risks reading as a well-made catalogue rather than a house with a point of view.

---

## B. The Loupe — detail-first

**Idea.** LALI's difference is visible only at 10 cm. The homepage is built around magnification: every garment can be looked into.

```
DESKTOP
┌──────────────────────────────────────────────────────────────┐
│ LALI                                        Shop  ⌕  Bag 2   │
│                                                              │
│   ┌──────────────┐        ╭────╮                             │
│   │  full-length │        │ ✸✸ │ ← loupe follows cursor:     │
│   │  coat on     │        ╰────╯   macro of the gold thread, │
│   │  stone       │                 lit by a light that       │
│   │              │   Green silk coat                         │
│   └──────────────┘   Zardozi, gulbur masters · View piece →  │
│        │                                                     │
│        │ ← one bronze "seam" line runs down the whole page;  │
│   ┌────┤   pieces hang off it at different sizes and offsets │
│   │    │            ┌───────┐                                │
│   └────┘            │       │  ┌──┐                          │
└──────────────────────────────────────────────────────────────┘
```

- **Navigation:** minimal top bar; a full-screen menu split Women / Men / Accessories / Collections with one image per column.
- **Hero:** one garment on Warm Stone, off-centre. A loupe reveals the macro photograph of the same garment; a WebGL shader adds thread relief from a normal map so the gold catches light as you move. This is the one 3D feature, and its purpose is selling craft.
- **Products:** an asymmetric vertical rhythm along the seam line; each piece shows a detail inset of its embroidery.
- **Mobile:** the loupe becomes press-and-hold (or a "Look closer" button opening a zoomable detail sheet). The seam becomes the left margin. Static image if WebGL fails or reduced motion is on.

**Strengths:** unmistakably LALI; ties the price to the craft; 3D with a real reason; strongest award potential.
**Weaknesses:** blocked by assets — needs original high-res photos plus a macro shot per hero piece; the asymmetric layout needs careful curation each season; slower path to the grid of everything.

---

## C. The Diptych — story beside shop

**Idea.** Taken from the house's own habit of pairs: the chapan's two panels, "Two Heroines". The homepage is two leaves side by side. The left leaf tells the story; the right leaf always holds the pieces from that story, ready to buy.

```
DESKTOP
┌──────────────────────────────────────────────────────────────┐
│ LALI  Women Men Accessories Collections   ⌕  uz ru en  Bag 2 │
├──────────────────────────────┬───────────────────────────────┤
│ INK / campaign leaf           │ IVORY / shop leaf             │
│                               │                               │
│  [ Paris, 6 July 2025 —       │  Green silk coat    ○ ○ ○     │
│    The Gold of Bukhara ]      │  [image]  S M L   Add to bag  │
│                               │                               │
│  "LAL means ruby…"            │  Pink silk coat               │
│                               │  [image]  S M L   Add to bag  │
│  scrolls slower ─────────▶    │  ◀──────── scrolls normally   │
├──────────────────────────────┴───────────────────────────────┤
│ the fold line between leaves is a thin pomegranate rule;     │
│ when a new story starts, the left leaf turns like a page     │
└──────────────────────────────────────────────────────────────┘
then: crafts (one leaf each: process | pieces made with it) · visit
```

- **Navigation:** flat top bar on ivory, categories visible. Search opens as a full-width ledger of results (borrowing A).
- **Hero:** the first spread. Left: the campaign image and one line of fact. Right: the first three pieces from that campaign, already shoppable. No "Shop now" button needed; the shop is already there.
- **Products:** within each story the right leaf is a short, vertical product list (image, name, sizes, add). The full grid lives on /shop.
- **Motion:** the leaves scroll at different rates; a page-turn transition between stories (GSAP, CSS 3D transform, not WebGL). The loupe from B lives on the product page, where detail sells.
- **Mobile:** one column. Each story = a full-height campaign image, then a horizontal strip of its pieces with "Add" on each card; a sticky "Shop this story (3)" pill opens a bottom sheet. No parallax on mobile.

**Strengths:** solves the brief's central tension (editorial + commerce) on every screen; every campaign image leads to a purchase; uses the existing photography well at half width; the page-turn is a signature without heavy 3D.
**Weaknesses:** split screens exist elsewhere, so the details (fold line, page turn, LALI type) must carry the originality; scroll sync needs care on tablets; needs enough pieces per story (some collections have 2–3).

---

## Recommendation: C, with B's loupe on the product page

C is the only one where the homepage does the brand's storytelling and the selling at the same time, which is exactly what the brief asks for. It comes from LALI's own logic (pairs, the chapan), works with today's images, and degrades cleanly to a simple, fast mobile page. B's loupe is the strongest craft idea, but on the homepage it is a single image; on the product page it shows the thing a customer is paying for, and it can wait until macro photographs exist. A's ledger becomes the search results and the mobile size list.

Needed before build: the catalogue data and original photographs listed in docs/KNOWN_ISSUES.md.
