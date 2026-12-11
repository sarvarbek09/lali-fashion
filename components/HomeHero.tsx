'use client';

import { useCallback, useState } from 'react';
import HeroGL, { type Slide } from './HeroGL';
import TLink from './TLink';
import { img } from '@/lib/data';

const SLIDES: Slide[] = [
  { src: img('hero-two'), focus: 0.25, title: 'Melancholia', sub: 'Black, gold and pomegranate', href: '/collections/melancholia/' },
  { src: img('men-1'), focus: 0.3, title: 'Menswear', sub: 'Velvet and gold thread', href: '/collections/menswear/' },
  { src: img('ss-3'), focus: 0.2, title: 'Two Heroines', sub: 'Spring–Summer 2026', href: '/collections/ss26/' },
];

export default function HomeHero() {
  const [i, setI] = useState(0);
  const onIndex = useCallback((n: number) => setI(n), []);
  const s = SLIDES[i];
  return (
    <section className="hero" aria-labelledby="hero-h">
      <HeroGL slides={SLIDES} onIndex={onIndex} />
      <div className="hero-shade" />
      <div className="hero-copy wrap">
        <h1 id="hero-h" className="hero-h">
          <span className="hl"><span>Uzbek couture,</span></span>
          <span className="hl"><span><em>embroidered</em></span></span>
          <span className="hl"><span>by hand.</span></span>
        </h1>
        <div className="hero-side">
          <p>Couture and ready-to-wear by the Tashkent couturier Lali Fazylova. Shown in Paris; made with Central Asian craft; shipped worldwide.</p>
          <div className="hero-actions">
            <TLink className="btn" href="/collections/">See the collections</TLink>
            <TLink className="btn line" href="/shop/">Shop the pieces</TLink>
          </div>
        </div>
        <TLink href={s.href} className="hero-slide" key={i}>
          <span className="hero-count">0{i + 1} <i>/ 0{SLIDES.length}</i></span>
          <span className="hero-st">{s.title}</span>
          <span className="muted">{s.sub}</span>
        </TLink>
      </div>
      <div className="hero-scroll" aria-hidden="true"><span /></div>
    </section>
  );
}
