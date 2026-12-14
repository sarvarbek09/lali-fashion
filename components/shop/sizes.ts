/**
 * The product gallery's <img sizes>, shared with the server-side preload of its first photograph (ProductPage).
 * shortcut: on 3x phones the 66vw step picks the 800w file (about 2x density at full width) to keep mobile LCP under
 * 2.5 s; drop that step once scripts/build-hd-images.py makes a 1080w rendition.
 */
export const GALLERY_SIZES = '(min-width: 1024px) 58vw, (min-resolution: 2.5dppx) 66vw, 100vw';
