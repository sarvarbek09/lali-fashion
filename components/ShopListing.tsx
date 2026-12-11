import { Suspense } from 'react';
import { ProductTile } from './ProductTile';
import { ShopFilters } from './ShopFilters';
import { t, type Locale } from '@/lib/i18n';
import { listCollections, listProducts, type Gender } from '@/lib/catalog';

// The full unfiltered grid is the Suspense fallback, so the static HTML (and a no-JS visit) shows every piece.
export function ShopListing({ lang, title, gender }: { lang: Locale; title: string; gender?: Gender }) {
  const cols = listCollections();
  const rank = (slug: string) => cols.findIndex((c) => c.slug === slug);
  const products = listProducts({ gender }).sort((a, b) => rank(a.collection) - rank(b.collection)); // newest first
  return (
    <div className="shop wrap">
      <div className="shop-head">
        <h1>{title}</h1>
        <p className="t-14">{t(lang).shop.note}</p>
      </div>
      <Suspense fallback={<div className="tiles">{products.map((p) => <ProductTile key={p.slug} product={p} lang={lang} />)}</div>}>
        <ShopFilters products={products} collections={cols.map((c) => ({ value: c.slug, label: c.title }))} lang={lang} />
      </Suspense>
    </div>
  );
}
