import type { Metadata } from 'next';
import Link from 'next/link';
import Hd from '@/components/house/Hd';
import { alternates, href, section, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import { img } from '@/lib/data';
import { ATELIER, NAME, PARIS, QUOTES, SOURCES } from '@/lib/lali';
import { BtnOrb } from '@/components/BtnOrb';
import '@/components/house/house.css';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/lali'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const s = section(strings, lang).lali;
  return { title: s.metaTitle, description: s.metaDescription, alternates: alternates(lang, '/lali/') };
};

// Real LALI atelier & couture photographs from lib/media.ts and lib/data.ts
const ATELIER_MEDIA = [
  { hd: 'DYBc6AGiOH7' },
  { hd: 'C0OTurqotiY' },
  { src: img('p140'), alt: { en: 'Gold embroidery, close up', ru: 'Золотое шитьё крупным планом', uz: 'Zardo‘zlik, yaqindan' } },
] as const;

export default async function LaliPage({ params }: PageProps<'/[lang]/lali'>) {
  const lang = (await params).lang as Locale;
  const S = section(strings, lang);
  const s = S.lali;
  const [mission, gold] = QUOTES;

  return (
    <article className="ll">
      {/* Editorial Monograph Cover: asymmetric 12-column spread with real atelier photography and mission voice */}
      <header className="ll-cover under" data-tone="dark">
        <div className="wrap ll-cover-grid">
          <div className="ll-cover-copy">
            <p className="ll-role">{s.role}</p>
            <h1 className="ll-name">{NAME[lang]}</h1>
            <figure className="ll-cover-quote">
              <blockquote>{mission.text[lang].map((p) => <p key={p}>{p}</p>)}</blockquote>
              <figcaption>
                <span>{mission.by[lang]}</span>
                {lang !== 'ru' && <span>{s.translated}</span>}
                <a href={SOURCES.tg1568} target="_blank" rel="noopener">
                  {s.sourceTelegram} <span className="sr-only">{S.newTab}</span>
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="ll-cover-media">
            <figure className="ll-cover-pic ll-cover-pic--main" data-parallax>
              <Hd code="DTjlwYFCMi1" lang={lang} sizes="(min-width: 1024px) 38vw, 100vw" eager />
            </figure>
            <figure className="ll-cover-pic ll-cover-pic--accent">
              <Hd code="DYBc6AGiOH7" lang={lang} sizes="(min-width: 1024px) 22vw, 60vw" />
            </figure>
          </div>
        </div>
      </header>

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
                    {p.partners.map((x) => <div key={x.name}><dt>{x.role[lang]}</dt><dd>{x.name}{x.place && `, ${x.place[lang]}`}</dd></div>)}
                  </dl>
                )}
                <p className="ll-show-links">
                  {p.slug && (
                    <Link href={href(lang, `/collections/${p.slug}/`)} className="atelier-btn">
                      <span>{s.toCollection}</span>
                      <BtnOrb />
                    </Link>
                  )}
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

      <section className="ll-gold" data-tone="dark">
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
                  {'hd' in m ? <Hd code={m.hd} lang={lang} sizes="(min-width: 1024px) 42vw, 100vw" /> : <img className="ll-cap" src={m.src} alt={m.alt[lang]} width={501} height={672} loading="lazy" />}
                </figure>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <nav className="ll-next wrap" aria-label={s.house}>
        <Link href={href(lang, '/house/')}><span>{s.house}</span><BtnOrb /></Link>
        <Link href={href(lang, '/visit/')}><span>{s.visit}</span><BtnOrb /></Link>
      </nav>
    </article>
  );
}
