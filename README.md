# LALI — website

Next.js 16 (App Router, static export), GSAP + ScrollTrigger, Lenis, Three.js and a raw WebGL hero shader.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

Deploy `out/` to any static host, or push the repo to Vercel (it detects Next.js). Before launch set the real domain so share images get absolute URLs:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.uz npm run build
```

## Pages

| Route | What it is |
|---|---|
| `/` | Preloader, zardozi WebGL hero (3 campaigns, stitched in gold, pointer lifts the thread), scroll-velocity marquee, collection index with a WebGL hover image, scrubbed quote, pinned horizontal lookbook, crafts, shows |
| `/collections/` + 6 collection pages | Editorial grids with parallax, pieces from the collection, "next collection" transition |
| `/shop/` + 41 piece pages | Filter by line, enquiry list (saved in the browser), send by email or Instagram; prices on request |
| `/archive/` | Endless drag wall of 121 photographs with inertia and lightbox |
| `/house/`, `/visit/` | About, crafts, timeline, press; address and contacts |

## Content

All text and photos live in `lib/data.ts` and `public/img/`. Photographs come from @lalifashion and were captured at screen size (about 500 px wide for most, 1000–1100 px for the hero set). Replace them with the original files from the shoot, keeping the same file names, for sharper images.

To change a price policy, product names or collections, edit `lib/data.ts` only.
