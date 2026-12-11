'use client';

import { useSearchParams } from 'next/navigation';
import { ProductTile } from './ProductTile';
import { t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

type Key = 'line' | 'collection' | 'craft';
type Option = { value: string; label: string };

const uniq = (xs: string[]) => [...new Set(xs)];

// Filters live in the URL (?line=&collection=&craft=) so a filtered view can be shared and survives reload.
export function ShopFilters({ products, collections, lang }: { products: Product[]; collections: Option[]; lang: Locale }) {
  const s = t(lang).shop;
  const sp = useSearchParams();
  const active = { line: sp.get('line'), collection: sp.get('collection'), craft: sp.get('craft') };
  const shown = products.filter(
    (p) =>
      (!active.line || p.line === active.line) &&
      (!active.collection || p.collection === active.collection) &&
      (!active.craft || p.crafts.some((c) => c.craft === active.craft)),
  );

  const groups: [Key, string, Option[]][] = [
    ['line', s.line, uniq(products.map((p) => p.line)).map((v) => ({ value: v, label: v }))],
    ['collection', s.collection, collections.filter((c) => products.some((p) => p.collection === c.value))],
    ['craft', s.craft, uniq(products.flatMap((p) => p.crafts.map((c) => c.craft))).map((v) => ({ value: v, label: v }))],
  ];

  function toggle(key: Key, value: string) {
    const next = new URLSearchParams(sp);
    if (next.get(key) === value) next.delete(key);
    else next.set(key, value);
    const q = next.toString();
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  }

  return (
    <>
      <div className="filters" aria-label={s.filters} role="region">
        {groups.filter(([, , opts]) => opts.length > 1).map(([key, label, opts]) => (
          <div key={key} className="filter" role="group" aria-label={label}>
            <span className="label">{label}</span>
            {opts.map((o) => (
              <button key={o.value} className="chip" aria-pressed={active[key] === o.value} onClick={() => toggle(key, o.value)}>
                {o.label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="t-14" aria-live="polite">{shown.length ? s.shown(shown.length) : s.none}</p>
      <div className="tiles">{shown.map((p) => <ProductTile key={p.slug} product={p} lang={lang} />)}</div>
    </>
  );
}
