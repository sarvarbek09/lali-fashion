'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { closeOnLinkOrBackdrop } from './Search';
import { listProducts } from '@/lib/catalog';
import LangSwitch from './LangSwitch';
import { href, section, t, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';

/** Mobile menu: full-screen ivory sheet, the categories as a ledger with piece counts, the house pages, then the languages. */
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
          <div className="sheet-head">
            <Link href={href(lang, '/')} className="wordmark" aria-label={s.homeLabel}>LALI</Link>
            <button className="hdr-btn" onClick={() => ref.current!.close()}>{s.close}</button>
          </div>
          <nav aria-label={s.menu}>
            <ul className="menu-cats">
              {cats.map(([slug, name, n]) => (
                <li key={slug}>
                  <Link href={href(lang, slug ? `/shop/${slug}/` : '/shop/')}>
                    {name} <span className="t-14 menu-n" aria-hidden="true">{n}</span><span className="sr-only">{s.pieces(n)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="menu-more">
              {([['/collections/', s.collections], ['/house/', s.house], ['/lali/', section(shell, lang).lali], ['/visit/', s.visit]] as const).map(([p, label]) => (
                <li key={p}><Link href={href(lang, p)}>{label}</Link></li>
              ))}
            </ul>
          </nav>
          <LangSwitch lang={lang} full className="menu-langs" />
        </div>
      </dialog>
    </>
  );
}
