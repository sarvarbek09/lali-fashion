'use client';

import { useParams } from 'next/navigation';
import { useBag } from './Shell';
import { BtnOrb } from './BtnOrb';
import { MAX_QTY } from '@/lib/bag';
import { t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

/**
 * Couture Add-to-Bag with inline quantity stepper (- / qty / +):
 * - When not yet in the bag: renders the signature tailored Couture button.
 * - Once added: reveals an architectural inline quantity stepper so clients can adjust pieces effortlessly.
 */
export function AddToBag({ product, size = null, compact = false, disabled = false, describedBy, label }: {
  product: Product; size?: string | null; compact?: boolean; disabled?: boolean; describedBy?: string; label?: string;
}) {
  const s = t(useParams<{ lang: Locale }>().lang).bag;
  const { lines, add, setQty, remove, open } = useBag();
  const match = lines.find((l) => l.slug === product.slug && l.size === size);
  const qty = match?.qty ?? 0;

  const dec = () => {
    if (qty <= 1) remove(product.slug, size);
    else setQty(product.slug, size, qty - 1);
  };

  const inc = () => {
    if (qty >= MAX_QTY) return;
    if (qty === 0) add(product.slug, size);
    else setQty(product.slug, size, qty + 1);
  };

  if (compact) {
    if (qty > 0) {
      return (
        <div className="qty-stepper qty-stepper--compact" role="group" aria-label={s.qty}>
          <button type="button" className="qty-btn" aria-label={s.fewer(product.name)} onClick={dec}>−</button>
          <button type="button" className="qty-val" onClick={open} aria-label={`${s.inBag(qty)}: ${product.name}`}>
            <output aria-live="polite">{qty}</output>
          </button>
          <button type="button" className="qty-btn" aria-label={s.more(product.name)} disabled={qty >= MAX_QTY} onClick={inc}>+</button>
        </div>
      );
    }
    return (
      <button type="button" className="add compact" aria-label={`${s.addShort}: ${product.name}`} onClick={() => add(product.slug, size)}>
        <span>+ {s.addShort}</span>
      </button>
    );
  }

  if (qty > 0 && !disabled) {
    return (
      <div className="pdp-stepper-wrap">
        <div className="qty-stepper" role="group" aria-label={s.qty}>
          <button type="button" className="qty-btn" aria-label={s.fewer(product.name)} onClick={dec}>−</button>
          <output className="qty-num" aria-live="polite">{qty}</output>
          <button type="button" className="qty-btn" aria-label={s.more(product.name)} disabled={qty >= MAX_QTY} onClick={inc}>+</button>
        </div>
        <button type="button" className="add add--bag" onClick={open}>
          <span>{s.title} ({qty})</span>
          <BtnOrb />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="add"
      disabled={disabled}
      aria-label={label}
      aria-describedby={describedBy}
      onClick={() => { add(product.slug, size); open(); }}
    >
      <span>{s.add}</span>
      <BtnOrb />
    </button>
  );
}
