import Link from 'next/link';
import { Pending } from './Pending';
import { ProductBuy } from './ProductBuy';
import { ProductGallery } from './ProductGallery';
import { ProductTile } from './ProductTile';
import { collectionOf, craftEntry, lineLabel, localProduct, pics } from './shop/view';
import { href, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import { listProducts, type Product } from '@/lib/catalog';
import { img } from '@/lib/data';
import './shop/shop.css';

// Gallery wall on the left, a fixed selection rail on the right (desktop, from 1024px); then the crafts the piece
// is made with and the other pieces of its show. Mobile: photographs as a swipe strip, the rail below, sticky Add bar.
export function ProductPage({ product, lang }: { product: Product; lang: Locale }) {
  const d = t(lang);
  const ps = d.product;
  const s = section(shop, lang);
  const p = localProduct(product, lang);
  const photos = pics(product, lang);
  const col = collectionOf(p.collection, lang);
  const related = listProducts({ collection: p.collection }).filter((x) => x.slug !== p.slug).slice(0, 4);
  // provisional crafts are named as "to be confirmed"; only confirmed crafts are stated as fact under "Made with"
  const crafts = p.crafts.map((c) => (c.provisional ? ps.craftTbc(c.craft) : craftEntry(c.craft, lang)?.title ?? c.craft));
  const madeWith = p.crafts.filter((c) => !c.provisional).map((c) => craftEntry(c.craft, lang)).filter((k) => !!k);

  return (
    <div className="pv">
      <div className="pv-main">
        <div className="pv-leaf">
          {photos.length ? <ProductGallery pics={photos} label={ps.gallery(p.name)} name={p.name} morph={`piece-${p.slug}`} /> : <Pending label={d.pending} block />}
          {/* reserved for the Project 2 loupe */}
          <div data-slot="loupe" hidden />
        </div>
        <div className="pdp-info">
          {col && <p className="pv-col"><Link href={href(lang, `/collections/${col.slug}/`)}>{col.title}</Link></p>}
          <h1 className="pv-name">{p.name}</h1>
          <p className="pv-line">{lineLabel(p.line, lang)}</p>
          <p className="pv-note">{p.note}</p>
          {/* shortcut: every price is null today; format the commerce API's price here once it supplies one */}
          <p className="pv-price">{d.bag.price}</p>
          <ProductBuy product={p} />
          <p className="pv-how">{s.howItWorks}</p>
          <dl className="pv-dl">
            {crafts.length > 0 && <div><dt>{s.crafts}</dt><dd>{crafts.map((c) => <span key={c}>{c}</span>)}</dd></div>}
            <div><dt>{ps.shipping}</dt><dd><Pending label={ps.detailsTbc} /></dd></div>
            <div><dt>{ps.returns}</dt><dd><Pending label={ps.detailsTbc} /></dd></div>
          </dl>
        </div>
      </div>

      {madeWith.length > 0 && (
        <section className="pv-made" aria-labelledby="made-h">
          <h2 id="made-h">{ps.madeWith}</h2>
          {madeWith.map((k) => (
            <article key={k.title} className="pv-craft">
              <img src={img(k.img)} alt="" width={501} height={672} loading="lazy" />
              <div>
                <h3>{k.title}</h3>
                <p className="pv-craft-sub">{k.sub}</p>
                <p>{k.text}</p>
              </div>
            </article>
          ))}
        </section>
      )}

      {related.length > 0 && (
        <section className="related" aria-labelledby="rel-h">
          <div className="related-head">
            <h2 id="rel-h">{ps.related}</h2>
            {col && <Link href={href(lang, `/collections/${col.slug}/`)}>{s.showPage}</Link>}
          </div>
          <div className="tiles wall">{related.map((r) => <ProductTile key={r.slug} product={r} lang={lang} />)}</div>
        </section>
      )}
    </div>
  );
}
