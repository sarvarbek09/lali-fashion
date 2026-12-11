'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AddToBag } from './AddToBag';
import { getProduct } from '@/lib/catalog';
import { href, type Locale } from '@/lib/i18n';
import { LOOKS, byCollection, img, type Line, type Look } from '@/lib/data';

const LINES: ('All' | Line)[] = ['All', 'Couture', 'Ready-to-wear', 'Menswear', 'Accessories'];

export function Card({ l, i, lang }: { l: Look; i: number; lang: Locale }) {
  return (
    <article className="card" style={{ ['--i' as string]: i % 4 }}>
      <Link href={href(lang, `/shop/${l.slug}/`)} className="card-media">
        <img src={img(l.images[0])} alt={l.name} loading="lazy" />
        {l.images[1] && <img className="card-alt" src={img(l.images[1])} alt="" loading="lazy" />}
      </Link>
      <div className="card-body">
        <div>
          <h3><Link href={href(lang, `/shop/${l.slug}/`)}>{l.name}</Link></h3>
          <p className="muted small">{l.line} · {byCollection(l.collection).title}</p>
        </div>
        <AddToBag product={getProduct(l.slug)!} compact />
      </div>
    </article>
  );
}

export default function Shop({ lang }: { lang: Locale }) {
  const [line, setLine] = useState<'All' | Line>('All');
  const items = line === 'All' ? LOOKS : LOOKS.filter((l) => l.line === line);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by line">
        {LINES.map((l) => (
          <button key={l} className={line === l ? 'chip on' : 'chip'} aria-pressed={line === l} onClick={() => setLine(l)}>
            {l}<sup>{l === 'All' ? LOOKS.length : LOOKS.filter((x) => x.line === l).length}</sup>
          </button>
        ))}
      </div>
      <div className="grid-shop" key={line}>
        {items.map((l, i) => <Card key={l.slug} l={l} i={i} lang={lang} />)}
      </div>
    </>
  );
}

