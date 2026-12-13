import type { Metadata } from 'next';
import Link from 'next/link';
import { alternates, href, localizeCollection, localizeShow, section, t, type Locale } from '@/lib/i18n';
import home from '@/lib/i18n-strings/sections/home';
import show from '@/lib/i18n-strings/sections/show';
import { listCollections, listProducts } from '@/lib/catalog';
import { SHOWS } from '@/lib/data';
import { Opening } from '@/components/show/Opening';
import { Source } from '@/components/show/Source';
import { Quote } from '@/components/show/Quote';
import { Photo } from '@/components/show/Photo';
import { HERO, SOURCE } from '@/components/show/data';
import { Chapters } from '@/components/home/Chapters';
import '@/components/home/home.css';

const GOLD = 'fw25-couture';

export const generateMetadata = async ({ params }: PageProps<'/[lang]'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const h = section(home, lang);
  return { title: { absolute: h.metaTitle }, description: h.description, alternates: alternates(lang, '/') };
};

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Locale;
  const h = section(home, lang);
  const s = section(show, lang);
  const d = t(lang);
  const gold = localizeCollection(listCollections().find((c) => c.slug === GOLD)!, lang);
  const goldHref = href(lang, `/collections/${GOLD}/`);
  const shop = [
    [d.nav.women, '/shop/women/', listProducts({ gender: 'women' }).length],
    [d.nav.men, '/shop/men/', listProducts({ gender: 'men' }).length],
    [d.nav.accessories, '/shop/accessories/', listProducts({ gender: 'unisex' }).length],
  ] as const;

  return (
    <div className="home">
      <Opening photo={<Photo code={HERO[GOLD]} lang={lang} sizes="100vw" eager />}>
        <h1 className="op-kicker">{h.h1}</h1>
        <p className="op-title">{gold.title}</p>
        <div className="op-meta">
          <p className="op-fade"><span className="op-season">{h.latest}</span> {s.gold.shown}</p>
          <Link href={goldHref} className="op-link">{h.enterShow}<span className="sr-only">: {gold.title}</span></Link>
        </div>
      </Opening>

      <section className="h-shows wrap" aria-labelledby="h-shows">
        <div className="h-head">
          <h2 id="h-shows">{h.shows}</h2>
          <Link href={href(lang, '/collections/')}>{h.allShows}</Link>
        </div>
        <Chapters lang={lang} />
      </section>

      <Quote lines={s.gold.quote} by={s.gold.quoteBy} />

      <Source
        compact
        mural={<Photo code={SOURCE.mural} lang={lang} sizes="(min-width: 900px) 26vw, 70vw" />}
        garment={<Photo code={SOURCE.garment} lang={lang} sizes="(min-width: 900px) 26vw, 70vw" />}
      >
        <h2 className="src-h">{h.source}</h2>
        <ol className="src-steps">{h.sourceSteps.map((x) => <li key={x}>{x}</li>)}</ol>
        <Link href={`${goldHref}#source`} className="src-more">{h.sourceMore}</Link>
      </Source>

      <section className="h-stage wrap" aria-labelledby="h-stage">
        <h2 id="h-stage">{h.stage}</h2>
        <ol className="h-dates">
          {SHOWS.map((x, i) => {
            const l = localizeShow(x, i, lang);
            return (
              <li key={x.title} className={x.title.includes('Paris') ? 'is-paris' : undefined}>
                <span className="h-year">{x.year}</span>
                <span className="h-what">{l.title}</span>
                <span className="h-text">{l.text}</span>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="h-shop wrap" aria-labelledby="h-shop">
        <h2 id="h-shop">{h.shop}</h2>
        <ul>
          {shop.map(([name, path, n]) => (
            <li key={path}>
              <Link href={href(lang, path)}><span className="h-shop-name">{name}</span><span className="h-shop-n">{d.nav.pieces(n)}</span></Link>
            </li>
          ))}
        </ul>
        <p>{h.shopNote}</p>
      </section>
    </div>
  );
}
