'use client';

import { useEffect } from 'react';
import { loadGsap, prefersReducedMotion } from './gsap';

type LenisT = import('lenis').default;
let instance: LenisT | null = null;
/** The running Lenis, or null (reduced motion, touch, or not loaded yet). Use lenis.stop()/start() around custom scrollers. */
export const getLenis = () => instance;

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger and Lenis share one frame.
 * Only on a fine pointer with motion allowed: touch keeps native scrolling, reduced motion keeps the browser's.
 * Never scrolls inside a dialog or an element marked data-lenis-prevent (the archive wall, sheets).
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || !matchMedia('(pointer: fine)').matches) return;
    let dead = false;
    let cleanup = () => {};
    Promise.all([import('lenis'), loadGsap()]).then(([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
      if (dead) return;
      const lenis = new Lenis({ lerp: 0.12, prevent: (node) => !!node.closest?.('dialog, [data-lenis-prevent]') });
      instance = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // a modal is open: the page underneath must not move
      const sync = () => (document.querySelector('dialog[open]') || document.documentElement.classList.contains('lock') ? lenis.stop() : lenis.start());
      const mo = new MutationObserver(sync);
      mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      cleanup = () => { mo.disconnect(); gsap.ticker.remove(tick); lenis.destroy(); instance = null; };
    }).catch(() => {}); // native scrolling stays
    return () => { dead = true; cleanup(); };
  }, []);
  return null;
}
