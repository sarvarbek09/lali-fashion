'use client';

import { useParams } from 'next/navigation';
import { useBag } from './Shell';
import { t, type Locale } from '@/lib/i18n';
import type { Product } from '@/lib/catalog';

export function AddToBag({ product, size = null, compact = false, disabled = false, describedBy, label }: {
  product: Product; size?: string | null; compact?: boolean; disabled?: boolean; describedBy?: string; label?: string;
}) {
  const s = t(useParams<{ lang: Locale }>().lang).bag;
  const { lines, add, open } = useBag();
  const n = lines.filter((l) => l.slug === product.slug).reduce((k, l) => k + l.qty, 0);
  if (compact) {
    const text = n ? s.inBag(n) : s.addShort;
    return <button className="add compact" aria-label={`${text}: ${product.name}`} onClick={() => add(product.slug, size)}>{text}</button>;
  }
  return <button className="add" disabled={disabled} aria-label={label} aria-describedby={describedBy} onClick={() => { add(product.slug, size); open(); }}>{s.add}</button>;
}
