'use client';

import { useParams } from 'next/navigation';
import { t, type Locale } from '@/lib/i18n';
import type { Size } from '@/lib/catalog';

// Native radios: keyboard, disabled (sold-out) sizes and form semantics come for free.
export function SizePicker({ sizes, value, onChange }: { sizes: Size[] | null; value: string | null; onChange: (s: string) => void }) {
  const s = t(useParams<{ lang: Locale }>().lang).product;
  if (!sizes) return <p className="pv-size">{s.sizeTbc}</p>;
  return (
    <fieldset className="pv-sizes">
      <legend>{s.size}</legend>
      {sizes.map((z) => (
        <label key={z.label}>
          <input type="radio" name="size" value={z.label} checked={value === z.label} disabled={!z.available} onChange={() => onChange(z.label)} />
          {z.label}
        </label>
      ))}
    </fieldset>
  );
}
