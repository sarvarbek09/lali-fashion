import Link from 'next/link';
import { AddToBag } from './AddToBag';
import { Morph } from './motion/PageTransition';
import { lineLabel, localProduct, pics } from './shop/view';
import { href, t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';
import './shop/shop.css';

/**
 * A piece on the salon wall: photograph, name, line, the honest price line and a quiet Add.
 * The second photograph crossfades in on hover (fine pointers only, instant under reduced motion); no zoom.
 * The first photograph morphs into the product page's (same name, see Morph).
 *
 * Props (backward compatible): product, lang, index = position in its grid (the first row loads eagerly, at high
 * priority, for LCP). Optional `size`: 'large' spans two columns (two rows from 1024px inside a .wall); use it only
 * for pieces whose first photograph is sharp enough (`pics(p)[0].big`), the wall decides that.
 */
export function ProductTile({ product, lang, index = 99, size = 'default' }: { product: Product; lang: Locale; index?: number; size?: 'default' | 'large' }) {
  const p = localProduct(product, lang);
  const link = href(lang, `/shop/${p.slug}/`);
  const [a, b] = pics(product, lang);
  const large = size === 'large';
  const sizes = large ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw';
  return (
    <article className={`tile ptile${large ? ' is-large' : ''}`}>
      <Link href={link} className="ptile-media" tabIndex={-1} aria-hidden="true">
        {a ? (
          <Morph name={`piece-${p.slug}`}>
            <img src={a.src} srcSet={a.srcSet} sizes={a.srcSet && sizes} alt="" width={a.w} height={a.h}
              loading={index < 4 ? 'eager' : 'lazy'} fetchPriority={index < 2 ? 'high' : undefined} />
          </Morph>
        ) : <span className="pending">{t(lang).pending}</span>}
        {b && <img className="ptile-alt" src={b.src} srcSet={b.srcSet} sizes={b.srcSet && sizes} alt="" width={b.w} height={b.h} loading="lazy" />}
      </Link>
      <div className="ptile-text">
        <h3 className="tile-name"><Link href={link}>{p.name}</Link></h3>
        <p className="ptile-meta">{lineLabel(p.line, lang)}</p>
        {/* shortcut: every price is null today; format the commerce API's price here once it supplies one */}
        <p className="ptile-meta">{t(lang).bag.price}</p>
        <AddToBag product={p} compact />
      </div>
    </article>
  );
}
