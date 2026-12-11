'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { AddToBag } from './AddToBag';
import { SizePicker } from './SizePicker';
import { t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

// Size choice + Add to bag, and the mobile sticky bar that brings Add back once the main button has scrolled past
// (never while it is on screen, so there is only ever one Add button in view). The bar is CSS-hidden from 1024px.
export function ProductBuy({ product }: { product: Product }) {
  const s = t(useParams<{ lang: Locale }>().lang).product;
  const [size, setSize] = useState<string | null>(null);
  const [bar, setBar] = useState(false);
  const main = useRef<HTMLDivElement>(null);
  const needsSize = !!product.sizes && !size;

  useEffect(() => {
    const el = main.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <SizePicker sizes={product.sizes} value={size} onChange={setSize} />
      <div ref={main} className="pdp-add">
        <AddToBag product={product} size={size} disabled={needsSize} describedBy={needsSize ? 'size-hint' : undefined} />
        {needsSize && <p id="size-hint" className="t-14">{s.chooseSize}</p>}
      </div>
      <div className="pdp-bar" hidden={!bar}>
        <span className="t-14">{product.name}</span>
        <AddToBag product={product} size={size} disabled={needsSize} />
      </div>
    </>
  );
}
