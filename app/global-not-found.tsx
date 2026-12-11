import type { Metadata } from 'next';
import { href, t } from '@/lib/i18n';
import { fontVars } from './fonts';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found — LALI' };

// Unmatched URLs. Plain <a>: this page renders outside every layout, so a full load into /en/ is correct.
export default function GlobalNotFound() {
  const s = t('en').notFound;
  return (
    <html lang="en" className={fontVars}>
      <body>
        <main id="main" className="wrap nf">
          <p className="wordmark">LALI</p>
          <h1>{s.title}</h1>
          <p>
            {s.body} <a href={href('en', '/')}>{s.back}</a>
          </p>
        </main>
      </body>
    </html>
  );
}
