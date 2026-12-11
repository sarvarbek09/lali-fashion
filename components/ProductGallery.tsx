'use client';

import { useEffect, useState } from 'react';
import type { ProductImage } from '@/lib/catalog';
import { Morph } from './motion/PageTransition';

// Desktop: vertical stack of 4:5 photographs (left leaf). Mobile: native horizontal scroll-snap, user-driven,
// so there is no animation to reduce; the counter tracks the photograph in view (stays "1 / n" without JS).
/** `morph`: view-transition name for the first photograph (matches the product tile). */
export function ProductGallery({ images, label, morph }: { images: ProductImage[]; label: string; morph?: string }) {
  const [n, setN] = useState(1);
  // the strip only scrolls below 1024px; a stacked desktop strip needs no tab stop
  const [scrolls, setScrolls] = useState(true);
  useEffect(() => {
    const mq = matchMedia('(max-width: 1023px)');
    const sync = () => setScrolls(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return (
    <div className="pdp-gallery">
      <div className="pdp-strip" role="region" aria-label={label} tabIndex={scrolls ? 0 : undefined}
        onScroll={(e) => setN(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth) + 1)}>
        {images.map((im, k) => {
          const pic = <img src={im.src} alt={im.alt} width={800} height={1000} loading={k ? 'lazy' : 'eager'} fetchPriority={k ? undefined : 'high'} />;
          return <figure key={im.src}>{k === 0 && morph ? <Morph name={morph}>{pic}</Morph> : pic}</figure>;
        })}
      </div>
      {images.length > 1 && <p className="pdp-count t-12" aria-hidden="true">{n} / {images.length}</p>}
    </div>
  );
}
