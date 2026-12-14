'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { closeOnLinkOrBackdrop } from './Search';
import { listProducts } from '@/lib/catalog';
import LangSwitch from './LangSwitch';
import { href, section, t, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';

/** Full-screen couture navigation sheet with staggered editorial typography and clean native dialog focus management. */
export default function MenuSheet({ lang }: { lang: Locale }) {
  const s = t(lang).nav;
  const ref = useRef<HTMLDialogElement>(null);
  const cats = [
    ['', t(lang).shop.all, listProducts({}).length],
    ['women', s.women, listProducts({ gender: 'women' }).length],
    ['men', s.men, listProducts({ gender: 'men' }).length],
    ['accessories', s.accessories, listProducts({ gender: 'unisex' }).length],
  ] as const;

  return (
    <>
      <button className="hdr-btn hdr-menu" onClick={() => ref.current!.showModal()}>{s.menu}</button>
      <dialog ref={ref} className="sheet sheet-menu" aria-label={s.menu} onClick={closeOnLinkOrBackdrop}>
        <div className="sheet-panel">
          <div className="sheet-head menu-head">
            <Link href={href(lang, '/')} className="wordmark" aria-label={s.homeLabel}>
              LALI<span className="wm-sub">Fashion</span>
            </Link>
            <button className="hdr-btn menu-close" onClick={() => ref.current!.close()}>
              <span className="menu-close-icon" aria-hidden="true">
                <span />
                <span />
              </span>
              <span className="sr-only">{s.close}</span>
            </button>
          </div>

          <nav className="menu-layout" aria-label={s.menu}>
            <ul className="menu-cats-premium">
              {cats.map(([slug, name, n]) => (
                <li key={slug} className="menu-cat-item">
                  <Link href={href(lang, slug ? `/shop/${slug}/` : '/shop/')} className="menu-cat-link">
                    <span className="menu-cat-name">{name}</span>
                    <span className="menu-cat-count">{String(n).padStart(2, '0')}</span>
                    <span className="menu-cat-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="menu-more-premium">
              {([['/collections/', s.collections], ['/house/', s.house], ['/lali/', section(shell, lang).lali], ['/archive/', s.archive], ['/visit/', s.visit]] as const).map(([p, label]) => (
                <li key={p}>
                  <Link href={href(lang, p)} className="menu-more-link">
                    <span>{label}</span>
                    <span className="menu-more-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="menu-langs-wrapper">
              <LangSwitch lang={lang} full className="menu-langs menu-langs-premium" />
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
