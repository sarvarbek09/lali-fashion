import Link from 'next/link';
import { AddToBag } from './AddToBag';
import { Morph } from './motion/PageTransition';
import { href, t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

/** One diptych spread: story leaf (ink) on the left, shop leaf (ivory) on the right. Server-rendered; PageTurn only adds classes. */
export function Spread({ kind, id, title, meta, line, image, eager = false, link, level = 2, morph, children }: {
  kind: 'collection' | 'craft'; id: string; title: string; meta: string; line: string; level?: 1 | 2; morph?: string;
  image: { src: string; alt: string }; eager?: boolean; link?: { href: string; label: string }; children: React.ReactNode;
}) {
  const H = level === 1 ? 'h1' : 'h2';
  const pic = <img src={image.src} alt={image.alt} width={800} height={1000} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />;
  return (
    <article className="spread" data-kind={kind} aria-labelledby={id}>
      <div className="leaf-l">
        {morph ? <Morph name={morph}>{pic}</Morph> : pic}
        <div className="leaf-text">
          <H id={id} className="t-28">{title}</H>
          <p className="t-14">{meta}</p>
          <p className="story">{line}</p>
          {link && <Link href={link.href}>{link.label}</Link>}
        </div>
      </div>
      <div className="leaf-r">{children}</div>
    </article>
  );
}

/** Pieces as rows (desktop) or a horizontal snap strip (below 768px, CSS only). */
export function Rows({ products, lang, eager = 0 }: { products: Product[]; lang: Locale; eager?: number }) {
  return (
    <ul className="rows">
      {products.map((p, i) => {
        const link = href(lang, `/shop/${p.slug}/`);
        const pic = p.images[0];
        return (
          <li key={p.slug} className="row">
            <Link href={link} className="row-media" tabIndex={-1} aria-hidden="true">
              {pic ? <img src={pic.src} alt="" width={400} height={500} loading={i < eager ? 'eager' : 'lazy'} /> : <span className="pending">{t(lang).pending}</span>}
            </Link>
            <div className="row-info">
              <h3><Link href={link}>{p.name}</Link></h3>
              <p className="t-14">{p.line}</p>
              <AddToBag product={p} compact />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
