import type { Metadata } from 'next';
import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';
import { COLLABS, COLLECTIONS, img } from '@/lib/data';

export const metadata: Metadata = { title: 'Collections', description: 'LALI collections, from the Gold of Bukhara couture shown in Paris to Melancholia and Spring–Summer 2026.' };

export default async function Collections({ params }: PageProps<'/[lang]/collections'>) {
  const lang = (await params).lang as Locale;
  return (
    <div className="page-top wrap">
      <p className="eyebrow">2024 — 2026</p>
      <h1>Collections</h1>
      <ul>
        {COLLECTIONS.map((c) => (
          <li key={c.slug}><Link href={href(lang, `/collections/${c.slug}/`)}>{c.title}</Link> · {c.season}</li>
        ))}
      </ul>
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
        <p className="muted small">More of the house on <Link href={href(lang, '/archive/')}>the archive wall</Link>.</p>
      </section>
    </div>
  );
}
