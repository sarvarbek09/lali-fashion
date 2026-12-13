import Link from 'next/link';
import { href, localizeCollection, type Locale } from '@/lib/i18n';
import { listCollections } from '@/lib/catalog';
import { Photo } from '@/components/show/Photo';
import { HERO } from '@/components/show/data';
import './home.css';

/** The house's shows as a sequence of chapters: photograph, season, title, place; each opens its show page. */
export function Chapters({ lang }: { lang: Locale }) {
  return (
    <ol className="hc">
      {listCollections().map((base) => {
        const c = localizeCollection(base, lang);
        return (
          <li key={c.slug} className="hc-item">
            <Link href={href(lang, `/collections/${c.slug}/`)}>
              <span className="hc-ph"><Photo code={HERO[c.slug]} lang={lang} sizes="(min-width: 900px) 38vw, 100vw" decorative /></span>
              <span className="hc-text">
                <span className="hc-season">{c.season}</span>
                <span className="hc-title">{c.title}</span>
                <span className="hc-place">{c.place}</span>
                <span className="hc-lede">{c.lede}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
