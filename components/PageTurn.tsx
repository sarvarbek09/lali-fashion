'use client';

import { useEffect, useRef } from 'react';
import type { gsap as Gsap } from 'gsap';

const DESKTOP_MOTION = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

/**
 * The page turn. Purpose: the story leaf follows the shop leaf, so the photograph always matches the pieces beside it.
 * Desktop ≥ 1024px with motion allowed only: adds .turn (all story leaves share one sticky column) and turns the active
 * leaf on the fold when the next shop leaf reaches the top third. 600ms total, transform/opacity only.
 * GSAP is fetched only once that media query matches, so mobile never downloads it.
 * Fallback (mobile, reduced motion, no JS, GSAP failing to load): no .turn class, spreads stack as server-rendered.
 * gsap.matchMedia reverts everything (triggers, turns, inline styles, class) when the query stops matching or on unmount.
 */
export function PageTurn({ count, children }: { count: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = matchMedia(DESKTOP_MOTION);
    let mm: ReturnType<typeof Gsap.matchMedia> | undefined;
    let dead = false;

    const load = async () => {
      if (!q.matches || mm) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (dead || mm) return;
      gsap.registerPlugin(ScrollTrigger);
      mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, (ctx) => {
        const root = ref.current!;
        const leaves = gsap.utils.toArray<HTMLElement>('.leaf-l', root);
        const pages = gsap.utils.toArray<HTMLElement>('.leaf-r', root);
        const fold = { transformPerspective: 1600, transformOrigin: 'right center' };
        // inactive leaves stay in the accessibility tree (opacity, not visibility) but take no clicks
        const hide = { opacity: 0, pointerEvents: 'none' };
        let cur = 0;
        let tl: gsap.core.Timeline | null = null;
        root.classList.add('turn');
        gsap.set(leaves.slice(1), hide);

        // ctx.add('go', …) wraps without running: turns made later (from triggers) are recorded, so revert undoes them too
        const go = ctx.add('go', (next: number) => {
          if (next === cur) return;
          tl?.progress(1); // a fast scroll finishes the previous turn at once
          const dir = next > cur ? 1 : -1;
          const out = leaves[cur], into = leaves[next];
          cur = next;
          tl = gsap.timeline()
            .to(out, { ...fold, rotationY: -90 * dir, duration: 0.3, ease: 'power2.in' })
            .set(out, { ...hide, clearProps: 'transform' })
            .fromTo(into, { ...fold, opacity: 1, pointerEvents: 'auto', rotationY: 90 * dir }, { rotationY: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform' });
        }) as (next: number) => void;
        pages.slice(1).forEach((page, i) =>
          ScrollTrigger.create({ trigger: page, start: 'top 33%', onEnter: () => go(i + 1), onLeaveBack: () => go(i) }),
        );

        // focus in spread i (either leaf): scroll just enough that spread i is the active one; ScrollTrigger turns the leaf,
        // so story and shop never disagree. The focused element stays in view (it sits inside spread i).
        const onFocus = (e: FocusEvent) => {
          const el = e.target as Node;
          const i = leaves.findIndex((l, k) => l.contains(el) || pages[k].contains(el));
          if (i < 0 || i === cur) return;
          const line = innerHeight * 0.33;
          const by = i > cur ? pages[i].getBoundingClientRect().top - line + 2 : pages[i + 1].getBoundingClientRect().top - line - 2;
          scrollBy({ top: by, behavior: 'instant' });
        };
        root.addEventListener('focusin', onFocus);
        return () => {
          tl?.kill();
          root.removeEventListener('focusin', onFocus);
          root.classList.remove('turn');
          leaves.forEach((l) => { l.style.opacity = l.style.pointerEvents = l.style.transform = ''; });
        };
      });
    };

    const start = () => { load().catch(() => {}); }; // GSAP failed to load: the stacked layout stays, shopping is unaffected
    start();
    q.addEventListener('change', start);
    return () => { dead = true; q.removeEventListener('change', start); mm?.revert(); };
  }, []);

  return <div ref={ref} className="diptych" style={{ '--n': count } as React.CSSProperties}>{children}</div>;
}
