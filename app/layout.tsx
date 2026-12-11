import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import Shell from '@/components/Shell';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';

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

// shortcut: set NEXT_PUBLIC_SITE_URL to the real domain before launch, so share images get absolute URLs
const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'LALI — Uzbek couture, embroidered by hand', template: '%s — LALI' },
  description: 'LALI Fashion House, Tashkent. Couture and ready-to-wear by Lali Fazylova, with Bukhara gold embroidery, ikat and suzani. Boutique on Nukus street; worldwide shipping.',
  openGraph: { type: 'website', siteName: 'LALI', images: ['/img/hero-two.webp'] },
  icons: { icon: '/favicon.svg' },
};
export const viewport: Viewport = { themeColor: '#0f0b0a' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Shell nav={<Nav />}>
          <main id="main">{children}</main>
          <Footer />
        </Shell>
      </body>
    </html>
  );
}
