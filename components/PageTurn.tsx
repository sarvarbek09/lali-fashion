'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * The page turn. Purpose: the story leaf follows the shop leaf, so the photograph always matches the pieces beside it.
 * Desktop ≥ 1024px with motion allowed only: adds .turn (all story leaves share one sticky column) and turns the active
 * leaf on the fold when the next shop leaf reaches the top third. 600ms total, transform/opacity only.
 * Fallback (mobile, reduced motion, no JS, GSAP failure): no .turn class, spreads stack as server-rendered.
 * gsap.matchMedia reverts everything (triggers, inline styles, class) when the query stops matching or on unmount.
 */
export function PageTurn({ count, children }: { count: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const root = ref.current!;
      const leaves = gsap.utils.toArray<HTMLElement>('.leaf-l', root);
      const pages = gsap.utils.toArray<HTMLElement>('.leaf-r', root);
      const fold = { transformPerspective: 1600, transformOrigin: 'right center' };
      let cur = 0;
      let tl: gsap.core.Timeline | null = null;
      root.classList.add('turn');
      // inactive leaves stay in the accessibility tree (opacity, not visibility) but take no clicks
      const hide = { opacity: 0, pointerEvents: 'none' };
      gsap.set(leaves.slice(1), hide);

      const go = (next: number) => {
        if (next === cur) return;
        tl?.progress(1); // a fast scroll finishes the previous turn at once
        const dir = next > cur ? 1 : -1;
        const out = leaves[cur], into = leaves[next];
        cur = next;
        tl = gsap.timeline()
          .to(out, { ...fold, rotationY: -90 * dir, duration: 0.3, ease: 'power2.in' })
          .set(out, { ...hide, clearProps: 'transform' })
          .fromTo(into, { ...fold, opacity: 1, pointerEvents: 'auto', rotationY: 90 * dir }, { rotationY: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform' });
      };
      pages.slice(1).forEach((page, i) =>
        ScrollTrigger.create({ trigger: page, start: 'top 33%', onEnter: () => go(i + 1), onLeaveBack: () => go(i) }),
      );
      // keyboard focus on a story link shows that story's leaf
      const onFocus = (e: FocusEvent) => { const i = leaves.findIndex((l) => l.contains(e.target as Node)); if (i >= 0) go(i); };
      root.addEventListener('focusin', onFocus);
      return () => { tl?.kill(); root.removeEventListener('focusin', onFocus); root.classList.remove('turn'); };
    });
    return () => mm.revert();
  }, []);

  return <div ref={ref} className="diptych" style={{ '--n': count } as React.CSSProperties}>{children}</div>;
}
