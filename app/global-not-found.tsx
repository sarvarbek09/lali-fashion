import type { Metadata } from 'next';
import { HTML_LANG, LOCALES, LOCALE_NAME, href, section, t, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import { NAME } from '@/lib/lali';
import { fontVars } from './fonts';
import './globals.css';
import '@/components/house/not-found.css';

export const metadata: Metadata = { title: 'Page not found — LALI' };

// Unmatched URLs. A static export writes one 404.html for every path, so this page cannot know the visitor's language:
// it speaks all three, each block marked with its own lang. Plain <a>: a full load into a locale is correct here.
function Block({ lang, first }: { lang: Locale; first?: boolean }) {
  const d = t(lang);
  const s = section(strings, lang).notFound;
  const links: [string, string][] = [
    ['/collections/', d.nav.collections],
    ['/shop/', d.shop.all],
    ['/house/', d.nav.house],
    ['/lali/', NAME[lang]],
    ['/visit/', d.nav.visit],
  ];
  const Title = first ? 'h1' : 'h2';
  return (
    <section className="nf-lang" lang={HTML_LANG[lang]} aria-labelledby={`nf-${lang}`}>
      <Title id={`nf-${lang}`} className="nf-title">{s.title}</Title>
      <p className="nf-body-text">{s.body}</p>
      <ul className="nf-links">
        {links.map(([p, label]) => <li key={p}><a href={href(lang, p)}>{label}</a></li>)}
      </ul>
    </section>
  );
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVars}>
      <body className="nf-body">
        <main id="main" className="nf-page">
          <a className="wordmark nf-mark" href={href('en', '/')} aria-label={t('en').nav.homeLabel}>LALI</a>
          <div className="nf-langs-grid">
            {LOCALES.map((l, i) => <Block key={l} lang={l} first={i === 0} />)}
          </div>
          <p className="nf-langs">{LOCALES.map((l) => <a key={l} href={href(l, '/')} lang={HTML_LANG[l]}>{LOCALE_NAME[l]}</a>)}</p>
        </main>
      </body>
    </html>
  );
}
