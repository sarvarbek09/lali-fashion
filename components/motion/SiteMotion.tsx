'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { loadGsap, prefersReducedMotion } from './gsap';

/*
 * Site-wide weighted couture choreography on inner pages:
 * - Hairline matte-gold reading thread across the top of the viewport
 * - Editorial headings rise cleanly with expo.out
 * - Garment plates & editorial photographs unveil with a silk clip-path curtain + scale settle
 * - Subtle scroll-linked parallax on [data-parallax] lead portraits
 * - Staggered editorial wave for copy and ledger rows
 * - Magnetic physics on [data-magnetic] CTAs
 */
export default function SiteMotion() {
  const path = usePathname();

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.sp i');
    let raf = 0;
    const read = () => {
      raf = requestAnimationFrame(read);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    read();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let dead = false;
    let revert = () => {};
    const cleanups: (() => void)[] = [];

    const start = requestAnimationFrame(() => {
      loadGsap().then(({ gsap, ScrollTrigger }) => {
        if (dead) return;
        const main = document.querySelector('main');
        if (!main) return;
        const outside = (el: Element) => !el.closest('.home, dialog, [data-still]');

        const ctx = gsap.context(() => {
          const heads = [...main.querySelectorAll<HTMLElement>('h1, h2')].filter(outside);
          heads.forEach((el) => {
            gsap.fromTo(
              el,
              { opacity: 0, y: 30 },
              {
                opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', clearProps: 'opacity,transform',
                scrollTrigger: { trigger: el, start: 'top 92%', once: true },
              },
            );
          });

          // Editorial silk curtain unveil on garment frames & photographs
          const pics = [...main.querySelectorAll<HTMLImageElement>('img')].filter(
            (im) => outside(im) && !im.classList.contains('ptile-alt') && im.getBoundingClientRect().width >= 140,
          );
          pics.forEach((im) => {
            gsap.fromTo(
              im,
              { clipPath: 'inset(8% 0% 0% 0%)', scale: 1.07, opacity: 0.4 },
              {
                clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, duration: 1.25, ease: 'expo.out',
                clearProps: 'clipPath,opacity,scale,transform',
                scrollTrigger: { trigger: im, start: 'top 92%', once: true },
              },
            );
          });

          // Subtle scroll-linked parallax on lead editorial frames
          const parallaxes = [...main.querySelectorAll<HTMLElement>('[data-parallax] img')].filter(outside);
          parallaxes.forEach((im) => {
            gsap.fromTo(
              im,
              { yPercent: -5 },
              {
                yPercent: 5, ease: 'none',
                scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
              },
            );
          });

          const lines = [...main.querySelectorAll<HTMLElement>('p, li, dt, dd')].filter(
            (el) => outside(el) && !el.querySelector('img, h1, h2'),
          );
          gsap.set(lines, { opacity: 0, y: 12 });
          ScrollTrigger.batch(lines, {
            start: 'top 95%',
            once: true,
            onEnter: (b) =>
              gsap.to(b, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: 0.025, clearProps: 'opacity,transform' }),
          });

          if (matchMedia('(pointer: fine)').matches) {
            const mags = [...main.querySelectorAll<HTMLElement>('[data-magnetic]')].filter(outside);
            mags.forEach((el) => {
              const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
              const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
              const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                xTo((e.clientX - r.left - r.width / 2) * 0.25);
                yTo((e.clientY - r.top - r.height / 2) * 0.25);
              };
              const leave = () => { xTo(0); yTo(0); };
              el.addEventListener('pointermove', move);
              el.addEventListener('pointerleave', leave);
              cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
            });
          }
        }, main);

        ScrollTrigger.refresh();
        revert = () => { cleanups.forEach((f) => f()); ctx.revert(); };
      }).catch(() => {});
    });

    return () => { dead = true; cancelAnimationFrame(start); revert(); };
  }, [path]);

  return <div className="sp" aria-hidden="true"><i /></div>;
}
