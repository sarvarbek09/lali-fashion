import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { alternates, href, localizeCollection, section, t, type Locale } from '@/lib/i18n';
import show from '@/lib/i18n-strings/sections/show';
import { ProductTile } from '@/components/ProductTile';
import { listCollections, listProducts } from '@/lib/catalog';
import { img } from '@/lib/data';
import { hdSrc } from '@/lib/media';
import { Opening } from '@/components/show/Opening';
import { Looks } from '@/components/show/Looks';
import { Source } from '@/components/show/Source';
import { Quote } from '@/components/show/Quote';
import { Photo } from '@/components/show/Photo';
import { HERO, SOURCE, stageFrames, storyPhotos, toneOf } from '@/components/show/data';
import { Film, type FilmFrame } from '@/components/home/Film';
import { ADRAS_CLOTH } from '@/components/home/copy';
import '@/components/home/home.css';

export const dynamicParams = false;
export const generateStaticParams = () => listCollections().map((c) => ({ slug: c.slug }));

const GOLD = 'fw25-couture';

export async function generateMetadata({ params }: PageProps<'/[lang]/collections/[slug]'>): Promise<Metadata> {
  const { slug, lang: l } = await params;
  const lang = l as Locale;
  const base = listCollections().find((x) => x.slug === slug);
  if (!base) return {};
  const c = localizeCollection(base, lang);
  return {
    title: c.title,
    description: `${c.season}. ${c.lede}`,
    openGraph: { images: [hdSrc(HERO[slug], 1440)] },
    alternates: alternates(lang, `/collections/${slug}/`),
  };
}

export default async function ShowPage({ params }: PageProps<'/[lang]/collections/[slug]'>) {
  const { slug, lang: l } = await params;
  const lang = l as Locale;
  const all = listCollections();
  const i = all.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const base = all[i];
  const c = localizeCollection(base, lang);
  const next = localizeCollection(all[(i + 1) % all.length], lang);
  const s = section(show, lang);
  const d = t(lang).collections;
  const tone = toneOf(slug);
  const gold = slug === GOLD;
  const frames = stageFrames(base, lang);
  const photos = storyPhotos(base, lang);
  const pieces = listProducts({ collection: slug });
  // the collection as a film: its cover, then its looks, full screen, cut by the adras bleed
  const film: FilmFrame[] = [
    { src: hdSrc(HERO[slug], 1440), alt: '', k: c.title, t: c.lede },
    ...frames.slice(0, 4).map((f) => ({ src: hdSrc(f.code, 1440), alt: f.media.alt[lang], k: c.title, cap: f.name })),
  ];

  return (
    <div className="show-page" data-collection={slug}>
      {/* shortcut: below 900px the aperture opens from ~40vw to full width; 260px picks the 800w file at 3x (1.46x upscale once
          fully open) to keep mobile LCP under 2.5 s. Use a 1080w rendition here once scripts/build-hd-images.py makes one. */}
      <Opening tone={tone} photo={<Photo code={HERO[slug]} lang={lang} sizes="(min-width: 900px) 100vw, 260px" eager />}>
        <h1 className="op-title">{c.title}</h1>
        <div className="op-meta op-fade">
          <p className="op-season">{c.season}</p>
          <p>{gold ? s.gold.shown : c.place}</p>
        </div>
      </Opening>

      <section className="story">
        <p className="story-lede">{c.lede}</p>
        <div className="story-body">{c.body.map((b) => <p key={b}>{b}</p>)}</div>
        {photos.map((m, k) => (
          <figure key={m.code} className={`story-ph story-ph-${k}`}>
            <Photo code={m.code} lang={lang} sizes="(min-width: 900px) 34vw, 70vw" />
          </figure>
        ))}
      </section>

      {film.length > 2 && <Film label={c.title} disp={hdSrc(ADRAS_CLOTH, 800)} frames={film} />}

      {gold && (
        <>
          <Source
            id="source"
            mural={<Photo code={SOURCE.mural} lang={lang} sizes="(min-width: 900px) 30vw, 70vw" />}
            garment={<Photo code={SOURCE.garment} lang={lang} sizes="(min-width: 900px) 30vw, 70vw" />}
          >
            <h2 className="src-h">{s.gold.source}</h2>
            <p>{s.gold.research}</p>
          </Source>
          <Quote lines={s.gold.quote} by={s.gold.quoteBy} />
        </>
      )}

      {frames.length > 0 && <Looks frames={frames} lang={lang} heading={s.looks} viewPiece={s.viewPiece} />}

      {pieces.length > 0 && (
        <section className="wrap col-pieces" aria-labelledby="cp-h">
          <h2 id="cp-h" className="sec-h">{d.pieces(c.title)}</h2>
          <div className="tiles">{pieces.map((p, k) => <ProductTile key={p.slug} product={p} lang={lang} index={k + 4} />)}</div>
        </section>
      )}

      {gold && (
        <section className="wrap credits">
          <p>{s.gold.jewellery}</p>
          <p>{s.gold.patronage}</p>
        </section>
      )}

      <section className="wrap sheet-sec" aria-labelledby="ph-h">
        <h2 id="ph-h" className="sec-h">{s.photos}</h2>
        <div className="col-photos">
          {base.images.filter((x) => x !== base.cover).map((x, k) => (
            <img key={x} src={img(x)} alt={d.photo(c.title, k + 2)} width={400} height={500} loading="lazy" decoding="async" />
          ))}
        </div>
      </section>

      <Link href={href(lang, `/collections/${next.slug}/`)} className="col-next" data-tone={toneOf(next.slug)}>
        <span className="col-next-label">{d.next}</span>
        <span className="col-next-title">{next.title}</span>
        <span className="col-next-meta">{next.season}</span>
      </Link>
    </div>
  );
}
