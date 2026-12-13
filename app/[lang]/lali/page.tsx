import type { Metadata } from 'next';
import Link from 'next/link';
import Hd from '@/components/house/Hd';
import { alternates, href, localizeShow, section, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import { SHOWS, img } from '@/lib/data';
import { ATELIER, BIO, NAME, PARIS, QUOTES, SHOW_SLUG, SOURCES } from '@/lib/lali';
import '@/components/house/house.css';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/lali'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const s = section(strings, lang).lali;
  return { title: s.metaTitle, description: s.metaDescription, alternates: alternates(lang, '/lali/') };
};

// Atelier photographs: what each shows is in its alt; none is claimed to be the Margilan cloth or a restored suzani.
const ATELIER_MEDIA = [
  { src: img('p58'), alt: { en: 'A long black and white ikat coat', ru: 'Длинное чёрно-белое пальто из иката', uz: 'Uzun qora-oq abr palto' } },
  { hd: 'C0OTurqotiY' },
  { src: img('p140'), alt: { en: 'Gold embroidery, close up', ru: 'Золотое шитьё крупным планом', uz: 'Zardo‘zlik, yaqindan' } },
] as const;

export default async function LaliPage({ params }: PageProps<'/[lang]/lali'>) {
  const lang = (await params).lang as Locale;
  const S = section(strings, lang);
  const s = S.lali;
  const [mission, gold] = QUOTES;
  // Paris is told in full above; the list below carries the rest
  const others = SHOWS.map((x, i) => ({ ...localizeShow(x, i, lang), i })).filter((x) => x.i !== 1 && x.i !== 3);

  return (
    <article className="ll">
      <header className="ll-open under" data-tone="red">
        <p className="ll-role">{s.role}</p>
        <h1 className="ll-name">{NAME[lang]}</h1>
        <p className="ll-bio">{BIO[lang]}</p>
      </header>

      <section className="ll-words wrap" aria-labelledby="ll-words-h">
        <h2 id="ll-words-h" className="hs-h">{s.words}</h2>
        <figure className="ll-quote">
          <blockquote>{mission.text[lang].map((p) => <p key={p}>{p}</p>)}</blockquote>
          <figcaption>
            <span>{mission.by[lang]}</span>
            {lang !== 'ru' && <span>{s.translated}</span>}
            <a href={SOURCES.tg1568} target="_blank" rel="noopener">{s.sourceTelegram} <span className="sr-only">{S.newTab}</span></a>
          </figcaption>
        </figure>
      </section>

      <section className="ll-paris wrap" aria-labelledby="ll-paris-h">
        <div className="ll-paris-head">
          <h2 id="ll-paris-h" className="ll-paris-title">{s.paris}</h2>
          <p className="t-20">{s.parisIntro}</p>
        </div>
        <ol className="ll-chron">
          {PARIS.map((p) => (
            <li key={p.id} className="ll-show">
              <p className="ll-year" aria-hidden="true">{p.year}</p>
              <div className="ll-show-body">
                <p className="ll-date">{p.date[lang]}</p>
                <h3 className="ll-show-title">{p.title[lang]}</h3>
                <p className="ll-season">{p.season[lang]}</p>
                <ul className="ll-points">{p.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
                {p.partners && (
                  <dl className="ll-partners" aria-label={s.partners}>
                    {p.partners.map((x) => <div key={x.name}><dt>{x.role[lang]}</dt><dd>{x.name}</dd></div>)}
                  </dl>
                )}
                <p className="ll-show-links">
                  {p.slug && <Link href={href(lang, `/collections/${p.slug}/`)}>{s.toCollection}</Link>}
                  <span className="ll-sources">
                    {s.sources}:{' '}
                    {p.sources.map((u) => (
                      <a key={u} href={u} target="_blank" rel="noopener">{u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}<span className="sr-only"> {S.newTab}</span></a>
                    ))}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="ll-gold" data-tone="dark" aria-label={s.words}>
        <figure className="ll-quote ll-quote-gold wrap">
          <blockquote>{gold.text[lang].map((p) => <p key={p}>{p}</p>)}</blockquote>
          <figcaption>
            <span>{gold.by[lang]}</span>
            <a href={SOURCES.reel} target="_blank" rel="noopener">{s.sourceInstagram} <span className="sr-only">{S.newTab}</span></a>
          </figcaption>
        </figure>
      </section>

      <section className="ll-atelier wrap" aria-labelledby="ll-atelier-h">
        <h2 id="ll-atelier-h" className="hs-h">{s.atelier}</h2>
        <ul className="ll-crafts">
          {ATELIER[lang].map((a, i) => {
            const m = ATELIER_MEDIA[i];
            return (
              <li key={a.title}>
                <figure>
                  {'hd' in m ? <Hd code={m.hd} lang={lang} sizes="(min-width: 1024px) 30vw, 100vw" /> : <img src={m.src} alt={m.alt[lang]} width={400} height={500} loading="lazy" />}
                </figure>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ll-others wrap" aria-labelledby="ll-others-h">
        <h2 id="ll-others-h" className="hs-h">{s.otherShows}</h2>
        <ol className="ll-list">
          {others.map((x) => (
            <li key={x.i}>
              <span className="ll-list-year">{x.year}</span>
              <h3>{SHOW_SLUG[x.i] ? <Link href={href(lang, `/collections/${SHOW_SLUG[x.i]}/`)}>{x.title}</Link> : x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <nav className="ll-next wrap" aria-label={s.house}>
        <Link href={href(lang, '/house/')}>{s.house}</Link>
        <Link href={href(lang, '/visit/')}>{s.visit}</Link>
      </nav>
    </article>
  );
}
