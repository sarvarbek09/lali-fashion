import type { Metadata } from 'next';
import Maison from '@/components/maison/Maison';
import { listCollections, listProducts } from '@/lib/catalog';
import { href, type Locale, alternates } from '@/lib/i18n';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/maison'>): Promise<Metadata> => ({
  title: 'The Gold of Bukhara', description: 'LALI Couture Fall–Winter 2025/26, shown in Paris during Haute Couture Week, 6 July 2025.',
  alternates: alternates((await params).lang as Locale, '/maison/'),
});

export default async function MaisonPage({ params }: PageProps<'/[lang]/maison'>) {
  const lang = (await params).lang as Locale;
  const col = listCollections().find((c) => c.title === 'The Gold of Bukhara');
  const pieces = col
    ? listProducts({ collection: col.slug }).map((p) => ({ name: p.name, line: p.line, href: href(lang, `/shop/${p.slug}/`), img: p.images[0]?.src ?? null }))
    : [];
  return <Maison className="" pieces={pieces} lang={lang} />;
}
