'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useBag } from './Shell';
import { getProduct } from '@/lib/catalog';
import { HOUSE } from '@/lib/data';
import { MAX_QTY } from '@/lib/bag';
import { mailtoHref, orderMessage } from '@/lib/order-request';
import { href, t, type Locale } from '@/lib/i18n';

/** The bag list and the order request; shared by the sheet and the /bag page. */
export function BagContents({ lang }: { lang: Locale }) {
  const s = t(lang).bag;
  const { lines, setQty, remove } = useBag();
  const [sent, setSent] = useState<'copied' | string | null>(null); // 'copied', or the message to copy by hand

  if (!lines.length) return <p className="bag-empty">{s.empty}</p>;

  // copy first, while the page still has focus, then open the DM in the same click tick (popup blockers)
  function instagram() {
    const msg = orderMessage(lines, location.origin);
    (navigator.clipboard?.writeText(msg) ?? Promise.reject()).then(() => setSent('copied'), () => setSent(msg));
    window.open(HOUSE.dm, '_blank', 'noopener');
  }

  return (
    <>
      <ul className="bag-lines">
        {lines.map((l) => {
          const p = getProduct(l.slug)!; // parseBag drops unknown slugs
          const pic = p.images[0];
          return (
            <li key={`${l.slug}|${l.size}`} className="bag-line">
              {pic ? <img src={pic.src} alt="" width={80} height={100} /> : <span className="pending">{t(lang).pending}</span>}
              <div className="bag-info">
                <Link href={href(lang, `/shop/${l.slug}/`)}>{p.name}</Link>
                <p className="t-14">{l.size ? s.size(l.size) : s.sizeTbc}</p>
                <p className="t-14">{s.price}</p>
                <div className="bag-row">
                  <div className="bag-qty" role="group" aria-label={s.qty}>
                    <button aria-label={s.fewer(p.name)} disabled={l.qty <= 1} onClick={() => setQty(l.slug, l.size, l.qty - 1)}>−</button>
                    <output aria-live="polite">{l.qty}</output>
                    <button aria-label={s.more(p.name)} disabled={l.qty >= MAX_QTY} onClick={() => setQty(l.slug, l.size, l.qty + 1)}>+</button>
                  </div>
                  <button className="bag-remove t-14" aria-label={s.removeLabel(p.name)} onClick={() => remove(l.slug, l.size)}>{s.remove}</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="bag-foot">
        <p>{s.replies}</p>
        <a className="bag-btn" href={mailtoHref(lines, location.origin)}>{s.email}</a>
        <button className="bag-btn alt" onClick={instagram}>{s.instagram}</button>
        <p className="t-14" role="status">{sent === 'copied' ? s.copied : ''}</p>
        {sent && sent !== 'copied' && (
          <div className="bag-copy">
            <label className="bag-copy">
              <span className="t-14">{s.copyThis}</span>
              <textarea readOnly value={sent} rows={8} onFocus={(e) => e.currentTarget.select()} />
            </label>
            <a className="t-14" href={HOUSE.dm} target="_blank" rel="noopener">{s.openChat}</a>
          </div>
        )}
      </div>
    </>
  );
}

// Native modal dialog: Esc, focus trap, inert background and focus return come from the platform.
export default function BagSheet({ lang, open, onClose }: { lang: Locale; open: boolean; onClose(): void }) {
  const s = t(lang).bag;
  const ref = useRef<HTMLDialogElement>(null);
  const { count } = useBag();

  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="bag-sheet"
      aria-labelledby="bag-sheet-h"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()} // click on the backdrop
    >
      <div className="bag-panel">
        <div className="bag-head">
          <h2 id="bag-sheet-h" className="t-20">{s.title} <span className="bag-count">({count})</span></h2>
          <button className="t-14" onClick={onClose}>{s.close}</button>
        </div>
        <BagContents lang={lang} />
      </div>
    </dialog>
  );
}
