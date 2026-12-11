'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { AddToBag } from './AddToBag';
import { SizePicker } from './SizePicker';
import { t, type Locale } from '@/lib/i18n';
import { HOUSE } from '@/lib/data';
import type { Product } from '@/lib/catalog';

// Size choice + Add to bag, and the mobile sticky bar shown whenever the main Add is off screen (above or below),
// hidden while it is in view. The bar's button has its own name ("Add to bag: <piece>"). CSS-hidden from 1024px.
export function ProductBuy({ product }: { product: Product }) {
  const s = t(useParams<{ lang: Locale }>().lang).product;
  const [size, setSize] = useState<string | null>(null);
  const [bar, setBar] = useState(false);
  const main = useRef<HTMLDivElement>(null);
  const needsSize = !!product.sizes && !size;

  useEffect(() => {
    const el = main.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <SizePicker sizes={product.sizes} value={size} onChange={setSize} />
      <div ref={main} className="pdp-add">
        <AddToBag product={product} size={size} disabled={needsSize} describedBy={needsSize ? 'size-hint' : undefined} />
        {needsSize && <p id="size-hint" className="t-14">{s.chooseSize}</p>}
        {/* the bag needs JS: without it, ask by email */}
        <noscript><a className="add" href={`mailto:${HOUSE.email}?subject=${encodeURIComponent(product.name)}`}>{s.askNoJs}</a></noscript>
      </div>
      <div className="pdp-bar" hidden={!bar}>
        <span className="pdp-bar-name t-14">{needsSize ? <span id="bar-size-hint">{s.chooseSize}</span> : product.name}</span>
        <AddToBag product={product} size={size} disabled={needsSize} label={s.addNamed(product.name)} describedBy={needsSize ? 'bar-size-hint' : undefined} />
      </div>
    </>
  );
}
