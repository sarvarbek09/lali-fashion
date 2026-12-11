import localFont from 'next/font/local';

// Archivo is the store's voice; Bodoni Moda italic is reserved for story lines.
const serif = localFont({
  src: [
    { path: './fonts/bodoni-moda-latin-standard-normal.woff2', style: 'normal' },
    { path: './fonts/bodoni-moda-latin-standard-italic.woff2', style: 'italic' },
  ],
  weight: '400 900',
  variable: '--serif',
  display: 'swap',
});
const sans = localFont({ src: './fonts/archivo-latin-standard-normal.woff2', weight: '100 900', variable: '--sans', display: 'swap' });

export const fontVars = `${serif.variable} ${sans.variable}`;
