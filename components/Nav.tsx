'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useBag } from './Shell';
import { href, t, type Locale } from '@/lib/i18n';

export default function Nav({ lang }: { lang: Locale }) {
  const s = t(lang);
  const LINKS = (['collections', 'shop', 'archive', 'house', 'visit'] as const).map((k) => [href(lang, `/${k}/`), s.nav[k]]);
  const path = usePathname();
  const { count, open: openBag } = useBag();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);

  // close the menu on navigation (state adjusted during render, not in an effect)
  const [seen, setSeen] = useState(path);
  if (seen !== path) { setSeen(path); setOpen(false); }
  useEffect(() => {
    let last = 0;
    const on = () => {
      const y = scrollY;
      setHide(y > 140 && y > last);
      last = y;
    };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('lock', open || !!document.querySelector('.ar-stage'));
    if (!open) return;
    (document.querySelector('#menu a') as HTMLElement | null)?.focus();
    const burger = document.querySelector<HTMLElement>('.nav-burger');
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); burger?.focus(); };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">{s.skip}</a>
      <header className={`nav${hide && !open ? ' up' : ''}${open ? ' open' : ''}`}>
        <Link href={href(lang, '/')} className="nav-mark" aria-label="LALI, home">LALI</Link>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([h, t]) => (
            <Link key={h} href={h} className={path.startsWith(h) ? 'u on' : 'u'}>{t}</Link>
          ))}
        </nav>
        <div className="nav-end">
          <button className="u" onClick={openBag}>Bag (<span className="bag-count">{count}</span>)</button>
          <button className="nav-burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </header>
      <div id="menu" className={open ? 'menu open' : 'menu'} aria-hidden={!open}>
        <nav aria-label="Menu">
          {[[href(lang, '/'), s.nav.home], ...LINKS].map(([h, t], i) => (
            <Link key={h} href={h} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : '0s' }}>
              <span className="menu-n">0{i + 1}</span>{t}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
