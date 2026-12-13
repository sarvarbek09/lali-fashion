'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useBag } from './Shell';
import { getProduct } from '@/lib/catalog';
import { HOUSE } from '@/lib/data';
import { MAX_QTY } from '@/lib/bag';
import { mailtoHref, orderMessage } from '@/lib/order-request';
import { href, section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';
import { localProduct } from './shop/view';
import './shop/bag.css';

/** The bag as a letter to the atelier: the opening, the pieces, then the two ways to send it. Shared by the sheet and /bag. */
export function BagContents({ lang }: { lang: Locale }) {
  const s = t(lang).bag;
  const x = section(shop, lang);
  const { lines, setQty, remove } = useBag();
  const [sent, setSent] = useState<'copied' | string | null>(null); // 'copied', or the message to copy by hand

  if (!lines.length) return (
    <div className="letter-empty">
      <p>{s.empty}</p>
      <Link href={href(lang, '/shop/')}>{x.emptyDirection}</Link>
    </div>
  );

  // copy first, while the page still has focus, then open the DM in the same click tick (popup blockers)
  function instagram() {
    const msg = orderMessage(lines, location.origin);
    (navigator.clipboard?.writeText(msg) ?? Promise.reject()).then(() => setSent('copied'), () => setSent(msg));
    window.open(HOUSE.dm, '_blank', 'noopener');
  }

  return (
    <div className="letter">
      <p className="letter-open">{x.letterOpen}</p>
      <ol className="letter-lines">
        {lines.map((l) => {
          const p = localProduct(getProduct(l.slug)!, lang); // parseBag drops unknown slugs
          const pic = p.images[0];
          return (
            <li key={`${l.slug}|${l.size}`} className="letter-line">
              {pic ? <img src={pic.src} alt="" width={72} height={90} /> : <span className="pending">{t(lang).pending}</span>}
              <div className="letter-info">
                <Link href={href(lang, `/shop/${l.slug}/`)}>{p.name}</Link>
                <p>{l.size ? s.size(l.size) : s.sizeTbc}</p>
                <p>{s.price}</p>
                <div className="letter-row">
                  <div className="letter-qty" role="group" aria-label={s.qty}>
                    <button aria-label={s.fewer(p.name)} disabled={l.qty <= 1} onClick={() => setQty(l.slug, l.size, l.qty - 1)}>−</button>
                    <output aria-live="polite">{l.qty}</output>
                    <button aria-label={s.more(p.name)} disabled={l.qty >= MAX_QTY} onClick={() => setQty(l.slug, l.size, l.qty + 1)}>+</button>
                  </div>
                  <button className="letter-remove" aria-label={s.removeLabel(p.name)} onClick={() => remove(l.slug, l.size)}>{s.remove}</button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="letter-foot">
        <p className="letter-replies">{s.replies}</p>
        <p className="letter-note">{x.letterNote}</p>
        <a className="letter-btn" href={mailtoHref(lines, location.origin)}>{s.email}</a>
        <button className="letter-btn alt" onClick={instagram}>{s.instagram}</button>
        <p className="letter-status" role="status">{sent === 'copied' ? s.copied : ''}</p>
        {sent && sent !== 'copied' && (
          <div className="letter-copy">
            <label className="letter-copy">
              <span>{s.copyThis}</span>
              <textarea readOnly value={sent} rows={8} onFocus={(e) => e.currentTarget.select()} />
            </label>
            <a href={HOUSE.dm} target="_blank" rel="noopener">{s.openChat}</a>
          </div>
        )}
      </div>
    </div>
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
      <div className="letter-panel">
        <div className="letter-head">
          <h2 id="bag-sheet-h">{s.title} <span className="bag-count">({count})</span></h2>
          <button onClick={onClose}>{s.close}</button>
        </div>
        <BagContents lang={lang} />
      </div>
    </dialog>
  );
}
