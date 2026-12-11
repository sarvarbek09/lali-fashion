import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import { AddToBag } from './AddToBag';
import { ProductTile } from './ProductTile';
import { listProducts, type Product } from '@/lib/catalog';
import { HOUSE, byCollection, img } from '@/lib/data';

// Interim product page, moved from the route unchanged; Task 7 rebuilds it as the diptych.
export function ProductPage({ product: l, lang }: { product: Product; lang: Locale }) {
  const c = byCollection(l.collection);
  const own = l.images.map((i) => i.src);
  const pics = [...own, ...c.images.map(img).filter((s) => !own.includes(s))].slice(0, 4);
  const related = listProducts({ collection: l.collection }).filter((x) => x.slug !== l.slug).slice(0, 4);

  return (
    <>
      <div className="pd wrap">
        <div className="pd-pics">
          {pics.map((s, k) => (
            <figure key={s} className="pd-pic">
              <img src={s} alt={k < own.length ? `${l.name}, view ${k + 1}` : `${c.title}, from the same collection`} loading={k ? 'lazy' : 'eager'} />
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
          <AddToBag product={l} size={null} />
          <p className="muted small">Or ask straight away: <a className="u" href={HOUSE.dm} target="_blank" rel="noopener">message LALI on Instagram</a>, or visit the boutique on Nukus street.</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="wrap related" aria-labelledby="rel-h">
          <h2 id="rel-h" className="eyebrow">More from {c.title}</h2>
          <div className="tiles">{related.map((r) => <ProductTile key={r.slug} product={r} lang={lang} />)}</div>
        </section>
      )}
    </>
  );
}
