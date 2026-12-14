'use client';

import { useRef, type ReactNode } from 'react';
import { useMotion } from '@/components/motion/gsap';

/*
 * Homepage scroll choreography:
 * - Masked editorial line reveals ([data-rise])
 * - Pinned horizontal collections walk with velocity-coupled 3D perspective skew & image parallax
 * - Scroll-stitched Bukhara gold thread SVG (.gd-thread path)
 * - Floating tilted show preview (.sw-float)
 * - Velocity-reactive editorial marquee ([data-marquee])
 * - Magnetic atelier CTAs ([data-magnetic])
 * Every trigger is wired to real DOM elements; zero dead selectors.
 */
export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useMotion(root, ({ gsap, ScrollTrigger }) => {
    const q = gsap.utils.toArray<HTMLElement>;
    const mm = gsap.matchMedia();
    const cleanups: (() => void)[] = [];

    // Headings rise cleanly out of their overflow mask
    q('[data-rise]').forEach((el) => {
      gsap.from(el, {
        yPercent: 108,
        opacity: 0,
        duration: 1.15,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    // Collections: pinned horizontal runway on desktop with velocity skew + parallax
    mm.add('(min-width: 900px)', () => {
      const track = document.querySelector<HTMLElement>('.rl-track');
      if (!track) return;
      const cards = q('.rl-card');
      const skewTo = cards.map((c) => gsap.quickTo(c, 'skewX', { duration: 0.45, ease: 'power3.out' }));
      const dist = () => Math.max(0, track.scrollWidth - innerWidth + 80);

      const walk = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: '.rl-pin',
          pin: true,
          start: 'top top',
          end: () => `+=${dist()}`,
          scrub: 0.85,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const v = Math.max(-6, Math.min(6, self.getVelocity() / 420));
            skewTo.forEach((fn) => fn(v));
          },
        },
      });

      gsap.to('.rl-bar i', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.rl-pin', start: 'top top', end: () => `+=${dist()}`, scrub: true },
      });

      cards.forEach((card) => {
        const im = card.querySelector('.rl-img');
        if (!im) return;
        gsap.fromTo(
          im,
          { xPercent: -10 },
          { xPercent: 10, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: walk, start: 'left right', end: 'right left', scrub: true } },
        );
      });
    });

    // Zardozi: Bukhara gold thread stitched down the section on scroll
    q('.gd-thread path').forEach((path, i) => {
      const svgPath = path as unknown as SVGPathElement;
      const len = svgPath.getTotalLength();
      gsap.set(svgPath, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(svgPath, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.gd', start: `top ${72 - i * 8}%`, end: 'bottom 80%', scrub: 1 },
      });
    });

    gsap.from('.gd-craft', {
      y: 48,
      opacity: 0,
      stagger: 0.1,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.gd-crafts', start: 'top 86%', once: true },
    });

    gsap.from('.lp', {
      clipPath: 'inset(10% 10% 10% 10%)',
      scale: 1.05,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.lp', start: 'top 82%', once: true },
    });

    // Shows: staggered ledger rows + physics-tracked floating editorial photograph
    gsap.from('.sw-row', {
      opacity: 0,
      y: 32,
      stagger: 0.06,
      duration: 0.95,
      ease: 'expo.out',
      scrollTrigger: { trigger: '.sw-list', start: 'top 86%', once: true },
    });

    const float = document.querySelector<HTMLElement>('.sw-float');
    const fimg = float?.querySelector('img');
    const swList = document.querySelector<HTMLElement>('.sw-list');
    if (float && fimg && swList && matchMedia('(pointer: fine)').matches) {
      const xTo = gsap.quickTo(float, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(float, 'y', { duration: 0.5, ease: 'power3.out' });
      const rTo = gsap.quickTo(float, 'rotate', { duration: 0.7, ease: 'power3.out' });
      let lx = 0;
      let activeFloat = false;
      const hideFloat = () => {
        if (!activeFloat) return;
        activeFloat = false;
        gsap.to(float, { scale: 0.82, opacity: 0, duration: 0.25, ease: 'power2.in', overwrite: true });
      };
      const move = (e: PointerEvent) => {
        const rect = swList.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside) {
          hideFloat();
          return;
        }
        xTo(e.clientX);
        yTo(e.clientY);
        rTo(Math.max(-9, Math.min(9, (e.clientX - lx) * 0.4)));
        lx = e.clientX;
      };
      window.addEventListener('pointermove', move, { passive: true });
      window.addEventListener('scroll', hideFloat, { passive: true });
      swList.addEventListener('pointerleave', hideFloat);
      cleanups.push(() => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('scroll', hideFloat);
        swList.removeEventListener('pointerleave', hideFloat);
      });

      q('.sw-row').forEach((row) => {
        const enter = () => {
          const src = row.dataset.img;
          if (!src) {
            hideFloat();
            return;
          }
          if (fimg.getAttribute('src') !== src) fimg.setAttribute('src', src);
          activeFloat = true;
          gsap.to(float, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out', overwrite: true });
        };
        row.addEventListener('pointerenter', enter);
        cleanups.push(() => { row.removeEventListener('pointerenter', enter); });
      });
    }

    // Finale: velocity-reactive editorial marquee
    const marquee = document.querySelector<HTMLElement>('[data-marquee]');
    if (marquee) {
      const loop = gsap.to(marquee.children, { xPercent: -100, repeat: -1, duration: 34, ease: 'none' });
      let dir = 1;
      ScrollTrigger.create({
        trigger: '.fn',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (Math.abs(v) > 25) dir = v > 0 ? 1 : -1;
          gsap.to(loop, { timeScale: dir * (1 + Math.min(4.5, Math.abs(v) / 450)), duration: 0.3, overwrite: true });
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25 });
        },
      });
    }

    // Magnetic Atelier CTAs
    if (matchMedia('(pointer: fine)').matches) {
      q('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.28);
          yTo((e.clientY - r.top - r.height / 2) * 0.28);
        };
        const leave = () => { xTo(0); yTo(0); };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    cleanups.push(() => window.removeEventListener('load', refresh));

    return () => {
      cleanups.forEach((f) => f());
      mm.revert();
    };
  });

  return <div ref={root} className="home">{children}</div>;
}
