import Link from 'next/link';
import { ProductTile } from '@/components/ProductTile';
import { getProduct } from '@/lib/catalog';
import { href, type Locale } from '@/lib/i18n';
import { COLLECTIONS, CRAFT, SHOWS, img } from '@/lib/data';

// Interim homepage: existing content, plain markup. The diptych homepage replaces this in a later task.
const FEATURED = ['green-silk-coat', 'ruby-velvet-zardozi-jacket', 'navy-velvet-chapan', 'coral-ikat-coat', 'ruby-taffeta-bow-dress', 'pink-silk-coat', 'miniature-sweater', 'ikat-pyramid-bag', 'black-coat-rose-stripes'];

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Locale;
  return (
    <div className="wrap">
      <h1>LALI</h1>
      <p>A Tashkent fashion house working in Bukhara gold, ikat and suzani.</p>
      <p>LALI Fashion House makes couture and ready-to-wear under the designer Lali Fazylova. Its ateliers study old sewing techniques, lost patterns and cuts, and set them in clothes made today.</p>
      <Link href={href(lang, '/house/')}>Read about the house</Link>

      <section aria-labelledby="cols-h">
        <h2 id="cols-h">Collections</h2>
        <ul>
          {COLLECTIONS.map((c) => (
            <li key={c.slug}><Link href={href(lang, `/collections/${c.slug}/`)}>{c.title}</Link> · {c.season}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pieces-h">
        <h2 id="pieces-h">Pieces from the atelier</h2>
        {FEATURED.map((s) => <ProductTile key={s} product={getProduct(s)!} lang={lang} />)}
      </section>

      <section aria-labelledby="craft-h">
        <h2 id="craft-h">Four crafts</h2>
        {CRAFT.map((c) => (
          <article key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.sub}</p>
            <p>{c.text}</p>
            <img src={img(c.img)} alt={`${c.title}: ${c.sub}`} loading="lazy" />
          </article>
        ))}
      </section>

      <section aria-labelledby="shows-h">
        <h2 id="shows-h">On the runway</h2>
        <ol>
          {SHOWS.map((s) => (
            <li key={s.title}>{s.year} · {s.title} · {s.text}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
