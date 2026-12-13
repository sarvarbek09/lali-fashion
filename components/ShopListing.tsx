import { Suspense } from 'react';
import { FilterView, ShopFilters } from './ShopFilters';
import { collectionOf } from './shop/view';
import { section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import { listCollections, listProducts, type Gender } from '@/lib/catalog';
import './shop/shop.css';

// The fallback is the unfiltered view (bar + full wall), so the static HTML and a no-JS visit show every piece without a layout jump.
export function ShopListing({ lang, title, gender }: { lang: Locale; title: string; gender?: Gender }) {
  const cols = listCollections();
  const rank = (slug: string) => cols.findIndex((c) => c.slug === slug);
  const products = listProducts({ gender }).sort((a, b) => rank(a.collection) - rank(b.collection)); // newest first
  const props = { products, collections: cols.map((c) => ({ value: c.slug, label: collectionOf(c.slug, lang)?.title ?? c.title })), lang };
  return (
    <div className="salon">
      <h1 className="salon-title">{title}</h1>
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
