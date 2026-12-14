import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import BagProvider from '@/components/Shell';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/motion/SmoothScroll';
import SiteMotion from '@/components/motion/SiteMotion';
import { HTML_LANG, LOCALES, isLocale } from '@/lib/i18n';
import { fontVars } from '../fonts';
import '../globals.css';

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

// shortcut: set NEXT_PUBLIC_SITE_URL to the real domain before launch, so share images get absolute URLs
const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'LALI — Uzbek couture, embroidered by hand', template: '%s — LALI' },
  description: 'LALI Fashion House, Tashkent. Couture and ready-to-wear by Lali Fazilova, with Bukhara gold embroidery, ikat and suzani. Boutique on Nukus street.',
  openGraph: { type: 'website', siteName: 'LALI', images: ['/img/hero-two.webp'] },
  icons: { icon: '/favicon.svg' },
};
export const viewport: Viewport = { themeColor: '#080706' };

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={HTML_LANG[lang]} className={fontVars}>
      <body>
        <BagProvider lang={lang} nav={<Header lang={lang} />}>
          <main id="main">{children}</main>
          <Footer lang={lang} />
        </BagProvider>
        <SmoothScroll />
        <SiteMotion />
      </body>
    </html>
  );
}
