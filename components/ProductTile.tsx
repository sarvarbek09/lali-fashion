import Link from 'next/link';
import { AddToBag } from './AddToBag';
import { Morph } from './motion/PageTransition';
import { lineLabel, localProduct, pics } from './shop/view';
import { href, t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';
import './shop/shop.css';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * A couture lookbook plate on the salon wall:
 * Tall photographic frame with quiet index numeral, hover crossfade to the second angle,
 * and an integrated velvet quick-add bar that glides smoothly into view on hover.
 */
export function ProductTile({ product, lang, index = 99, size = 'default' }: { product: Product; lang: Locale; index?: number; size?: 'default' | 'large' }) {
  const p = localProduct(product, lang);
  const link = href(lang, `/shop/${p.slug}/`);
  const [a, b] = pics(product, lang);
  const large = size === 'large';
  const sizes = large ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 32vw, 50vw';

  return (
    <article className={`tile ptile${large ? ' is-large' : ''}`}>
      <div className="ptile-stage">
        <Link href={link} className="ptile-media" tabIndex={-1} aria-hidden="true">
          {index < 99 && <span className="ptile-num" aria-hidden="true">{pad(index + 1)}</span>}
          {a ? (
            <Morph name={`piece-${p.slug}`}>
              <img
                src={a.src}
                srcSet={a.srcSet}
                sizes={a.srcSet && sizes}
                alt=""
                width={a.w}
                height={a.h}
                loading={index < 4 ? 'eager' : 'lazy'}
                fetchPriority={index < 2 ? 'high' : undefined}
              />
            </Morph>
          ) : (
            <span className="pending">{t(lang).pending}</span>
          )}
          {b && (b.big || !large) && (
            <img className="ptile-alt" src={b.src} srcSet={b.srcSet} sizes={b.srcSet && sizes} alt="" width={b.w} height={b.h} loading="lazy" />
          )}
        </Link>
        <div className="ptile-bar">
          <AddToBag product={p} compact />
        </div>
      </div>

      <div className="ptile-text">
        <h3 className="tile-name"><Link href={link}>{p.name}</Link></h3>
        <div className="ptile-sub">
          <p className="ptile-meta">{lineLabel(p.line, lang)}</p>
          <p className="ptile-price">{t(lang).bag.price}</p>
        </div>
      </div>
    </article>
  );
}
