'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { Morph } from './motion/PageTransition';
import { reduced } from './Shell';
import type { Pic } from './shop/view';
import { GALLERY_SIZES } from './shop/sizes';
import { section, t, type Locale } from '@/lib/i18n';
import shop from '@/lib/i18n-strings/sections/shop';

/**
 * Photographs of a piece. Desktop: a gallery wall in the left leaf (sharp photographs full width, ~500px captures
 * in pairs so they are never blown up). Mobile: native horizontal scroll-snap, user-driven, with a counter
 * (stays "1 / n" without JS). Every photograph opens the detail view: a native modal dialog (Esc, focus trap and
 * focus return from the platform) with a swipeable strip, arrow keys, previous/next buttons and an actual-size
 * toggle for panning (touch: scroll or pinch). No animation besides the browser's own smooth scroll, off under
 * reduced motion. Without JS the photographs are plain images and the buttons do nothing.
 * `morph`: view-transition name for the first photograph (matches the product tile).
 */
export function ProductGallery({ pics, label, name, morph }: { pics: Pic[]; label: string; name: string; morph?: string }) {
  const lang = useParams<{ lang: Locale }>().lang;
  const s = section(shop, lang);
  const [n, setN] = useState(1);
  const [at, setAt] = useState(0);
  const [actual, setActual] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // the counter exists only while open, so the page has one "n / m"
  const dlg = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // the strip only scrolls below 1024px; a stacked desktop wall needs no tab stop
  const [scrolls, setScrolls] = useState(true);
  useEffect(() => {
    const mq = matchMedia('(max-width: 1023px)');
    const sync = () => setScrolls(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const go = (k: number, smooth = true) => {
    const el = track.current;
    if (!el) return;
    const i = Math.max(0, Math.min(pics.length - 1, k));
    el.scrollTo({ left: i * el.clientWidth, behavior: smooth && !reduced() ? 'smooth' : 'auto' });
    setAt(i);
  };
  function open(k: number) {
    setActual(false);
    setIsOpen(true);
    dlg.current!.showModal();
    go(k, false);
  }
  // a lone capture is shown centred at about its own size instead of beside an empty cell
  const solo = (k: number) => !pics[k].big && (k === 0 ? !pics[1] || pics[1].big : pics[k - 1].big && (!pics[k + 1] || pics[k + 1].big));

  return (
    <div className="pdp-gallery">
      <div className="pg-strip" role="region" aria-label={label} tabIndex={scrolls ? 0 : undefined}
        onScroll={(e) => setN(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth) + 1)}>
        {pics.map((im, k) => {
          const pic = <img src={im.src} srcSet={im.srcSet} sizes={im.srcSet && GALLERY_SIZES} alt={im.alt} width={im.w} height={im.h}
            loading={k ? 'lazy' : 'eager'} fetchPriority={k ? undefined : 'high'} />;
          return (
            <figure key={im.src} className={im.big ? 'is-big' : solo(k) ? 'is-solo' : undefined}>
              <button type="button" className="pg-open" aria-label={s.enlarge(im.alt)} onClick={() => open(k)}>
                {k === 0 && morph ? <Morph name={morph}>{pic}</Morph> : pic}
              </button>
            </figure>
          );
        })}
      </div>
      {pics.length > 1 && <p className="pg-count" aria-hidden="true">{n} / {pics.length}</p>}

      <dialog ref={dlg} className={`zoom${actual ? ' is-actual' : ''}`} aria-label={s.detail(name)} onClose={() => setIsOpen(false)}
        onKeyDown={(e) => {
          if (actual) return; // arrow keys pan the photograph at actual size
          if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
        }}>
        <div className="zoom-bar">
          <p aria-live="polite">{isOpen && `${at + 1} / ${pics.length}`}</p>
          <div className="zoom-actions">
            <button type="button" aria-pressed={actual} onClick={() => setActual(!actual)}>{s.actual}</button>
            {pics.length > 1 && <>
              <button type="button" onClick={() => go(at - 1)} disabled={at === 0}>{s.previous}</button>
              <button type="button" onClick={() => go(at + 1)} disabled={at === pics.length - 1}>{s.next}</button>
            </>}
            <button type="button" autoFocus onClick={() => dlg.current!.close()}>{t(lang).bag.close}</button>
          </div>
        </div>
        <div ref={track} className="zoom-track" onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
          {pics.map((im) => (
            <figure key={im.src} className="zoom-fig" tabIndex={actual ? 0 : undefined}>
              <img src={im.full} alt={im.alt} width={im.big ? im.w : undefined} height={im.big ? im.h : undefined} loading="lazy" />
            </figure>
          ))}
        </div>
      </dialog>
    </div>
  );
}
