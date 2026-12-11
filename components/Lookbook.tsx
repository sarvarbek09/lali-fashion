'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TLink from './TLink';
import { img, type Look } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

// Pinned horizontal lookbook: vertical scroll drives the track sideways; frames lean with scroll velocity.
export default function Lookbook({ looks, title }: { looks: Look[]; title: string }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - innerWidth;
      const skew = gsap.quickTo(t.querySelectorAll('.lb-card'), 'skewX', { duration: 0.6, ease: 'power3' });
      gsap.to(t, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: sec.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (s) => {
            skew(gsap.utils.clamp(-6, 6, s.getVelocity() / -400));
            if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
          },
          onScrubComplete: () => skew(0),
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="lb-wrap">
    <section className="lookbook" ref={sec} aria-label={title}>
      <div className="lb-head">
        <h2 className="lb-title">{title}</h2>
        <span className="lb-progress"><span ref={bar} /></span>
      </div>
      <div className="lb-track" ref={track}>
        {looks.map((l, i) => (
          <TLink key={l.slug} href={`/shop/${l.slug}/`} className="lb-card" data-cursor="View">
            <div className="lb-frame"><img src={img(l.images[0])} alt={l.name} loading="lazy" /></div>
            <p className="lb-cap"><span>{String(i + 1).padStart(2, '0')}</span>{l.name}</p>
          </TLink>
        ))}
        <TLink href="/shop/" className="lb-card lb-end" data-cursor="Shop">
          <span>All pieces</span><span className="lb-arrow">→</span>
        </TLink>
      </div>
    </section>
    </div>
  );
}
