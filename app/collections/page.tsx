import type { Metadata } from 'next';
import CollectionIndex from '@/components/CollectionIndex';
import { Reveal } from '@/components/Motion';
import TLink from '@/components/TLink';
import { COLLABS, img } from '@/lib/data';

export const metadata: Metadata = { title: 'Collections', description: 'LALI collections, from the Gold of Bukhara couture shown in Paris to Melancholia and Spring–Summer 2026.' };

export default function Collections() {
  return (
    <div className="page-top wrap">
      <p className="eyebrow">2024 — 2026</p>
      <Reveal as="h1" text="Collections" className="page-h" />
      <CollectionIndex />
      <section className="collabs" aria-labelledby="collab-h">
        <h2 id="collab-h" className="eyebrow">Collaborations</h2>
        <div className="collab-grid">
          {COLLABS.map((c) => (
            <article key={c.title} className="collab">
              <div className="collab-pics">{c.imgs.map((s) => <img key={s} src={img(s)} alt="" loading="lazy" />)}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
        <p className="muted small">More of the house on <TLink className="u" href="/archive/">the archive wall</TLink>.</p>
      </section>
    </div>
  );
}
