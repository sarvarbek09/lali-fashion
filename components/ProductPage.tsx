import Link from 'next/link';
import { preload } from 'react-dom';
import { Pending } from './Pending';
import { ProductBuy } from './ProductBuy';
import { ProductGallery } from './ProductGallery';
import { ProductTile } from './ProductTile';
import { Lens } from './shop/Lens';
import { collectionOf, craftEntry, lineLabel, localProduct, pics } from './shop/view';
import { GALLERY_SIZES } from './shop/sizes';
import { href, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import { listProducts, type Product } from '@/lib/catalog';
import { img } from '@/lib/data';
import './shop/shop.css';

const LOUPE: Record<Locale, string> = { en: 'Hold the pointer over a photograph to see the stitch', ru: 'Наведите на фото, чтобы рассмотреть шов', uz: 'Chokni ko‘rish uchun suratga olib boring' };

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
  // only crafts the house has confirmed are shown; provisional ones keep their flag in lib/catalog.ts but stay off the page
  const confirmed = p.crafts.filter((c) => !c.provisional);
  const crafts = confirmed.map((c) => craftEntry(c.craft, lang)?.title ?? c.craft);
  const madeWith = confirmed.map((c) => craftEntry(c.craft, lang)).filter((k) => !!k);
  // the first photograph is the LCP: start it from <head>, with the gallery's own srcset/sizes
  const first = photos[0];
  if (first) preload(first.src, { as: 'image', imageSrcSet: first.srcSet, imageSizes: first.srcSet && GALLERY_SIZES, fetchPriority: 'high' });

  return (
    <div className="pv">
      <div className="pv-main">
        <div className="pv-leaf">
          {photos.length ? <ProductGallery pics={photos} label={ps.gallery(p.name)} name={p.name} morph={`piece-${p.slug}`} /> : <Pending label={d.pending} block />}
          {/* the loupe: hold the pointer over a photograph to read the stitch */}
          <Lens scope=".pg-strip" />
        </div>
        <div className="pdp-info">
          {col && <p className="pv-col"><Link href={href(lang, `/collections/${col.slug}/`)}>{col.title}</Link></p>}
          <h1 className="pv-name">{p.name}</h1>
          <p className="pv-hint" aria-hidden="true">{LOUPE[lang]}</p>
          <p className="pv-line">{lineLabel(p.line, lang)}</p>
          <p className="pv-note">{p.note}</p>
          {/* shortcut: every price is null today; format the commerce API's price here once it supplies one */}
          <p className="pv-price">{d.bag.price}</p>
          <ProductBuy product={p} />
          <p className="pv-how">{s.howItWorks}</p>
          {crafts.length > 0 && <dl className="pv-dl"><div><dt>{s.crafts}</dt><dd>{crafts.map((c) => <span key={c}>{c}</span>)}</dd></div></dl>}
          {/* shipping and returns are not published yet: one quiet line instead of empty rows */}
          <p className="pv-ask">{d.footer.shipping}</p>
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
