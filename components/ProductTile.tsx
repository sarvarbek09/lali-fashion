import Link from 'next/link';
import { AddToBag } from './AddToBag';
import { Morph } from './motion/PageTransition';
import { href, t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

// 4:5 tile; the second photograph crossfades in on hover (desktop pointers only, instant under reduced motion).
// The first photograph morphs into the product page's (same name, see Morph).
// index = position in its grid: the first row loads eagerly, the first image with high priority (LCP).
export function ProductTile({ product: p, lang, index = 99 }: { product: Product; lang: Locale; index?: number }) {
  const link = href(lang, `/shop/${p.slug}/`);
  const [a, b] = p.images;
  return (
    <article className="tile">
      <Link href={link} className="tile-media" tabIndex={-1} aria-hidden="true">
        {a ? <Morph name={`piece-${p.slug}`}><img src={a.src} alt="" width={400} height={500} loading={index < 4 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} /></Morph> : <span className="pending">{t(lang).pending}</span>}
        {b && <img className="tile-alt" src={b.src} alt="" width={400} height={500} loading="lazy" />}
      </Link>
      <h3 className="tile-name"><Link href={link}>{p.name}</Link></h3>
      <p className="tile-meta t-14">{p.line}</p>
      {/* shortcut: every price is null today; format p.price here once the commerce API supplies one */}
      <p className="tile-price t-14">{t(lang).bag.price}</p>
      <AddToBag product={p} compact />
    </article>
  );
}
