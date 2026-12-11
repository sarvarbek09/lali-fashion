import type { Metadata } from 'next';
import { ShopListing } from '@/components/ShopListing';
import { t, type Locale, alternates } from '@/lib/i18n';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/shop'>): Promise<Metadata> => ({
  title: 'Shop', description: 'Couture, ready-to-wear, menswear and accessories by LALI. Add pieces to a list and ask the atelier for price, sizes and availability.',
  alternates: alternates((await params).lang as Locale, '/shop/'),
});

export default async function ShopPage({ params }: PageProps<'/[lang]/shop'>) {
  const lang = (await params).lang as Locale;
  return <ShopListing lang={lang} title={t(lang).shop.all} />;
}
