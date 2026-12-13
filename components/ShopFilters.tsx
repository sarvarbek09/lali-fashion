'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ProductTile } from './ProductTile';
import { collectionOf, craftLabel, lineLabel, pics } from './shop/view';
import { href, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import type { Product } from '@/lib/catalog';

type Key = 'line' | 'collection' | 'craft';
type Option = { value: string; label: string };
type Props = { products: Product[]; collections: Option[]; lang: Locale };

const uniq = (xs: string[]) => [...new Set(xs)];

// Filters live in the URL (?line=&collection=&craft=) so a filtered view can be shared and survives reload.
export function ShopFilters(props: Props) {
  return <FilterView {...props} query={useSearchParams().toString()} live />;
}

/**
 * The salon wall: pieces grouped by collection (newest first), each group opening with its title.
 * A group of 5 or more leads with one large piece (a sharp photograph only), alternately left and right;
 * the large piece is the third in the DOM for the right-hand groups so reading order follows the eye.
 */
function arrange(group: Product[], k: number, lang: Locale): [Product, boolean][] {
  const f = group.length >= 5 ? group.findIndex((p) => pics(p, lang)[0]?.big) : -1;
  if (f < 0) return group.map((p) => [p, false]);
  const rest = group.filter((_, i) => i !== f);
  const at = k % 2 ? 2 : 0;
  return [...rest.slice(0, at).map((p) => [p, false] as [Product, boolean]), [group[f], true], ...rest.slice(at).map((p) => [p, false] as [Product, boolean])];
}

/** The Suspense fallback renders this with query "" and live=false: same bar, full wall, options inert until hydration. */
export function FilterView({ products, collections, lang, query, live = false }: Props & { query: string; live?: boolean }) {
  const d = t(lang).shop;
  const s = section(shop, lang);
  const sp = new URLSearchParams(query);

  // A group is shown only when it offers a real choice in this listing.
  const groups = ([
    ['line', d.line, uniq(products.map((p) => p.line)).map((v) => ({ value: v, label: lineLabel(v as Product['line'], lang) }))],
    ['collection', d.collection, collections.filter((c) => products.some((p) => p.collection === c.value))],
    ['craft', d.craft, uniq(products.flatMap((p) => p.crafts.map((c) => c.craft))).map((v) => ({ value: v, label: craftLabel(v as Product['crafts'][number]['craft'], lang) }))],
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
  const clear = live && filtered && <button className="sf-clear" onClick={() => go('')}>{d.clear}</button>;

  let i = 0; // position on the whole wall, for eager loading of the first row
  const wall = collections
    .map((c) => ({ c, items: shown.filter((p) => p.collection === c.value) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <div className="sf" aria-label={d.filters} role="region">
        {groups.map(([key, label, opts]) => (
          <div key={key} className="sf-group" role="group" aria-label={label}>
            <span className="sf-label">{label}</span>
            <div className="sf-opts">
              {opts.map((o) => (
                <button key={o.value} className="sf-opt" disabled={!live} aria-pressed={active[key] === o.value} onClick={() => toggle(key, o.value)}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="sf-count">
          <p aria-live="polite">{shown.length ? s.shown(shown.length, products.length) : d.none}</p>
          {clear}
        </div>
      </div>
      {shown.length === 0 && (
        <div className="salon-empty">
          <p>{s.emptyHint}</p>
          <Link href={href(lang, '/collections/')}>{s.seeCollections}</Link>
        </div>
      )}
      <div className="tiles wall">
        {wall.map(({ c, items }, k) => {
          const col = collectionOf(c.value, lang);
          return (
            <section key={c.value} className="wall-group" aria-labelledby={`wg-${c.value}`}>
              <header className="wall-head">
                <h2 id={`wg-${c.value}`}><Link href={href(lang, `/collections/${c.value}/`)}>{col?.title ?? c.label}</Link></h2>
                <p>{col?.season}</p>
                <p>{s.pieces(items.length)}</p>
              </header>
              {arrange(items, k, lang).map(([p, large]) => <ProductTile key={p.slug} product={p} lang={lang} index={i++} size={large ? 'large' : 'default'} />)}
            </section>
          );
        })}
      </div>
    </>
  );
}
