'use client';

import { useRef, type ReactNode } from 'react';
import { useMotion } from '@/components/motion/gsap';
import { ARCH_CLIP, Niche } from './Niche';
import './show.css';

/*
 * The source chapter, on velvet black. Purpose: show where the collection comes from, in the order it was made:
 * a mural drawn as gold line-work (monochrome, stroke by stroke), the mural's colour bleeding up into the drawn arch,
 * then the garment. Desktop with motion: one sticky screen scrubbed by scroll. Mobile with motion: the same sequence
 * plays once as it scrolls into view (and so does the compact homepage teaser at every width). No JS, reduced motion or a failed chunk: everything drawn and visible.
 * Budget: SVG stroke-dashoffset on ~40 short paths and two clip-paths; no canvas, no WebGL.
 */
export function Source({ id, mural, garment, children, compact }: { id?: string; mural: ReactNode; garment: ReactNode; children: ReactNode; compact?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ gsap }) => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    const build = (scrollTrigger: object) =>
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger })
        .fromTo('.src-lines path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: { amount: 0.4 } }, 0)
        .fromTo('.src-mural', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.45 }, 0.8)
        .fromTo('.src-lines', { opacity: 1 }, { opacity: 0.35, duration: 0.3 }, 1.05)
        .fromTo('.src-garment', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.45 }, 1.3);
    const play = () => { build({ trigger: el.querySelector('.src-frames'), start: 'top 75%', toggleActions: 'play none none none' }).timeScale(0.6); };
    if (compact) { play(); return; } // the homepage teaser: plays once, never pins
    mm.add('(min-width: 900px)', () => {
      el.classList.add('is-live');
      build({ trigger: el, start: 'top top', end: 'bottom bottom', scrub: true });
      return () => el.classList.remove('is-live');
    });
    mm.add('(max-width: 899px)', play);
    return () => mm.revert();
  });
  return (
    <section ref={ref} id={id} className={compact ? 'src src-compact' : 'src'} data-tone="dark">
      <div className="src-stick">
        <div className="src-frames">
          <div className="src-niche">
            <div className="src-mural">
              <svg width="0" height="0" aria-hidden="true" focusable="false"><clipPath id="arch" clipPathUnits="objectBoundingBox"><path d={ARCH_CLIP} /></clipPath></svg>
              <div className="src-arch">{mural}</div>
            </div>
            <Niche className="src-lines" />
          </div>
          <div className="src-garment">{garment}</div>
        </div>
        <div className="src-text">{children}</div>
      </div>
    </section>
  );
}
