'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import TLink from './TLink';
import { useShell } from './Shell';

const LINKS = [
  ['/collections/', 'Collections'],
  ['/shop/', 'Shop'],
  ['/archive/', 'Archive'],
  ['/house/', 'The House'],
  ['/visit/', 'Visit'],
];

export default function Nav() {
  const path = usePathname();
  const { list, openList } = useShell();
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => setOpen(false), [path]);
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
      <a className="skip" href="#main">Skip to content</a>
      <header className={`nav${hide && !open ? ' up' : ''}${open ? ' open' : ''}`}>
        <TLink href="/" className="nav-mark" aria-label="LALI, home">LALI</TLink>
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([h, t]) => (
            <TLink key={h} href={h} className={path.startsWith(h) ? 'u on' : 'u'}>{t}</TLink>
          ))}
        </nav>
        <div className="nav-end">
          <button className="u" onClick={openList}>List ({list.length})</button>
          <button className="nav-burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
      </header>
      <div id="menu" className={open ? 'menu open' : 'menu'} aria-hidden={!open}>
        <nav aria-label="Menu">
          {[['/', 'Home'], ...LINKS].map(([h, t], i) => (
            <TLink key={h} href={h} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : '0s' }}>
              <span className="menu-n">0{i + 1}</span>{t}
            </TLink>
          ))}
        </nav>
      </div>
    </>
  );
}
