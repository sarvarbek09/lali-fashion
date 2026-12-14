import { Suspense } from 'react';
import Link from 'next/link';
import { FilterView, ShopFilters } from './ShopFilters';
import { collectionOf, localProduct, pics } from './shop/view';
import { href, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import { listCollections, listProducts, type Gender } from '@/lib/catalog';
import './shop/shop.css';

// Editorial couture salon: atmospheric category opening stage + asymmetric lookbook wall + atelier ordering note.
export function ShopListing({ lang, title, gender }: { lang: Locale; title: string; gender?: Gender }) {
  const cols = listCollections();
  const rank = (slug: string) => cols.findIndex((c) => c.slug === slug);
  const products = listProducts({ gender }).sort((a, b) => rank(a.collection) - rank(b.collection));
  const props = { products, collections: cols.map((c) => ({ value: c.slug, label: collectionOf(c.slug, lang)?.title ?? c.title })), lang };

  const lead = products.find((p) => pics(p, lang)[0]?.big) ?? products[0];
  const leadLocal = lead ? localProduct(lead, lang) : null;
  const leadPic = lead ? pics(lead, lang)[0] : null;
  const leadCol = lead ? collectionOf(lead.collection, lang) : null;

  return (
    <div className="salon">
      <header className="salon-stage">
        <div className="salon-stage-copy">
          <p className="salon-kicker">
            <span>LALI</span>
            <span aria-hidden="true">·</span>
            <span>{section(shop, lang).pieces(products.length)}</span>
          </p>
          <h1 className="salon-title">{title}</h1>
          <p className="salon-lede">{t(lang).shop.note}</p>
        </div>

        {lead && leadLocal && leadPic && (
          <Link href={href(lang, `/shop/${lead.slug}/`)} className="salon-stage-lead">
            <figure className="salon-lead-frame" data-parallax>
              <img
                src={leadPic.src}
                srcSet={leadPic.srcSet}
                sizes="(min-width: 1024px) 38vw, 100vw"
                alt={leadLocal.name}
                width={leadPic.w}
                height={leadPic.h}
                fetchPriority="high"
              />
            </figure>
            <span className="salon-lead-cap">
              <span className="salon-lead-col">{leadCol?.title}</span>
              <span className="salon-lead-name">{leadLocal.name}</span>
            </span>
          </Link>
        )}
      </header>

      <Suspense fallback={<FilterView {...props} query="" />}>
        <ShopFilters {...props} />
      </Suspense>

      <section className="salon-order" aria-labelledby="order-h">
        <h2 id="order-h">{section(shop, lang).orderingTitle}</h2>
        <p>{t(lang).shop.note}</p>
      </section>
    </div>
  );
}
