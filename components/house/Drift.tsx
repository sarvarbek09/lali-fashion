'use client';

import { useRef, type ReactNode } from 'react';
import { useMotion } from '@/components/motion/gsap';

/*
 * The ornament-to-garment chain: on wide screens the three steps drift at different speeds as the section scrolls,
 * so the garment (last, largest) arrives last. Purpose: read the three as one movement, not three cards.
 * Fallbacks: mobile, reduced motion, no JS or a failed GSAP chunk keep the static staggered layout (the CSS default).
 * Budget: one scrubbed ScrollTrigger, transforms only, GSAP loads lazily.
 */
export default function Drift({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  useMotion(ref, ({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const steps = gsap.utils.toArray<HTMLElement>('.hs-step');
      gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } })
        .fromTo(steps, { y: (i: number) => 40 + i * 60 }, { y: (i: number) => -40 - i * 60, ease: 'none' }, 0);
    });
    return () => mm.revert();
  });
  return <ol ref={ref} className={className}>{children}</ol>;
}
