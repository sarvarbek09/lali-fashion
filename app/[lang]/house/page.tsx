import type { Metadata } from 'next';
import { alternates, type Locale } from '@/lib/i18n';
import { COLLABS, CRAFT, PRESS, SHOWS, img } from '@/lib/data';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/house'>): Promise<Metadata> => ({
  title: 'The House', description: 'LALI Fashion House in Tashkent: the designer Lali Fazylova, the crafts behind the clothes, and the shows from Moscow to Paris and Urumqi.',
  alternates: alternates((await params).lang as Locale, '/house/'),
});

export default function House() {
  return (
    <div className="wrap page house">
      <section className="house-intro" aria-labelledby="h-h">
        <div className="house-text">
          <p className="label">LALI Fashion House · Tashkent</p>
          <h1 id="h-h">Old needlework, worn now.</h1>
          <p className="t-20">LALI is the Tashkent fashion house of designer Lali Fazylova, making couture and ready-to-wear for women and men, and textiles for the home under LALI Home.</p>
          <p>The house says its first aim is to support and revive the craft and textile heritage of Uzbekistan, with sustainable production in its ateliers and workshops. Its research into old sewing techniques, lost patterns and cuts has made the house a place to experiment with the sewing traditions of the East.</p>
          <p>Its gold embroidery is stitched by gulbur masters; ikat and suzani run through the ready-to-wear. The red of the house is LAL, the ruby.</p>
        </div>
        <img src={img('p148')} alt="An embroiderer stitching flowers in coloured thread" width={800} height={1000} />
      </section>

      <section aria-labelledby="hc-h">
        <h2 id="hc-h" className="t-20 house-h">The crafts</h2>
        <ul className="house-crafts">
          {CRAFT.map((c) => (
            <li key={c.title}>
              <img src={img(c.img)} alt={c.sub} width={400} height={500} loading="lazy" />
              <h3 className="t-20">{c.title}</h3>
              <p className="t-14">{c.sub}</p>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hs-h">
        <h2 id="hs-h" className="t-20 house-h">Shows and moments</h2>
        <ol className="house-shows">
          {SHOWS.map((s) => (
            <li key={s.title}>
              <span className="t-14">{s.year}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="hk-h">
        <h2 id="hk-h" className="t-20 house-h">Collaborations</h2>
        <div className="house-collabs">
          {COLLABS.map((c) => (
            <article key={c.title}>
              <div className="house-pics">{c.imgs.map((x) => <img key={x} src={img(x)} alt="" width={400} height={500} loading="lazy" />)}</div>
              <h3 className="t-20">{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="hp-h">
        <h2 id="hp-h" className="t-20 house-h">Press</h2>
        <ul className="house-press">
          {PRESS.map((p) => (
            <li key={p.url}>
              <a href={p.url} target="_blank" rel="noopener"><span className="t-14">{p.name}</span><span>{p.title}</span></a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
