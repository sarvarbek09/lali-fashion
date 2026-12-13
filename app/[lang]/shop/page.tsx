import type { Metadata } from 'next';
import { ShopListing } from '@/components/ShopListing';
import { alternates, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';

export async function generateMetadata({ params }: PageProps<'/[lang]/shop'>): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  return { title: t(lang).nav.shop, description: section(shop, lang).metaShop, alternates: alternates(lang, '/shop/') };
}

export default async function ShopPage({ params }: PageProps<'/[lang]/shop'>) {
  const lang = (await params).lang as Locale;
  return <ShopListing lang={lang} title={t(lang).shop.all} />;
}
