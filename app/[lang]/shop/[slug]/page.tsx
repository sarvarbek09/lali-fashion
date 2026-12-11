import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductPage } from '@/components/ProductPage';
import { ShopListing } from '@/components/ShopListing';
import { alternates, t, type Locale } from '@/lib/i18n';
import { getProduct, listProducts, type Gender } from '@/lib/catalog';

// One segment serves both the category listings and the product pages (a product slug never equals a category, see lib tests).
const CATEGORIES = { women: 'women', men: 'men', accessories: 'unisex' } as const satisfies Record<string, Gender>;
type Category = keyof typeof CATEGORIES;
const isCategory = (s: string): s is Category => Object.hasOwn(CATEGORIES, s);

export const dynamicParams = false;
export const generateStaticParams = () => [...Object.keys(CATEGORIES), ...listProducts().map((p) => p.slug)].map((slug) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/shop/[slug]'>): Promise<Metadata> {
  const { slug, lang: lg } = await params;
  const lang = lg as Locale;
  const alt = alternates(lang, `/shop/${slug}/`);
  if (isCategory(slug)) {
    const title = t(lang).nav[slug];
    return { title, description: `${title} by LALI. Add pieces to a list and ask the atelier for price, sizes and availability.`, alternates: alt };
  }
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.note, openGraph: { images: p.images.slice(0, 1).map((i) => i.src) }, alternates: alt } : {};
}

export default async function ShopSlug({ params }: PageProps<'/[lang]/shop/[slug]'>) {
  const { slug, lang: lg } = await params;
  const lang = lg as Locale;
  if (isCategory(slug)) return <ShopListing lang={lang} title={t(lang).nav[slug]} gender={CATEGORIES[slug]} />;
  const p = getProduct(slug);
  if (!p) notFound();
  return <ProductPage product={p} lang={lang} />;
}
