import { Spread, Rows } from '@/components/Spread';
import { StoryStrip } from '@/components/StoryStrip';
import { PageTurn } from '@/components/PageTurn';
import { Pending } from '@/components/Pending';
import { listCollections, listProducts, type Craft } from '@/lib/catalog';
import type { Metadata } from 'next';
import { alternates, href, t, type Locale } from '@/lib/i18n';
import { CRAFT, HOUSE, SHOWS, img } from '@/lib/data';

const BIENNALE = SHOWS.find((s) => s.img === 'p117')!;
const craftOf = (title: string): Craft | null => (['Zardozi', 'Ikat', 'Suzani'].includes(title) ? (title as Craft) : null);

export const generateMetadata = async ({ params }: PageProps<'/[lang]'>): Promise<Metadata> => ({ alternates: alternates((await params).lang as Locale, '/') });

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang).home;
  const collections = listCollections();

  // the right leaf of a story: a label, the rows, and (mobile) the pill + sheet with the same rows
  const shop = (title: string, products: ReturnType<typeof listProducts>, eager = 0, note?: string) => (
    <>
      <p className="label">{s.piecesIn(title, products.length)}</p>
      {note && <p className="t-14">{note}</p>}
      <Rows products={products} lang={lang} eager={eager} />
      <StoryStrip title={title} pill={s.shopStory(products.length)} close={t(lang).nav.close}>
        <Rows products={products} lang={lang} />
      </StoryStrip>
    </>
  );

  return (
    <>
      <h1 className="sr-only">{s.title}</h1>
      <PageTurn count={collections.length + CRAFT.length}>
        {collections.map((c, i) => (
          <Spread
            key={c.slug} kind="collection" id={`story-${c.slug}`} morph={`col-${c.slug}`} title={c.title} meta={`${c.season} · ${c.place}`} line={c.lede}
            image={{ src: img(c.cover), alt: s.cover(c.title) }} eager={i === 0}
            link={{ href: href(lang, `/collections/${c.slug}/`), label: s.readStory }}
          >
            {shop(c.title, listProducts({ collection: c.slug }), i === 0 ? 2 : 0)}
          </Spread>
        ))}
        {CRAFT.map((c) => {
          const craft = craftOf(c.title);
          const products = craft ? listProducts({ craft }) : [];
          const provisional = products.some((p) => p.crafts.some((k) => k.craft === craft && k.provisional));
          return (
            <Spread key={c.title} kind="craft" id={`craft-${c.img}`} title={c.title} meta={c.sub} line={c.text} image={{ src: img(c.img), alt: `${c.title}: ${c.sub}` }}>
              {craft ? shop(c.title, products, 0, provisional ? t(lang).product.craftTbc(craft) : undefined) : (
                <figure className="show">
                  <img src={img(BIENNALE.img!)} alt={BIENNALE.title} width={400} height={500} loading="lazy" />
                  <figcaption>
                    <p className="label">{s.shown} · {BIENNALE.year}</p>
                    <h3 className="t-20">{BIENNALE.title}</h3>
                    <p>{BIENNALE.text}</p>
                  </figcaption>
                </figure>
              )}
            </Spread>
          );
        })}
      </PageTurn>
      <section className="visit wrap" aria-labelledby="visit-h">
        <h2 id="visit-h" className="t-28">{s.visit}</h2>
        <p>{HOUSE.address}</p>
        <p><Pending label={s.hoursTbc} /></p>
        <a href={HOUSE.map} target="_blank" rel="noopener">{s.map}</a>
      </section>
    </>
  );
}
