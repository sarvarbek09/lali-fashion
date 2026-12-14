'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { reduced, useBag } from './Shell';
import Search from './Search';
import MenuSheet from './MenuSheet';
import LangSwitch from './LangSwitch';
import { href, section, t, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';

export type Tone = 'light' | 'dark' | 'red';

// What sits under the header: the nearest [data-tone] ancestor of the element at the header's centre line.
// Defaults to 'dark' so nocturnal pages like /archive never flash a light bar.
function toneUnder(hdr: HTMLElement): Tone {
  const y = hdr.offsetHeight / 2;
  for (const el of document.elementsFromPoint(innerWidth / 2, y)) {
    if (hdr.contains(el)) continue;
    const tone = el.closest<HTMLElement>('[data-tone]')?.dataset.tone;
    if (tone === 'light' || tone === 'dark' || tone === 'red') return tone;
    return 'dark';
  }
  return 'dark';
}

/**
 * Two tiers on desktop (wordmark row, then the nav), one row on mobile with the menu sheet.
 * Over a `[data-tone="dark"|"red"]` stage it turns transparent with ivory type; over anything else it is a solid ivory bar.
 * Hides on scroll down past 140px, back on scroll up; never while a sheet is open, never under reduced motion.
 */
export default function Header({ lang }: { lang: Locale }) {
  const s = t(lang);
  const sh = section(shell, lang);
  const path = usePathname();
  const ref = useRef<HTMLElement>(null);
  const { count, open: openBag } = useBag();
  const [hide, setHide] = useState(false);
  const links = [
    [href(lang, '/shop/women/'), s.nav.women],
    [href(lang, '/shop/men/'), s.nav.men],
    [href(lang, '/shop/accessories/'), s.nav.accessories],
    [href(lang, '/collections/'), s.nav.collections],
    [href(lang, '/house/'), s.nav.house],
    [href(lang, '/lali/'), sh.lali],
    [href(lang, '/visit/'), s.nav.visit],
  ];

  useEffect(() => {
    const hdr = ref.current!;
    let last = scrollY;
    let frame = 0;
    const tone = () => {
      frame = 0;
      hdr.dataset.tone = toneUnder(hdr);
    };
    const on = () => {
      const y = scrollY;
      setHide(y > 140 && y > last && !reduced() && !document.querySelector('dialog[open]'));
      last = y;
      if (!frame) frame = requestAnimationFrame(tone);
    };
    tone();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on, { passive: true });
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, [path]);

  return (
    <>
      <a className="skip" href="#main">{s.skip}</a>
      <header ref={ref} className={hide ? 'hdr up' : 'hdr'}>
        <div className="hdr-row">
          <div className="hdr-start">
            <MenuSheet lang={lang} />
            <LangSwitch lang={lang} className="hdr-langs" />
          </div>
          <Link href={href(lang, '/')} className="wordmark hdr-mark" aria-label={s.nav.homeLabel}>LALI<span className="wm-sub">Fashion</span></Link>
          <div className="hdr-end">
            <Search lang={lang} />
            <button className="hdr-btn hdr-bag" onClick={openBag}><span className="hdr-bag-word">{s.bag.title} </span>(<span className="bag-count">{count}</span>)</button>
          </div>
        </div>
        <nav className="hdr-links" aria-label={s.nav.main}>
          {links.map(([h, label]) => (
            <Link key={h} href={h} aria-current={path.startsWith(h) ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
      </header>
    </>
  );
}
