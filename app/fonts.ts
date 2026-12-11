import { Jost, Prata } from 'next/font/google';

// Prata (Didone) is the house's display voice (latin + cyrillic; it ships no latin-ext); Jost carries body and UI
// (Uzbek o‘ g‘ use U+2018, inside the latin subset).
const display = Prata({ weight: '400', subsets: ['latin', 'cyrillic'], variable: '--display', display: 'swap' });
const sans = Jost({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--sans', display: 'swap' });

export const fontVars = `${display.variable} ${sans.variable}`;
