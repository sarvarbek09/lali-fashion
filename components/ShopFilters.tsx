'use client';

import { useSearchParams } from 'next/navigation';
import { ProductTile } from './ProductTile';
import { t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

type Key = 'line' | 'collection' | 'craft';
type Option = { value: string; label: string };
type Props = { products: Product[]; collections: Option[]; lang: Locale };

const uniq = (xs: string[]) => [...new Set(xs)];

// Filters live in the URL (?line=&collection=&craft=) so a filtered view can be shared and survives reload.
export function ShopFilters(props: Props) {
  return <FilterView {...props} query={useSearchParams().toString()} live />;
}

/** The Suspense fallback renders this with query "" and live=false: same bar height, full grid, chips inert until hydration. */
export function FilterView({ products, collections, lang, query, live = false }: Props & { query: string; live?: boolean }) {
  const s = t(lang).shop;
  const sp = new URLSearchParams(query);

  // A group is shown only when it offers a real choice in this listing.
  const groups = ([
    ['line', s.line, uniq(products.map((p) => p.line)).map((v) => ({ value: v, label: v }))],
    ['collection', s.collection, collections.filter((c) => products.some((p) => p.collection === c.value))],
    ['craft', s.craft, uniq(products.flatMap((p) => p.crafts.map((c) => c.craft))).map((v) => ({ value: v, label: v }))],
  ] as [Key, string, Option[]][]).filter(([, , opts]) => opts.length > 1);

  // Values not among a visible group's options (typos, or ?line= on a one-line category) are ignored.
  const active: Partial<Record<Key, string>> = {};
  for (const [key, , opts] of groups) {
    const v = sp.get(key);
    if (v && opts.some((o) => o.value === v)) active[key] = v;
  }
  const filtered = Object.keys(active).length > 0;
  const shown = products.filter(
    (p) =>
      (!active.line || p.line === active.line) &&
      (!active.collection || p.collection === active.collection) &&
      (!active.craft || p.crafts.some((c) => c.craft === active.craft)),
  );

  const go = (q: string) => window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  function toggle(key: Key, value: string) {
    const next = new URLSearchParams(sp);
    if (next.get(key) === value) next.delete(key);
    else next.set(key, value);
    go(next.toString());
  }
  const clear = live && filtered && <button className="chip" onClick={() => go('')}>{s.clear}</button>;

  return (
    <>
      <div className="filters" aria-label={s.filters} role="region">
        {groups.map(([key, label, opts]) => (
          <div key={key} className="filter" role="group" aria-label={label}>
            <span className="label">{label}</span>
            {opts.map((o) => (
              <button key={o.value} className="chip" disabled={!live} aria-pressed={active[key] === o.value} onClick={() => toggle(key, o.value)}>
                {o.label}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="shop-count t-14">
        <p aria-live="polite">{shown.length ? s.shown(shown.length) : s.none}</p>
        {clear}
      </div>
      <div className="tiles">{shown.map((p, i) => <ProductTile key={p.slug} product={p} lang={lang} index={i} />)}</div>
    </>
  );
}
