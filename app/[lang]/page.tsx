import type { Metadata } from 'next';
import Link from 'next/link';
import { alternates, href, localizeCollection, localizeCraft, localizeLook, localizeShow, type Locale } from '@/lib/i18n';
import { listCollections } from '@/lib/catalog';
import { CRAFT, LOOKS, SHOWS, img } from '@/lib/data';
import { getMedia, hdSrc, mediaFor } from '@/lib/media';
import { HERO, LOOK_OF } from '@/components/show/data';
import { ADRAS_CLOTH, COPY, FILM, FINALE, RING } from '@/components/home/copy';
import { Runway, type RingItem } from '@/components/home/Runway';
import { HomeMotion } from '@/components/home/HomeMotion';
import { SilkAtelier } from '@/components/home/SilkAtelierGL';
import { Film, type FilmFrame } from '@/components/home/Film';
import { Flip } from '@/components/home/Flip';
import { BtnOrb } from '@/components/BtnOrb';
import '@/components/home/home.css';

const GOLD = 'fw25-couture';

export const generateMetadata = async ({ params }: PageProps<'/[lang]'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const c = COPY[lang];
  return { title: { absolute: c.metaTitle }, description: c.description, alternates: alternates(lang, '/') };
};

const pad = (n: number) => String(n).padStart(2, '0');

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Locale;
  const c = COPY[lang];
  const collections = listCollections().map((x) => localizeCollection(x, lang));
  const byslug = Object.fromEntries(collections.map((x) => [x.slug, x]));

  const ring: RingItem[] = RING.map((code) => {
    const m = getMedia(code)!;
    const col = byslug[m.collection!];
    const look = LOOKS.find((l) => l.slug === LOOK_OF[code]);
    return {
      src: hdSrc(code, 800),
      still: hdSrc(code, 800),
      name: look ? localizeLook(look, lang).name : col.title,
      show: col.title,
      href: href(lang, look ? `/shop/${look.slug}/` : `/collections/${col.slug}/`),
    };
  });

  const shows = SHOWS.map((s, i) => localizeShow(s, i, lang));
  const crafts = CRAFT.map((s, i) => localizeCraft(s, i, lang));
  const gold = byslug[GOLD];
  const film: FilmFrame[] = FILM.map((code, i) => {
    const m = getMedia(code)!;
    const look = LOOKS.find((l) => l.slug === LOOK_OF[code]);
    const act = c.acts[i];
    return act
      ? { src: hdSrc(code, 1440), alt: m.alt[lang], k: act.k, t: act.t }
      : { src: hdSrc(code, 1440), alt: m.alt[lang], k: byslug[m.collection!].title, cap: look ? localizeLook(look, lang).name : undefined };
  });

  const marqueeLine = `LALI — ${c.city} — ${c.goldKicker} — ${c.adrasKicker} — `;

  return (
    <HomeMotion>
      <Runway items={ring} text={{ loading: c.loading, kicker: c.kicker, city: c.city, scroll: c.scroll, look: c.look, house: c.kicker, hero: c.hero }} />

      {/* the film: full-screen photographs cut by a dye bleed shaped by real Margilan adras */}
      <Film label={c.acts[0].k} disp={hdSrc(ADRAS_CLOTH, 800)} frames={film} />

      {/* collections: pinned horizontal runway with velocity skew and stop-motion preview */}
      <section className="rl" data-tone="dark" aria-labelledby="rl-h">
        <div className="rl-pin">
          <header className="rl-head">
            <h2 id="rl-h" className="rl-title"><span data-rise>{c.collections}</span></h2>
            <p className="rl-sub">{c.collectionsSub}</p>
          </header>
          <ol className="rl-track">
            {collections.map((col, i) => {
              const m = getMedia(HERO[col.slug]);
              const frames = [HERO[col.slug], ...mediaFor(col.slug).map((x) => x.code).filter((x) => x !== HERO[col.slug])].slice(0, 8);
              return (
                <li key={col.slug} className="rl-card" data-cursor="explore">
                  <Link href={href(lang, `/collections/${col.slug}/`)}>
                    <span className="rl-num" aria-hidden="true">{pad(i + 1)}</span>
                    <Flip className="rl-frame" hover=".rl-card" srcs={frames.map((x) => hdSrc(x, 800))} alt={m?.alt[lang] ?? col.title} />
                    <span className="rl-meta">
                      <span className="rl-name">{col.title}</span>
                      <span className="rl-season">{col.season}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          <span className="rl-bar" aria-hidden="true"><i /></span>
        </div>
      </section>

      {/* zardozi: gold thread stitched down the section, 3D silk sheen + jeweller's loupe, four crafts */}
      <section className="gd" data-tone="dark" aria-labelledby="gd-h">
        <svg className="gd-thread" viewBox="0 0 1440 1600" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 1180 -40 C 980 240, 1260 520, 740 760 C 260 980, 560 1320, 320 1640" />
          <path className="gd-thread-2" d="M 1180 -40 C 980 240, 1260 520, 740 760 C 260 980, 560 1320, 320 1640" />
        </svg>

        <div className="gd-copy">
          <p className="gd-kicker">{c.goldKicker}</p>
          <h2 id="gd-h" className="gd-title">
            <span className="gd-tl"><span data-rise>{c.goldTitle[0]}</span></span>
            <span className="gd-tl"><em data-rise>{c.goldTitle[1]}</em></span>
          </h2>
          <p className="gd-text">{c.goldText}</p>
          <Link className="gd-link" href={href(lang, `/collections/${GOLD}/`)} data-magnetic>
            <span className="btn-roll">
              <span>{gold.title}</span>
              <span aria-hidden="true">{gold.title}</span>
            </span>
            <BtnOrb />
          </Link>
        </div>

        <SilkAtelier code="DTjlwYFCMi1" alt={getMedia('DTjlwYFCMi1')!.alt[lang]} hint={c.loupe} />

        {/* four crafts as panels of cloth */}
        <ol className="gd-crafts" aria-label={c.crafts}>
          {crafts.map((cr, i) => (
            <li key={cr.title} className="gd-craft" tabIndex={0} data-cursor="view">
              <img className="gd-craft-pic" src={img(cr.img)} alt="" loading="lazy" />
              <span className="gd-craft-n">{pad(i + 1)}</span>
              <span className="gd-craft-v" aria-hidden="true">{cr.title}</span>
              <span className="gd-craft-body">
                <span className="gd-craft-s">{cr.sub}</span>
                <span className="gd-craft-t">{cr.title}</span>
                <span className="gd-craft-x">{cr.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* shows: architectural ledger; hovered show's photograph follows the pointer */}
      <section className="sw" data-tone="dark" aria-labelledby="sw-h">
        <header className="sw-head">
          <h2 id="sw-h" className="sw-title"><span data-rise>{c.shows}</span></h2>
          <p className="sw-sub">{c.showsSub}</p>
        </header>
        <ol className="sw-list">
          {shows.map((s, i) => (
            <li key={i} className="sw-row" data-img={s.img ? img(s.img) : ''}>
              <span className="sw-year">{s.year}</span>
              <span className="sw-name"><span>{s.title}</span></span>
              <span className="sw-text">{s.text}</span>
            </li>
          ))}
        </ol>
        <div className="sw-float" aria-hidden="true"><img alt="" /></div>
      </section>

      {/* finale: kinetic editorial marquee + the way into the boutique */}
      <section className="fn" data-tone="dark" aria-labelledby="fn-h">
        <img className="fn-bg" src={hdSrc(FINALE, 1440)} alt="" loading="lazy" />
        <div className="fn-marquee" data-marquee aria-hidden="true">
          <span>{marqueeLine}</span>
          <span>{marqueeLine}</span>
          <span>{marqueeLine}</span>
        </div>
        <div className="fn-body">
          <p className="fn-kicker">{c.visitKicker}</p>
          <h2 id="fn-h" className="fn-title">
            <span className="fn-tl"><span data-rise>{c.visitTitle[0]}</span></span>
            <span className="fn-tl"><em data-rise>{c.visitTitle[1]}</em></span>
          </h2>
          <p className="fn-addr">{c.address}</p>
          <div className="fn-ctas">
            <Link href={href(lang, '/visit/')} className="fn-btn fn-btn--solid" data-magnetic>
              <span className="btn-roll">
                <span>{c.visit}</span>
                <span aria-hidden="true">{c.visit}</span>
              </span>
              <BtnOrb />
            </Link>
            <Link href={href(lang, '/shop/')} className="fn-btn" data-magnetic>
              <span className="btn-roll">
                <span>{c.shop}</span>
                <span aria-hidden="true">{c.shop}</span>
              </span>
              <BtnOrb />
            </Link>
          </div>
          <p className="fn-note">{c.prices}</p>
        </div>
      </section>
    </HomeMotion>
  );
}
