import Link from 'next/link';
import { Pending } from './Pending';
import { ProductBuy } from './ProductBuy';
import { ProductGallery } from './ProductGallery';
import { ProductTile } from './ProductTile';
import { href, t, type Locale } from '@/lib/i18n';
import { listCollections, listProducts, type Product } from '@/lib/catalog';
import { CRAFT } from '@/lib/data';

// Diptych: left leaf the photographs, right leaf sticky info, a pomegranate fold between (desktop, from 1024px).
export function ProductPage({ product: p, lang }: { product: Product; lang: Locale }) {
  const d = t(lang);
  const s = d.product;
  const col = listCollections().find((c) => c.slug === p.collection);
  const related = listProducts({ collection: p.collection }).filter((x) => x.slug !== p.slug).slice(0, 4);
  const crafts = p.crafts.map((c) => (c.provisional ? s.craftTbc(c.craft) : c.craft));
  // only confirmed crafts are stated as fact
  const madeWith = p.crafts.filter((c) => !c.provisional).map((c) => CRAFT.find((k) => k.title.startsWith(c.craft))).filter((k) => !!k);

  return (
    <>
      <div className="pdp">
        <div className="pdp-leaf">
          {p.images.length ? <ProductGallery images={p.images} label={s.gallery(p.name)} /> : <Pending label={d.pending} block />}
          {/* reserved for the Project 2 loupe */}
          <div data-slot="loupe" hidden />
        </div>
        <div className="pdp-info">
          <h1 className="pdp-name">{p.name}</h1>
          <p className="t-14">
            {col && <><Link href={href(lang, `/collections/${col.slug}/`)}>{col.title}</Link> · </>}{p.line}
          </p>
          {crafts.length > 0 && <p className="t-14">{crafts.join(' · ')}</p>}
          <p className="pdp-note">{p.note}</p>
          {/* shortcut: every price is null today; format p.price here once the commerce API supplies one */}
          <p className="pdp-price">{d.bag.price}</p>
          <ProductBuy product={p} />
          {madeWith.length > 0 && (
            <section className="pdp-sec" aria-labelledby="made-h">
              <h2 id="made-h" className="label">{s.madeWith}</h2>
              {madeWith.map((k) => (
                <p key={k.title} className="t-14"><strong>{k.title}</strong>, {k.sub}. {k.text}</p>
              ))}
            </section>
          )}
          <dl className="pdp-sec pdp-dl t-14">
            <div><dt className="label">{s.shipping}</dt><dd><Pending label={s.detailsTbc} /></dd></div>
            <div><dt className="label">{s.returns}</dt><dd><Pending label={s.detailsTbc} /></dd></div>
          </dl>
        </div>
      </div>
      {related.length > 0 && (
        <section className="wrap related" aria-labelledby="rel-h">
          <h2 id="rel-h">{s.related}</h2>
          <div className="tiles">{related.map((r) => <ProductTile key={r.slug} product={r} lang={lang} />)}</div>
        </section>
      )}
    </>
  );
}
