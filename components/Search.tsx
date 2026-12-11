'use client';

import { useRef, useState } from 'react';
import Ledger from './Ledger';
import { searchProducts } from '@/lib/catalog';
import { t, type Locale } from '@/lib/i18n';

const MAX = 12;

// Native modal dialog (as the bag): Esc, focus trap and focus return come from the platform.
// A click on the backdrop or on any result link closes it.
export const closeOnLinkOrBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
  if (e.target === e.currentTarget || (e.target as Element).closest('a')) e.currentTarget.close();
};

export default function Search({ lang }: { lang: Locale }) {
  const s = t(lang).nav;
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const all = searchProducts(q);

  return (
    <>
      <button className="hdr-btn" onClick={() => ref.current!.showModal()}>{s.search}</button>
      <dialog ref={ref} className="sheet sheet-search" aria-label={s.search} onClick={closeOnLinkOrBackdrop}>
        <div className="sheet-panel">
          <div className="sheet-head">
            <input
              type="search"
              className="search-box"
              aria-label={s.searchLabel}
              placeholder={s.searchLabel}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button className="hdr-btn" onClick={() => ref.current!.close()}>{s.close}</button>
          </div>
          <p className="t-14 search-n" role="status">{q.trim() && s.results(Math.min(all.length, MAX), all.length)}</p>
          <Ledger rows={all.slice(0, MAX)} lang={lang} />
        </div>
      </dialog>
    </>
  );
}
