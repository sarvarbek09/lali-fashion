'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { reduced, useBag } from './Shell';
import Search from './Search';
import MenuSheet from './MenuSheet';
import { href, t, type Locale } from '@/lib/i18n';

// No language control: it appears only once a second locale exists (LOCALES is ['en'] today).
export default function Header({ lang }: { lang: Locale }) {
  const s = t(lang);
  const path = usePathname();
  const { count, open: openBag } = useBag();
  const [hide, setHide] = useState(false);
  const links = [
    [href(lang, '/shop/women/'), s.nav.women],
    [href(lang, '/shop/men/'), s.nav.men],
    [href(lang, '/shop/accessories/'), s.nav.accessories],
    [href(lang, '/collections/'), s.nav.collections],
  ];

  // hide on scroll down past 140px, back on scroll up; never while a sheet is open, never under reduced motion
  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setHide(y > 140 && y > last && !reduced() && !document.querySelector('dialog[open]'));
      last = y;
    };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <a className="skip" href="#main">{s.skip}</a>
      <header className={hide ? 'hdr up' : 'hdr'}>
        <Link href={href(lang, '/')} className="wordmark hdr-mark" aria-label={s.nav.homeLabel}>LALI</Link>
        <nav className="hdr-links" aria-label={s.nav.main}>
          {links.map(([h, label]) => (
            <Link key={h} href={h} aria-current={path.startsWith(h) ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="hdr-end">
          <Search lang={lang} />
          <MenuSheet lang={lang} />
          <button className="hdr-btn" onClick={openBag}>{s.bag.title} (<span className="bag-count">{count}</span>)</button>
        </div>
      </header>
    </>
  );
}
