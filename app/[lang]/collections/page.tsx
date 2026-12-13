import type { Metadata } from 'next';
import Link from 'next/link';
import { alternates, href, localizeCollection, section, t, type Locale } from '@/lib/i18n';
import show from '@/lib/i18n-strings/sections/show';
import { listCollections, listProducts } from '@/lib/catalog';
import { Photo } from '@/components/show/Photo';
import { HERO } from '@/components/show/data';
import '@/components/show/show.css';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/collections'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  return { title: t(lang).collections.title, description: section(show, lang).indexDescription, alternates: alternates(lang, '/collections/') };
};

// The shows as chapters, newest first. Desktop: one frame on the right shows the hovered/focused chapter's photograph
// (CSS crossfade, the first chapter by default, instant under reduced motion). Below 1024px it is each row's thumbnail.
export default async function Collections({ params }: PageProps<'/[lang]/collections'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang);
  return (
    <div className="wrap chapters">
      <header className="chapters-head">
        <h1>{s.collections.title}</h1>
        <p>{section(show, lang).indexLede}</p>
      </header>
      <ul className="chap">
        {listCollections().map((base, i) => {
          const c = localizeCollection(base, lang);
          return (
            <li key={c.slug} className="cx-row">
              <Link href={href(lang, `/collections/${c.slug}/`)}>
                <Photo code={HERO[c.slug]} lang={lang} sizes="(min-width: 1024px) 40vw, 72px" decorative eager={i === 0} />
                <span className="chap-season">{c.season}</span>
                <span className="chap-title">{c.title}</span>
                <span className="chap-meta">{c.place}<span className="chap-n">{s.shop.shown(listProducts({ collection: c.slug }).length)}</span></span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
