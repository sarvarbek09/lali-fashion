import type { Metadata } from 'next';
import { Parallax, Reveal } from '@/components/Motion';
import { CRAFT, PRESS, SHOWS, img } from '@/lib/data';

export const metadata: Metadata = { title: 'The House', description: 'LALI Fashion House in Tashkent: the designer Lali Fazylova, the crafts behind the clothes, and the shows from Moscow to Paris and Urumqi.' };

export default function House() {
  return (
    <>
      <section className="house-hero wrap page-top">
        <p className="eyebrow">LALI Fashion House · Tashkent</p>
        <Reveal as="h1" text="Old needlework, worn now." className="page-h" />
        <div className="house-split">
          <Parallax src={img('p148')} alt="An embroiderer stitching flowers in coloured thread" className="house-pic" />
          <div className="house-text">
            <p className="lead">LALI is the Tashkent fashion house of designer Lali Fazylova, making couture and ready-to-wear for women and men, and textiles for the home under LALI Home.</p>
            <p>The house says its first aim is to support and revive the craft and textile heritage of Uzbekistan, with sustainable production in its ateliers and workshops. Its research into old sewing techniques, lost patterns and cuts has made the house a place to experiment with the sewing traditions of the East.</p>
            <p>Its gold embroidery is stitched by gulbur masters; ikat and suzani run through the ready-to-wear. The red of the house is LAL, the ruby.</p>
          </div>
        </div>
      </section>

      <section className="wrap house-craft" aria-labelledby="hc-h">
        <h2 id="hc-h" className="eyebrow">The crafts</h2>
        <div className="hc-grid">
          {CRAFT.map((c) => (
            <article key={c.title}>
              <Parallax src={img(c.img)} alt={c.sub} className="hc-pic" />
              <h3>{c.title}</h3>
              <p className="muted">{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shows wrap" aria-labelledby="t-h">
        <h2 id="t-h" className="eyebrow">Shows and moments</h2>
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
      </section>

      <section className="wrap press" aria-labelledby="p-h">
        <h2 id="p-h" className="eyebrow">Press</h2>
        <ul>
          {PRESS.map((p) => (
            <li key={p.url}><a href={p.url} target="_blank" rel="noopener"><span className="muted">{p.name}</span><span>{p.title}</span><span aria-hidden="true">↗</span></a></li>
          ))}
        </ul>
      </section>
    </>
  );
}
