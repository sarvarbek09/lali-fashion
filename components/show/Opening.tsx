'use client';

import { useRef, type ReactNode } from 'react';
import { useMotion } from '@/components/motion/gsap';
import './show.css';

/*
 * The opening: a red (or ink) field, a huge Prata title, and a runway-proportioned aperture onto one photograph.
 * Purpose: the first frame of a show, before the looks. Scrolling opens the aperture to the full photograph.
 * Static design (no JS, reduced motion, failed GSAP chunk): the aperture stays a slit and the section is one screen.
 * LCP is the title text; the photograph behind the slit is small on screen. Budget: one scrubbed clip-path, no layout.
 */
export function Opening({ photo, children, tone = 'red' }: { photo: ReactNode; children: ReactNode; tone?: 'red' | 'dark' }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ gsap }) => {
    const el = ref.current!;
    el.classList.add('is-live');
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
      const wide = ctx.conditions!.wide;
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true } })
        .fromTo('.op-ap', { clipPath: wide ? 'inset(13% 41% 13% 41%)' : 'inset(14% 30% 30% 30%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
        .fromTo('.op-ap img', { scale: 1.16 }, { scale: 1, ease: 'power2.inOut' }, 0)
        .to('.op-fade', { opacity: 0, ease: 'power2.in', duration: 0.4 }, 0.1);
    });
    return () => { mm.revert(); el.classList.remove('is-live'); };
  });
  return (
    <section ref={ref} className="op under" data-tone={tone}>
      <div className="op-stick">
        <div className="op-ap">{photo}</div>
        {children}
      </div>
    </section>
  );
}
