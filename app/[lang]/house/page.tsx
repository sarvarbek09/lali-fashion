import type { Metadata } from 'next';
import Link from 'next/link';
import Hd from '@/components/house/Hd';
import Drift from '@/components/house/Drift';
import { alternates, href, localizeCraft, localizeLook, localizeShow, section, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import ru from '@/lib/content/ru';
import uz from '@/lib/content/uz';
import { COLLABS, CRAFT, LOOKS, PRESS, SHOWS, img } from '@/lib/data';
import { BIO, NAME, PARIS, SHOW_SLUG, SOURCES } from '@/lib/lali';
import '@/components/house/house.css';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/house'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const s = section(strings, lang).house;
  return { title: s.metaTitle, description: s.metaDescription, alternates: alternates(lang, '/house/') };
};

// collaborations and press have no localize* helper in lib/i18n.ts; the translations sit in lib/content
const CONTENT = { en: null, ru, uz } as const;

export default async function House({ params }: PageProps<'/[lang]/house'>) {
  const lang = (await params).lang as Locale;
  const S = section(strings, lang);
  const s = S.house;
  const c = CONTENT[lang];
  const fw25 = PARIS.find((p) => p.id === 'fw25')!;
  const coat = localizeLook(LOOKS.find((l) => l.slug === 'green-silk-coat')!, lang);
  const zardozi = localizeCraft(CRAFT[0], 0, lang);
  const shows = SHOWS.map((x, i) => ({ ...localizeShow(x, i, lang), i }));
  const years = [...new Set(shows.map((x) => x.year))];

  return (
    <article className="hs">
      {/* the house opens on its craft: a short title band, then ornament, technique, garment */}
      <header className="hs-open under" data-tone="red">
        <h1 className="hs-title">{s.title}</h1>
        <p className="hs-designer">
          {s.designer}: <Link href={href(lang, '/lali/')}>{NAME[lang]}</Link>
        </p>
      </header>

      {/* signature: ornament, technique, garment (The Gold of Bukhara; references from ELLE Uzbekistan, see lib/lali.ts) */}
      <section className="hs-chain-sec wrap" aria-labelledby="hs-chain-h">
        <div className="hs-chain-head">
          <h2 id="hs-chain-h" className="hs-display">{s.chainTitle}</h2>
          <p className="t-20">{s.chainIntro}</p>
        </div>
        <Drift className="hs-chain">
          <li className="hs-step hs-step-1">
            <figure><Hd code="DLsxTogIRa8" lang={lang} sizes="(min-width: 1024px) 25vw, 66vw" eager /></figure>
            <h3>{s.ornament}</h3>
            <p>{fw25.points[lang][1]}</p>
          </li>
          <li className="hs-step hs-step-2">
            <figure><img src={img(CRAFT[0].img)} alt={zardozi.sub} width={400} height={500} loading="lazy" /></figure>
            <h3>{s.technique}</h3>
            <p>{zardozi.title}. {zardozi.text}</p>
          </li>
          <li className="hs-step hs-step-3">
            <figure><Hd code="DTjlwYFCMi1" lang={lang} sizes="(min-width: 1024px) 40vw, 100vw" /></figure>
            <h3>{s.garment}</h3>
            <p>{coat.name}. <Link href={href(lang, '/collections/fw25-couture/')}>{s.toCollection}</Link></p>
          </li>
        </Drift>
      </section>

      <section className="hs-crafts-sec wrap" aria-labelledby="hs-crafts-h">
        <h2 id="hs-crafts-h" className="hs-h">{s.crafts}</h2>
        <ul className="hs-crafts">
          {CRAFT.map((x, i) => {
            const k = localizeCraft(x, i, lang);
            return (
              <li key={x.title}>
                <h3 className="hs-craft-name">{k.title}</h3>
                <div className="hs-craft-text">
                  <p className="hs-craft-sub">{k.sub}</p>
                  <p>{k.text}</p>
                </div>
                <img src={img(x.img)} alt={k.sub} width={400} height={500} loading="lazy" />
              </li>
            );
          })}
        </ul>
      </section>

      {/* the house's own line about itself, once on the site, attributed */}
      <figure className="hs-bio wrap">
        <blockquote><p>{lang === 'en' ? `“${BIO.en}”` : `«${BIO[lang]}»`}</p></blockquote>
        <figcaption><a href={SOURCES.bio} target="_blank" rel="noopener">{s.bioSource}<span className="sr-only"> {S.newTab}</span></a></figcaption>
      </figure>

      <section className="hs-years-sec wrap" aria-labelledby="hs-years-h">
        <h2 id="hs-years-h" className="hs-h">{s.shows}</h2>
        <ol className="hs-years">
          {years.map((y) => (
            <li key={y} className="hs-year">
              <p className="hs-year-n" aria-hidden="true">{y}</p>
              <ol className="hs-year-shows">
                {shows.filter((x) => x.year === y).map((x) => (
                  <li key={x.i}>
                    <h3><span className="sr-only">{y}: </span>{SHOW_SLUG[x.i] ? <Link href={href(lang, `/collections/${SHOW_SLUG[x.i]}/`)}>{x.title}</Link> : x.title}</h3>
                    <p>{x.text}</p>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </section>

      <section className="hs-partners" data-tone="dark" aria-labelledby="hs-partners-h">
        <div className="wrap hs-partners-in">
          <div>
            <h2 id="hs-partners-h" className="hs-display">{s.partners}</h2>
            <p>{s.partnersOf}</p>
          </div>
          <dl>
            {fw25.partners!.map((p) => <div key={p.name}><dt>{p.role[lang]}</dt><dd>{p.name}{p.place && `, ${p.place[lang]}`}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="hs-collabs-sec wrap" aria-labelledby="hs-collabs-h">
        <h2 id="hs-collabs-h" className="hs-h">{s.collabs}</h2>
        <div className="hs-collabs">
          {COLLABS.map((x, i) => (
            <article key={x.title}>
              <div className="hs-pics">{x.imgs.map((id) => <img key={id} src={img(id)} alt="" width={400} height={500} loading="lazy" />)}</div>
              <h3>{x.title}</h3>
              <p>{c?.collabs[i].text ?? x.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hs-press-sec wrap" aria-labelledby="hs-press-h">
        <h2 id="hs-press-h" className="hs-h">{s.press}</h2>
        <ul className="hs-press">
          {PRESS.map((p, i) => (
            <li key={p.url}>
              <a href={p.url} target="_blank" rel="noopener">
                <span className="hs-press-name">{p.name}</span>
                <span className="hs-press-title">{c?.press[i].title ?? p.title}</span>
                <span className="sr-only">{S.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
