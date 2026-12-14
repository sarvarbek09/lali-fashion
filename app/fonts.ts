import { Cormorant, Inter_Tight } from 'next/font/google';

// Cormorant: sculptural high-contrast serif for the couture voice, with true italics for editorial emphasis.
// Inter Tight: crisp, architectural neo-grotesk for UI, labels, and reading copy. Both carry latin-ext (Uzbek o‘ g‘) and cyrillic.
const display = Cormorant({
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--display',
  display: 'swap',
});

const sans = Inter_Tight({
  weight: ['300', '400', '500', '600'],
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--sans',
  display: 'swap',
});

export const fontVars = `${display.variable} ${sans.variable}`;
