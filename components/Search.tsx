'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { listProducts, searchProducts } from '@/lib/catalog';
import { href, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import { collectionOf, lineLabel, localProduct } from './shop/view';
import './shop/bag.css';

const MAX = 12;

// Native modal dialog (as the bag): Esc, focus trap and focus return come from the platform.
// A click on the backdrop or on any result link closes it.
export const closeOnLinkOrBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget || (e.target as Element).closest('a')) e.currentTarget.close();
};

/** English matches (names, collections, lines, crafts), then pieces matched only by their ru/uz name. */
function find(q: string, lang: Locale) {
  const hits = searchProducts(q);
  const needle = q.trim().toLowerCase();
  if (lang === 'en' || !needle) return hits;
  const local = listProducts().filter((p) => !hits.includes(p) && localProduct(p, lang).name.toLowerCase().includes(needle));
  return [...hits, ...local];
}

export default function Search({ lang }: { lang: Locale }) {
  const s = t(lang).nav;
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const all = find(q, lang);

  return (
    <>
      <button className="hdr-btn" onClick={() => ref.current!.showModal()}>{s.search}</button>
      <dialog ref={ref} className="sheet sheet-search" aria-label={s.search} onClick={closeOnLinkOrBackdrop}>
        <div className="search-panel">
          <div className="search-head">
            <input
              type="search"
              className="search-box"
              aria-label={s.searchLabel}
              placeholder={s.searchLabel}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button onClick={() => ref.current!.close()}>{s.close}</button>
          </div>
          {!q.trim() && <p className="search-hint">{section(shop, lang).searchEmpty}</p>}
          <p className="search-n" role="status">{q.trim() && s.results(Math.min(all.length, MAX), all.length)}</p>
          <ul className="search-list">
            {all.slice(0, MAX).map((x) => {
              const p = localProduct(x, lang);
              return (
                <li key={p.slug}>
                  <Link href={href(lang, `/shop/${p.slug}/`)}>
                    {p.images[0] ? <img src={p.images[0].src} alt="" width={56} height={70} loading="lazy" /> : <span className="pending" aria-hidden="true" />}
                    <span className="search-name">{p.name}</span>
                    <span className="search-meta">{lineLabel(p.line, lang)}, {collectionOf(p.collection, lang)?.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </dialog>
    </>
  );
}
