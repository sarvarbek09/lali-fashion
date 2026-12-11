'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOUSE, LOOKS, img } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

type Ctx = {
  go: (href: string) => void;
  list: string[];
  toggle: (slug: string) => void;
  openList: () => void;
  lenis: () => Lenis | null;
};
const ShellCtx = createContext<Ctx | null>(null);
export const useShell = () => useContext(ShellCtx)!;

export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Shell({ children, nav }: { children: React.ReactNode; nav: React.ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [list, setList] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // smooth scroll, driven by the GSAP ticker so ScrollTrigger and Lenis share one clock
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // enquiry list survives reloads; storage can throw in private modes
  useEffect(() => {
    try {
      setList(JSON.parse(localStorage.getItem('lali-list') || '[]'));
    } catch {}
  }, []);
  const toggle = useCallback((slug: string) => {
    setList((l) => {
      const n = l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug];
      try {
        localStorage.setItem('lali-list', JSON.stringify(n));
      } catch {}
      return n;
    });
  }, []);

  // page transition: curtain closes, route changes, curtain opens on the new page
  const go = useCallback(
    (href: string) => {
      if (busy.current || href === path) return;
      if (reduced() || !curtain.current) return router.push(href);
      busy.current = true;
      gsap.timeline()
        .set(curtain.current, { display: 'block', clipPath: 'inset(100% 0 0 0)' })
        .to(curtain.current, { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: 'expo.inOut' })
        .add(() => router.push(href));
    },
    [path, router],
  );
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    setDrawer(false);
    const c = curtain.current;
    if (busy.current && c) {
      gsap.timeline({ onComplete: () => { busy.current = false; ScrollTrigger.refresh(); } })
        .to(c, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut', delay: 0.1 })
        .set(c, { display: 'none' });
    } else requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [path]);

  useEffect(() => {
    const archive = !!document.querySelector('.ar-stage');
    document.documentElement.classList.toggle('lock', drawer || archive);
    drawer || archive ? lenisRef.current?.stop() : lenisRef.current?.start();
    if (!drawer) return;
    // 2. focus moves into the drawer and comes back to where it was
    const back = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false);
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); back?.focus(); };
  }, [drawer]);

  const items = LOOKS.filter((l) => list.includes(l.slug));
  const mail = `mailto:${HOUSE.email}?subject=${encodeURIComponent('Enquiry from lali website')}&body=${encodeURIComponent(
    `Hello LALI,\n\nI would like to ask about price, sizes and availability for:\n\n${items.map((i) => `- ${i.name}`).join('\n')}\n\nThank you.`,
  )}`;

  return (
    <ShellCtx.Provider value={{ go, list, toggle, openList: () => setDrawer(true), lenis: () => lenisRef.current }}>
      <Preloader onDone={() => setLoaded(true)} />
      <div className={loaded ? 'app is-in' : 'app'} inert={drawer}>
        {nav}
        {children}
      </div>
      <div className="curtain" ref={curtain} aria-hidden="true">
        <span className="curtain-mark">LALI</span>
      </div>
      <Cursor />
      <aside className={drawer ? 'drawer open' : 'drawer'} aria-hidden={!drawer} aria-label="Enquiry list">
        <button className="drawer-scrim" tabIndex={drawer ? 0 : -1} aria-label="Close list" onClick={() => setDrawer(false)} />
        <div className="drawer-panel">
          <div className="drawer-head">
            <h2>Enquiry list</h2>
            <button ref={closeBtn} className="link" tabIndex={drawer ? 0 : -1} onClick={() => setDrawer(false)}>Close</button>
          </div>
          {items.length === 0 ? (
            <p className="muted">Nothing saved yet. Add pieces from the shop and send them to the house in one message.</p>
          ) : (
            <ul className="drawer-list">
              {items.map((i) => (
                <li key={i.slug}>
                  <img src={img(i.images[0])} alt="" />
                  <div>
                    <p>{i.name}</p>
                    <p className="muted small">{i.line} · price on request</p>
                    <button className="link small" tabIndex={drawer ? 0 : -1} onClick={() => toggle(i.slug)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="drawer-foot">
            <p className="muted small">LALI does not publish prices online. The atelier replies with price, sizes and availability.</p>
            <a className={items.length ? 'btn' : 'btn disabled'} aria-disabled={!items.length} tabIndex={drawer && items.length ? 0 : -1} href={items.length ? mail : undefined}>Send by email</a>
            <a className="btn line" tabIndex={drawer ? 0 : -1} href={HOUSE.dm} target="_blank" rel="noopener">Message on Instagram</a>
          </div>
        </div>
      </aside>
    </ShellCtx.Provider>
  );
}

function Preloader({ onDone }: { onDone: () => void }) {
  const el = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const seen = sessionStorage.getItem('lali-seen');
    if (seen || reduced()) {
      setGone(true);
      onDone();
      return;
    }
    sessionStorage.setItem('lali-seen', '1');
    const n = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => { setGone(true); } });
    tl.to(n, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(n.v)).padStart(3, '0'); } })
      .from('.pl-letter', { yPercent: 110, stagger: 0.07, duration: 0.9, ease: 'expo.out' }, 0.1)
      .to('.pl-thread', { scaleX: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
      .add(onDone, '+=0.05')
      .to(el.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '<');
    const skip = () => tl.progress(1);
    addEventListener('pointerdown', skip, { once: true });
    addEventListener('keydown', skip, { once: true });
    return () => { tl.kill(); removeEventListener('pointerdown', skip); removeEventListener('keydown', skip); };
  }, [onDone]);
  if (gone) return null;
  return (
    <div className="preloader" ref={el} aria-hidden="true">
      <div className="pl-word">{'LALI'.split('').map((c, i) => <span key={i} className="pl-mask"><span className="pl-letter">{c}</span></span>)}</div>
      <div className="pl-line"><span className="pl-thread" /></div>
      <div className="pl-meta"><span>Tashkent · Paris</span><span ref={num}>000</span></div>
    </div>
  );
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || !dot.current) return;
    document.documentElement.classList.add('has-cursor');
    const x = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' });
    const y = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' });
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = (e.target as Element).closest('[data-cursor], a, button');
      setLabel(t ? (t.getAttribute('data-cursor') ?? '•') : '');
    };
    addEventListener('pointermove', move);
    addEventListener('pointerover', over);
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerover', over); };
  }, []);
  return (
    <div className={label ? (label === '•' ? 'cursor hover' : 'cursor label') : 'cursor'} ref={dot} aria-hidden="true">
      <span>{label !== '•' ? label : ''}</span>
    </div>
  );
}
