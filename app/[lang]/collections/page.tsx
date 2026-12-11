import type { Metadata } from 'next';
import Link from 'next/link';
import { href, t, type Locale, alternates } from '@/lib/i18n';
import { listCollections, listProducts } from '@/lib/catalog';
import { img } from '@/lib/data';
import { Morph } from '@/components/motion/PageTransition';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/collections'>): Promise<Metadata> => ({
  title: 'Collections', description: 'LALI collections, from the Gold of Bukhara couture shown in Paris to Melancholia and Spring–Summer 2026.',
  alternates: alternates((await params).lang as Locale, '/collections/'),
});

// Ledger of collections. Desktop: one image frame on the right shows the hovered/focused row (CSS crossfade, first row by default).
// Below 1024px the same image is the row's thumbnail.
export default async function Collections({ params }: PageProps<'/[lang]/collections'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang);
  return (
    <div className="wrap page">
      <h1>{s.collections.title}</h1>
      <ul className="cx">
        {listCollections().map((c, i) => (
          <li key={c.slug} className="cx-row">
            <Link href={href(lang, `/collections/${c.slug}/`)}>
              <Morph name={`col-${c.slug}`}><img src={img(c.cover)} alt="" width={400} height={500} loading={i === 0 ? 'eager' : 'lazy'} /></Morph>
              <span className="cx-title">{c.title}</span>
              <span className="cx-meta t-14">{c.season} · {c.place}</span>
              <span className="cx-n t-14">{s.shop.shown(listProducts({ collection: c.slug }).length)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
