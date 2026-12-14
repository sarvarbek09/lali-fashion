'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ZarText } from '@/components/motion/ZarText';

const RunwayGL = dynamic(() => import('./RunwayGL'), { ssr: false });

export type RingItem = { src: string; still: string; name: string; show: string; href: string };
type Text = { loading: string; kicker: string; city: string; scroll: string; look: string; house: string; hero: string[] };

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * The opening: a preloader that stitches the house's name in gold thread while the looks load, then the WebGL runway
 * (RunwayGL) with the house's line over it. The stage is sticky inside a tall section; its scroll progress turns the
 * ring and is exposed to CSS as --p. Reduced motion or no WebGL: no preloader, a still fan of three looks.
 */
export function Runway({ items, text }: { items: RingItem[]; text: Text }) {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const p = useRef(0);
  const [mode, setMode] = useState<'pending' | 'gl' | 'still'>('pending');
  const [loaded, setLoaded] = useState(0);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<'load' | 'out' | 'open'>('load');
  const [active, setActive] = useState(0);
  const [open] = useState(() => { const o = { r: () => { } }; const pr = new Promise<void>((res) => { o.r = res; }); return { pr, r: () => o.r() }; });

  // decide once on the client
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- capability is only known on the client, after hydration
    setMode(!reduced && gl ? 'gl' : 'still');
  }, []);

  // scroll progress of the stage, as a ref for the GL loop and as --p for CSS
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      if (Math.abs(v - p.current) > 0.0005) { p.current = v; el.style.setProperty('--p', v.toFixed(4)); }
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  // preloader: hold the page while the looks load, then lift
  useEffect(() => {
    if (mode === 'pending') return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- no preloader without WebGL: open at once
    if (mode === 'still') { setPhase('open'); open.r(); return; }
    document.documentElement.classList.add('lock');
    scrollTo(0, 0);
    const giveUp = setTimeout(() => setLoaded(1), 3500); // a slow network still gets the page
    return () => { clearTimeout(giveUp); document.documentElement.classList.remove('lock'); };
  }, [mode, open]);

  // the counter eases toward the real load fraction (a timer, not rAF, so a background tab still advances)
  useEffect(() => {
    if (phase !== 'load' || mode !== 'gl') return;
    const id = setInterval(() => setShown((s) => Math.min(loaded, s + Math.max(0.012, (loaded - s) * 0.12))), 24);
    return () => clearInterval(id);
  }, [loaded, phase, mode]);

  // the gold word needs its time to be stitched, even when everything is cached
  const t0 = useRef(0);
  useEffect(() => { if (mode === 'gl') t0.current = performance.now(); }, [mode]);
  useEffect(() => {
    if (phase !== 'load' || shown < 0.999) return;
    const a = setTimeout(() => setPhase('out'), Math.max(250, 2800 - (performance.now() - t0.current)));
    return () => clearTimeout(a);
  }, [shown, phase]);

  useEffect(() => {
    if (phase !== 'out') return;
    const a = setTimeout(() => { setPhase('open'); document.documentElement.classList.remove('lock'); open.r(); }, 1300);
    return () => clearTimeout(a);
  }, [phase, open]);

  const it = items[active] ?? items[0];
  // the preloader's gold word reads these every frame
  const shownRef = useRef(0);
  const outAt = useRef(0);
  useEffect(() => { shownRef.current = shown; }, [shown]);
  useEffect(() => { if (phase === 'out') outAt.current = performance.now(); }, [phase]);

  return (
    <section ref={section} className="rw under" data-tone="dark" data-phase={phase} data-mode={mode} aria-label={text.house}>
      <div className="rw-stage">
        <div className="rw-glow" aria-hidden="true" />
        {mode === 'gl' && (
          <RunwayGL
            srcs={items.map((x) => x.src)}
            progress={() => p.current}
            onProgress={(v) => setLoaded((l) => Math.max(l, v))}
            onActive={setActive}
            onOpen={(i) => router.push(items[i].href)}
            onFail={() => setMode('still')}
            opened={open.pr}
          />
        )}
        {mode === 'still' && (
          <div className="rw-still" aria-hidden="true">
            {[1, 0, 2].map((k) => <img key={k} src={items[k].still} alt="" />)}
          </div>
        )}

        <h1 className="rw-title">
          <span className="sr-only">LALI Fashion. </span>
          <span className="rw-tl"><span>{text.hero[0]}</span></span>
          <span className="rw-tl"><em>{text.hero[1]}</em></span>
        </h1>

        <p className="rw-kicker"><span>{text.kicker}</span><span>{text.city}</span></p>

        <div className="rw-look" aria-live="polite">
          <span className="rw-count"><b>{pad(active + 1)}</b> / {pad(items.length)}</span>
          <a href={it.href} className="rw-look-name" onClick={(e) => { e.preventDefault(); router.push(it.href); }}>
            <span key={it.name} className="rw-roll">{it.name}</span>
          </a>
          <span key={it.show} className="rw-look-show rw-roll">{it.show}</span>
        </div>

        <p className="rw-hint" aria-hidden="true"><i />{text.scroll}</p>
        <div className="rw-veil" aria-hidden="true" />
      </div>

      {mode === 'gl' && phase !== 'open' && (
        <div className="pl" aria-live="polite" aria-label={text.loading}>
          <ZarText
            text="LALI"
            className="pl-zar"
            fill={0.62}
            progress={() => shownRef.current}
            explode={() => (outAt.current ? Math.min(1, (performance.now() - outAt.current) / 1100) : 0)}
          />
          <p className="pl-label">{text.loading}</p>
          <p className="pl-num" aria-hidden="true">{Math.round(shown * 100)}</p>
        </div>
      )}
    </section>
  );
}
