import HomeHero from '@/components/HomeHero';
import CollectionIndex from '@/components/CollectionIndex';
import Lookbook from '@/components/Lookbook';
import TLink from '@/components/TLink';
import { Marquee, Parallax, Reveal, Statement } from '@/components/Motion';
import { COLLECTIONS, CRAFT, LOOKS, SHOWS, img } from '@/lib/data';

const FEATURED = ['green-silk-coat', 'ruby-velvet-zardozi-jacket', 'navy-velvet-chapan', 'coral-ikat-coat', 'ruby-taffeta-bow-dress', 'pink-silk-coat', 'miniature-sweater', 'ikat-pyramid-bag', 'black-coat-rose-stripes'];

export default function Home() {
  return (
    <>
      <HomeHero />

      <Marquee items={COLLECTIONS.map((c) => c.title)} />

      <section className="intro wrap">
        <p className="eyebrow">The house</p>
        <div className="intro-grid">
          <Reveal text="A Tashkent fashion house working in Bukhara gold, ikat and suzani." className="display" />
          <div className="intro-side">
            <p>LALI Fashion House makes couture and ready-to-wear under the designer Lali Fazylova. Its ateliers study old sewing techniques, lost patterns and cuts, and set them in clothes made today.</p>
            <TLink className="u" href="/house/">Read about the house →</TLink>
          </div>
        </div>
        <div className="intro-pics">
          <Parallax src={img('p140')} alt="Close-up of gold zardozi embroidery on black velvet" className="ip-a" />
          <Parallax src={img('p163')} alt="A suzani frame bag held against an ikat coat" className="ip-b" amount={18} />
          <Parallax src={img('p117')} alt="The red LALISTORE pop-up at the Bukhara Biennale" className="ip-c" />
        </div>
      </section>

      <section className="home-cols" aria-labelledby="cols-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="cols-h" className="eyebrow">Collections</h2>
            <TLink className="u small" href="/collections/">All collections</TLink>
          </div>
          <CollectionIndex />
        </div>
      </section>

      <Statement
        text="“Our primary mission is to support and revive Uzbekistan’s craft and textile heritage.”"
        cite="Lali Fazylova, founder, to ELLE Uzbekistan"
      />

      <Lookbook title="Pieces from the atelier" looks={FEATURED.map((s) => LOOKS.find((l) => l.slug === s)!)} />

      <section className="craft wrap" aria-labelledby="craft-h">
        <h2 id="craft-h" className="eyebrow">Four crafts</h2>
        <div className="craft-list">
          {CRAFT.map((c, i) => (
            <article key={c.title} className="craft-item">
              <span className="craft-n">0{i + 1}</span>
              <div className="craft-text">
                <Reveal as="h3" text={c.title} className="craft-t" />
                <p className="eyebrow">{c.sub}</p>
                <p>{c.text}</p>
              </div>
              <Parallax src={img(c.img)} alt={`${c.title}: ${c.sub}`} className="craft-pic" />
            </article>
          ))}
        </div>
      </section>

      <section className="shows" aria-labelledby="shows-h">
        <div className="wrap">
          <h2 id="shows-h" className="eyebrow">On the runway</h2>
          <ol className="shows-list">
            {SHOWS.map((s) => (
              <li key={s.title}>
                <span className="shows-y">{s.year}</span>
                <span className="shows-t">{s.title}</span>
                <span className="shows-x">{s.text}</span>
                {s.img && <img src={img(s.img)} alt="" loading="lazy" />}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
