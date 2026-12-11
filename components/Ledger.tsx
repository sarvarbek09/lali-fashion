import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { COLLECTIONS } from '@/lib/data';
import { href, type Locale } from '@/lib/i18n';

/** Product rows: 56px thumbnail, name, line, collection. */
export default function Ledger({ rows, lang }: { rows: Product[]; lang: Locale }) {
  return (
    <ul className="ledger">
      {rows.map((p) => (
        <li key={p.slug}>
          <Link href={href(lang, `/shop/${p.slug}/`)}>
            {p.images[0] ? <img src={p.images[0].src} alt="" width={56} height={70} loading="lazy" /> : <span className="pending" aria-hidden="true" />}
            <span className="ledger-name">{p.name}</span>
            <span className="ledger-meta t-14">
              {p.line} · {COLLECTIONS.find((c) => c.slug === p.collection)?.title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
