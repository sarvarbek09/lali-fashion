'use client';

import { useEffect, type DependencyList, type RefObject } from 'react';

/*
 * Lazy GSAP. Nothing here is in the first-load bundle: the chunks load on the first call.
 *   const { gsap, ScrollTrigger } = await loadGsap();
 *   const { SplitText } = await loadPlugins('SplitText');   // also 'Flip', 'DrawSVGPlugin'
 * In components prefer useMotion(): it skips reduced motion, scopes selectors to a ref and reverts on unmount.
 */
type Core = { gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger };
let core: Promise<Core> | null = null;

export function loadGsap(): Promise<Core> {
  return (core ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: EASE.out, duration: DUR.long });
    return { gsap, ScrollTrigger };
  }));
}

const PLUGINS = {
  SplitText: () => import('gsap/SplitText').then((m) => m.SplitText),
  Flip: () => import('gsap/Flip').then((m) => m.Flip),
  DrawSVGPlugin: () => import('gsap/DrawSVGPlugin').then((m) => m.DrawSVGPlugin),
};
type PluginName = keyof typeof PLUGINS;
type Plugins<N extends PluginName> = { [K in N]: Awaited<ReturnType<(typeof PLUGINS)[K]>> };

export async function loadPlugins<N extends PluginName>(...names: N[]): Promise<Plugins<N>> {
  const { gsap } = await loadGsap();
  const list = await Promise.all(names.map((n) => PLUGINS[n]()));
  gsap.registerPlugin(...list);
  return Object.fromEntries(names.map((n, i) => [n, list[i]])) as Plugins<N>;
}

/** The CSS motion tokens, in GSAP terms (globals.css: --ease-out, --ease, --d-*). */
export const EASE = { out: 'expo.out', scrub: 'power2.inOut', none: 'none' } as const;
export const DUR = { short: 0.2, mid: 0.4, long: 0.7, stage: 1.2 } as const;

export const prefersReducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Run a GSAP setup scoped to `scope` once GSAP has loaded. Not called under reduced motion: the CSS default state must
 * be the finished, readable state. Everything created inside is reverted on unmount (gsap.context).
 */
export function useMotion(scope: RefObject<HTMLElement | null>, setup: (core: Core) => void | (() => void), deps: DependencyList = []) {
  useEffect(() => {
    if (prefersReducedMotion() || !scope.current) return;
    let dead = false;
    let revert = () => {};
    loadGsap().then((c) => {
      if (dead || !scope.current) return;
      let extra: void | (() => void);
      const ctx = c.gsap.context(() => { extra = setup(c); }, scope.current);
      revert = () => { extra?.(); ctx.revert(); };
    }).catch(() => {}); // graceful: a failed chunk leaves the static page
    return () => { dead = true; revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
