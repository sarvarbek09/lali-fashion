import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { alternates, href, t, type Locale } from '@/lib/i18n';
import { Spread } from '@/components/Spread';
import { ProductTile } from '@/components/ProductTile';
import { listCollections, listProducts } from '@/lib/catalog';
import { img } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => listCollections().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/collections/[slug]'>): Promise<Metadata> {
  const { slug, lang } = await params;
  const c = listCollections().find((x) => x.slug === slug);
  return c ? { title: c.title, description: `${c.season}. ${c.lede}`, openGraph: { images: [img(c.cover)] }, alternates: alternates(lang as Locale, `/collections/${slug}/`) } : {};
}

export default async function CollectionPage({ params }: PageProps<'/[lang]/collections/[slug]'>) {
  const { slug, lang: l } = await params;
  const lang = l as Locale;
  const s = t(lang).collections;
  const all = listCollections();
  const i = all.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = all[i];
  const next = all[(i + 1) % all.length];
  const pieces = listProducts({ collection: c.slug });

  return (
    <>
      <Spread kind="collection" id="col-title" level={1} morph={`col-${c.slug}`} title={c.title} meta={`${c.season} · ${c.place}`} line={c.lede}
        image={{ src: img(c.cover), alt: s.photo(c.title, 1) }} eager>
        <div className="col-body">{c.body.map((b) => <p key={b}>{b}</p>)}</div>
      </Spread>

      {/* rhythm: two 4:5 pairs, then one full-width frame (CSS nth-child); no parallax */}
      <section className="wrap col-photos" aria-label={s.photos(c.title)}>
        {c.images.filter((x) => x !== c.cover).map((x, k) => (
          <img key={x} src={img(x)} alt={s.photo(c.title, k + 2)} width={800} height={1000} loading="lazy" />
        ))}
      </section>

      {pieces.length > 0 && (
        <section className="wrap col-pieces" aria-labelledby="cp-h">
          <h2 id="cp-h" className="t-20">{s.pieces(c.title)}</h2>
          <div className="tiles">{pieces.map((p, k) => <ProductTile key={p.slug} product={p} lang={lang} index={k + 4} />)}</div>
        </section>
      )}

      <Link href={href(lang, `/collections/${next.slug}/`)} className="wrap col-next">
        <span className="label">{s.next}</span>
        <span className="t-40">{next.title}</span>
      </Link>
    </>
  );
}
