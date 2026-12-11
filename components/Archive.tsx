'use client';

import { useEffect, useRef, useState } from 'react';
import { img } from '@/lib/data';
import { useShell, reduced } from './Shell';

// Endless archive wall: drag (or wheel / arrow keys) to pan in any direction; tiles wrap around.
// Velocity carries on after release, and tiles stretch slightly along the direction of travel.
const COLS = 9, TW = 230, TH = 300, GAP = 22;

export default function Archive({ ids }: { ids: string[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const { lenis } = useShell();
  const rows = Math.ceil(ids.length / COLS);

  useEffect(() => {
    lenis()?.stop();
    document.documentElement.classList.add('lock');
    const st = stage.current!;
    const tiles = [...st.querySelectorAll<HTMLElement>('.ar-tile')];
    const cw = COLS * (TW + GAP), ch = rows * (TH + GAP);
    let x = -cw / 4, y = -ch / 4, vx = 0, vy = 0, drag = false, lx = 0, ly = 0, moved = 0, raf = 0;
    const still = reduced();
    const wrap = (v: number, m: number) => ((v % m) + m) % m;
    const loop = () => {
      if (!drag) { x += vx; y += vy; vx *= 0.94; vy *= 0.94; }
      const sp = Math.min(Math.hypot(vx, vy) / 60, 0.12);
      tiles.forEach((t, i) => {
        const c = i % COLS, r = Math.floor(i / COLS);
        const tx = wrap(c * (TW + GAP) + x, cw) - (TW + GAP);
        const ty = wrap(r * (TH + GAP) + y, ch) - (TH + GAP);
        t.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${1 - sp * 0.4})`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const down = (e: PointerEvent) => { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; vx = vy = 0; st.classList.add('grab'); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      x += dx; y += dy; vx = still ? 0 : dx; vy = still ? 0 : dy; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    };
    const up = () => { drag = false; st.classList.remove('grab'); };
    const wheel = (e: WheelEvent) => { e.preventDefault(); vx -= e.deltaX * 0.12; vy -= e.deltaY * 0.12; if (still) { x -= e.deltaX; y -= e.deltaY; vx = vy = 0; } };
    const key = (e: KeyboardEvent) => {
      const k: Record<string, [number, number]> = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] };
      if (k[e.key]) {
        e.preventDefault();
        if (still) { x += k[e.key][0] * 8; y += k[e.key][1] * 8; } else { vx = k[e.key][0]; vy = k[e.key][1]; }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const t = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest<HTMLElement>('.ar-tile');
        if (t) setOpen(t.dataset.id!);
      }
    };
    const click = (e: MouseEvent) => {
      const t = (e.target as Element).closest<HTMLElement>('.ar-tile');
      if (t && moved < 6) setOpen(t.dataset.id!);
    };
    st.addEventListener('pointerdown', down);
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    st.addEventListener('wheel', wheel, { passive: false });
    st.addEventListener('click', click);
    st.addEventListener('keydown', key);
    return () => {
      cancelAnimationFrame(raf);
      st.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      st.removeEventListener('wheel', wheel); st.removeEventListener('click', click); st.removeEventListener('keydown', key);
      document.documentElement.classList.remove('lock');
      lenis()?.start();
    };
  }, [rows, lenis]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <div className="ar-stage" ref={stage} data-cursor="Drag" tabIndex={0} aria-label={`Archive of ${ids.length} photographs. Drag, scroll or use the arrow keys to move; click a photograph, or press Enter for the one in the centre, to enlarge it.`}>
        {ids.map((id) => (
          <button key={id} className="ar-tile" data-id={id} data-cursor="Open" style={{ width: TW, height: TH }} aria-label="Enlarge photograph" tabIndex={-1}>
            <img src={img(id)} alt="" loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
      {open && (
        <div className="ar-light" role="dialog" aria-modal="true" aria-label="Photograph" onClick={() => setOpen(null)}>
          <img src={img(open)} alt="LALI photograph from the archive" />
          <button className="link" autoFocus onClick={() => setOpen(null)}>Close</button>
        </div>
      )}
    </>
  );
}
