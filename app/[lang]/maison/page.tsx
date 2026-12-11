import type { Metadata } from 'next';
import { Jost, Prata } from 'next/font/google';
import Maison from '@/components/maison/Maison';
import { listCollections, listProducts } from '@/lib/catalog';
import { href, type Locale } from '@/lib/i18n';

// Spike page. Prata (Didone) and Jost both ship Latin and Cyrillic; Uzbek o‘ g‘ use U+2018, inside the latin subset.
const display = Prata({ weight: '400', subsets: ['latin', 'cyrillic'], variable: '--m-display', display: 'swap' });
const sans = Jost({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--m-sans', display: 'swap' });

export const metadata: Metadata = { title: 'The Gold of Bukhara', description: 'LALI Couture Fall–Winter 2025/26, shown in Paris during Haute Couture Week, 6 July 2025.' };

export default async function MaisonPage({ params }: PageProps<'/[lang]/maison'>) {
  const lang = (await params).lang as Locale;
  const col = listCollections().find((c) => c.title === 'The Gold of Bukhara');
  const pieces = col
    ? listProducts({ collection: col.slug }).map((p) => ({ name: p.name, line: p.line, href: href(lang, `/shop/${p.slug}/`), img: p.images[0]?.src ?? null }))
    : [];
  return <Maison className={`${display.variable} ${sans.variable}`} pieces={pieces} />;
}
