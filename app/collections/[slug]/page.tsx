import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/TLink';
import { Parallax, Reveal } from '@/components/Motion';
import { Card } from '@/components/Shop';
import { COLLECTIONS, LOOKS, img } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => COLLECTIONS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<'/collections/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  return c ? { title: c.title, description: `${c.season}. ${c.lede}`, openGraph: { images: [img(c.cover)] } } : {};
}

// editorial rhythm: one wide frame, then pairs of tall and short frames, offset
const SHAPES = ['wide', 'tall', 'short', 'short', 'tall', 'mid', 'mid'];

export default async function CollectionPage({ params }: PageProps<'/collections/[slug]'>) {
  const { slug } = await params;
  const i = COLLECTIONS.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = COLLECTIONS[i];
  const next = COLLECTIONS[(i + 1) % COLLECTIONS.length];
  const looks = LOOKS.filter((l) => l.collection === c.slug);

  return (
    <>
      <section className="col-hero">
        <Parallax src={img(c.cover)} alt={`${c.title}, ${c.season}`} className="col-hero-pic" amount={16} eager />
        <div className="col-hero-copy wrap">
          <p className="eyebrow">{c.season} · {c.place}</p>
          <Reveal as="h1" text={c.title} className="col-h" />
        </div>
      </section>

      <section className="col-intro wrap">
        <Reveal text={c.lede} className="display" />
        <div>{c.body.map((b) => <p key={b}>{b}</p>)}</div>
      </section>

      <section className="col-grid wrap" aria-label={`${c.title} photographs`}>
        {c.images.slice(1).map((s, k) => (
          <Parallax key={s} src={img(s)} alt={`${c.title}, look ${k + 2}`} className={`cg cg-${SHAPES[k % SHAPES.length]}`} amount={10} />
        ))}
      </section>

      {looks.length > 0 && (
        <section className="wrap col-shop" aria-labelledby="cs-h">
          <h2 id="cs-h" className="eyebrow">Pieces from {c.title}</h2>
          <div className="grid-shop">{looks.map((l, k) => <Card key={l.slug} l={l} i={k} />)}</div>
        </section>
      )}

      <TLink href={`/collections/${next.slug}/`} className="col-next" data-cursor="Next">
        <img src={img(next.cover)} alt="" loading="lazy" />
        <span className="eyebrow">Next collection</span>
        <span className="col-next-t">{next.title}</span>
      </TLink>
    </>
  );
}
