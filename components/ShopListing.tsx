import { Suspense } from 'react';
import { FilterView, ShopFilters } from './ShopFilters';
import { t, type Locale } from '@/lib/i18n';
import { listCollections, listProducts, type Gender } from '@/lib/catalog';

// The fallback is the unfiltered view (bar + full grid), so the static HTML and a no-JS visit show every piece without a layout jump.
export function ShopListing({ lang, title, gender }: { lang: Locale; title: string; gender?: Gender }) {
  const cols = listCollections();
  const rank = (slug: string) => cols.findIndex((c) => c.slug === slug);
  const products = listProducts({ gender }).sort((a, b) => rank(a.collection) - rank(b.collection)); // newest first
  const props = { products, collections: cols.map((c) => ({ value: c.slug, label: c.title })), lang };
  return (
    <div className="shop wrap">
      <div className="shop-head">
        <h1>{title}</h1>
        <p className="t-14">{t(lang).shop.note}</p>
      </div>
      <h2 className="sr-only">{t(lang).shop.all}</h2>
      <Suspense fallback={<FilterView {...props} query="" />}>
        <ShopFilters {...props} />
      </Suspense>
    </div>
  );
}
