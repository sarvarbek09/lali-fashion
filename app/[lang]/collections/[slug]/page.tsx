import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import { ProductTile } from '@/components/ProductTile';
import { listProducts } from '@/lib/catalog';
import { COLLECTIONS, img } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => COLLECTIONS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/collections/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  return c ? { title: c.title, description: `${c.season}. ${c.lede}`, openGraph: { images: [img(c.cover)] } } : {};
}

export default async function CollectionPage({ params }: PageProps<'/[lang]/collections/[slug]'>) {
  const { slug, lang: l } = await params;
  const lang = l as Locale;
  const i = COLLECTIONS.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = COLLECTIONS[i];
  const next = COLLECTIONS[(i + 1) % COLLECTIONS.length];
  const looks = listProducts({ collection: c.slug });

  return (
    <>
      <section className="col-hero">
        <img src={img(c.cover)} alt={`${c.title}, ${c.season}`} />
        <div className="col-hero-copy wrap">
          <p className="eyebrow">{c.season} · {c.place}</p>
          <h1>{c.title}</h1>
        </div>
      </section>

      <section className="col-intro wrap">
        <p>{c.lede}</p>
        <div>{c.body.map((b) => <p key={b}>{b}</p>)}</div>
      </section>

      <section className="col-grid wrap" aria-label={`${c.title} photographs`}>
        {c.images.slice(1).map((s, k) => (
          <img key={s} src={img(s)} alt={`${c.title}, look ${k + 2}`} loading="lazy" />
        ))}
      </section>

      {looks.length > 0 && (
        <section className="wrap col-shop" aria-labelledby="cs-h">
          <h2 id="cs-h" className="eyebrow">Pieces from {c.title}</h2>
          <div className="tiles">{looks.map((p) => <ProductTile key={p.slug} product={p} lang={lang} />)}</div>
        </section>
      )}

      <Link href={href(lang, `/collections/${next.slug}/`)} className="col-next">
        <img src={img(next.cover)} alt="" loading="lazy" />
        <span className="eyebrow">Next collection</span>
        <span className="col-next-t">{next.title}</span>
      </Link>
    </>
  );
}
