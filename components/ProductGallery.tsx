'use client';

import { useState } from 'react';
import type { ProductImage } from '@/lib/catalog';

// Desktop: vertical stack of 4:5 photographs (left leaf). Mobile: native horizontal scroll-snap, user-driven,
// so there is no animation to reduce; the counter tracks the photograph in view (stays "1 / n" without JS).
export function ProductGallery({ images, label }: { images: ProductImage[]; label: string }) {
  const [n, setN] = useState(1);
  return (
    <div className="pdp-gallery">
      <div className="pdp-strip" role="region" aria-label={label} tabIndex={0}
        onScroll={(e) => setN(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth) + 1)}>
        {images.map((im, k) => (
          <figure key={im.src}>
            <img src={im.src} alt={im.alt} width={800} height={1000} loading={k ? 'lazy' : 'eager'} fetchPriority={k ? undefined : 'high'} />
          </figure>
        ))}
      </div>
      {images.length > 1 && <p className="pdp-count t-12" aria-hidden="true">{n} / {images.length}</p>}
    </div>
  );
}
