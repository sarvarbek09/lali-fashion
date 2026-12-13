import type { Metadata } from 'next';
import { LOCALE_NAME, href, section, t } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import { NAME } from '@/lib/lali';
import { fontVars } from './fonts';
import './globals.css';
import '@/components/house/not-found.css';

export const metadata: Metadata = { title: 'Page not found — LALI' };

// Unmatched URLs. This page renders outside every layout and cannot know the visitor's language, so it speaks English
// and offers the other two. Plain <a>: a full load into /en/ is correct here.
export default function GlobalNotFound() {
  const d = t('en');
  const s = section(strings, 'en').notFound;
  const links: [string, string][] = [
    ['/collections/', d.nav.collections],
    ['/shop/', d.shop.all],
    ['/house/', d.nav.house],
    ['/lali/', NAME.en],
    ['/visit/', d.visit.title],
    ['/archive/', d.nav.archive],
  ];
  return (
    <html lang="en" className={fontVars}>
      <body className="nf-body">
        <main id="main" className="nf-page">
          <a className="wordmark nf-mark" href={href('en', '/')} aria-label={d.nav.homeLabel}>LALI</a>
          <h1 className="nf-title">{s.title}</h1>
          <p className="nf-body-text">{s.body}</p>
          <ul className="nf-links">
            {links.map(([p, label]) => <li key={p}><a href={href('en', p)}>{label}</a></li>)}
          </ul>
          <p className="nf-langs">
            <span className="sr-only">{s.other}: </span>
            <a href={href('ru', '/')} lang="ru">{LOCALE_NAME.ru}</a>
            <a href={href('uz', '/')} lang="uz-Latn">{LOCALE_NAME.uz}</a>
          </p>
        </main>
      </body>
    </html>
  );
}
