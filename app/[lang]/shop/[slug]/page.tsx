import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import { Card } from '@/components/Shop';
import { AddToBag } from '@/components/AddToBag';
import { getProduct } from '@/lib/catalog';
import { HOUSE, LOOKS, byCollection, img } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => LOOKS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/shop/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const l = LOOKS.find((x) => x.slug === slug);
  return l ? { title: l.name, description: l.note, openGraph: { images: [img(l.images[0])] } } : {};
}

export default async function Product({ params }: PageProps<'/[lang]/shop/[slug]'>) {
  const { slug, lang: lg } = await params;
  const lang = lg as Locale;
  const l = LOOKS.find((x) => x.slug === slug);
  if (!l) notFound();
  const c = byCollection(l.collection);
  const pics = [...l.images, ...c.images.filter((s) => !l.images.includes(s))].slice(0, 4);
  const related = LOOKS.filter((x) => x.collection === l.collection && x.slug !== l.slug).slice(0, 4);

  return (
    <>
      <div className="pd wrap">
        <div className="pd-pics">
          {pics.map((s, k) => (
            <figure key={s} className="pd-pic">
              <img src={img(s)} alt={k < l.images.length ? `${l.name}, view ${k + 1}` : `${c.title}, from the same collection`} loading={k ? 'lazy' : 'eager'} />
            </figure>
          ))}
        </div>
        <div className="pd-info">
          <p className="eyebrow"><Link href={href(lang, `/collections/${c.slug}/`)}>{c.title}</Link> · {l.line}</p>
          <h1 className="pd-h">{l.name}</h1>
          <p className="pd-note">{l.note}</p>
          <dl className="pd-facts">
            <div><dt>Price</dt><dd>On request</dd></div>
            <div><dt>Collection</dt><dd>{c.season}</dd></div>
          </dl>
          <AddToBag product={getProduct(l.slug)!} size={null} />
          <p className="muted small">Or ask straight away: <a className="u" href={HOUSE.dm} target="_blank" rel="noopener">message LALI on Instagram</a>, or visit the boutique on Nukus street.</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="wrap related" aria-labelledby="rel-h">
          <h2 id="rel-h" className="eyebrow">More from {c.title}</h2>
          <div className="grid-shop">{related.map((r, k) => <Card key={r.slug} l={r} i={k} lang={lang} />)}</div>
        </section>
      )}
    </>
  );
}
