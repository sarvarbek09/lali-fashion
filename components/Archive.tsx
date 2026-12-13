'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { img } from '@/lib/data';
import { section, t, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';

// Purpose: browse every photograph. Default (server, no JS, touch, reduced motion) = a plain lazy grid.
// A mouse with motion allowed upgrades it to the endless drag wall. Budget: one rAF loop, transforms only.
const Q = '(pointer: fine) and (prefers-reduced-motion: no-preference)';
const sub = (cb: () => void) => { const m = matchMedia(Q); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); };
const COLS = 9, TW = 230, TH = 300, GAP = 22;

export default function Archive({ ids, lang }: { ids: string[]; lang: Locale }) {
  const s = t(lang).archive;
  const wall = useSyncExternalStore(sub, () => matchMedia(Q).matches, () => false);
  const [open, setOpen] = useState<string | null>(null);

  // native modal dialog: Esc, focus trap, focus back to the opener on close, page scroll locked by html:has(dialog[open])
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open && !dlg.current!.open) dlg.current!.showModal(); }, [open]);

  return (
    <>
      {wall ? <Wall ids={ids} lang={lang} onOpen={setOpen} /> : (
        <ul className="ar-grid">
          {ids.map((id, i) => (
            <li key={id}>
              <button aria-label={s.enlarge(i + 1)} onClick={() => setOpen(id)}>
                <img src={img(id)} alt="" width={400} height={500} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <dialog ref={dlg} className="ar-light" aria-label={s.photo} onClose={() => setOpen(null)} onClick={() => dlg.current!.close()}>
        {open && <img src={img(open)} alt={s.photo} />}
        <div className="ar-light-bar">
          {open && <span className="t-14">{section(strings, lang).archive.of(ids.indexOf(open) + 1, ids.length)}</span>}
          <button autoFocus>{t(lang).nav.close}</button>
        </div>
      </dialog>
    </>
  );
}

// Drag (or wheel / arrow keys) to pan in any direction; tiles wrap around, velocity carries on after release.
function Wall({ ids, lang, onOpen }: { ids: string[]; lang: Locale; onOpen: (id: string) => void }) {
  const s = t(lang).archive;
  const stage = useRef<HTMLDivElement>(null);
  const rows = Math.ceil(ids.length / COLS);

  useEffect(() => {
    document.documentElement.classList.add('lock');
    const st = stage.current!;
    const tiles = [...st.querySelectorAll<HTMLElement>('.ar-tile')];
    const cw = COLS * (TW + GAP), ch = rows * (TH + GAP);
    let x = -cw / 4, y = -ch / 4, vx = 0, vy = 0, drag = false, lx = 0, ly = 0, moved = 0, raf = 0;
    const wrap = (v: number, m: number) => ((v % m) + m) % m;
    const loop = () => {
      if (!drag) { x += vx; y += vy; vx *= 0.94; vy *= 0.94; }
      const sp = Math.min(Math.hypot(vx, vy) / 60, 0.12);
      tiles.forEach((el, i) => {
        const tx = wrap((i % COLS) * (TW + GAP) + x, cw) - (TW + GAP);
        const ty = wrap(Math.floor(i / COLS) * (TH + GAP) + y, ch) - (TH + GAP);
        el.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${1 - sp * 0.4})`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const down = (e: PointerEvent) => { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; vx = vy = 0; st.classList.add('grab'); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx, dy = e.clientY - ly;
      x += dx; y += dy; vx = dx; vy = dy; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    };
    const up = () => { drag = false; st.classList.remove('grab'); };
    const wheel = (e: WheelEvent) => { e.preventDefault(); vx -= e.deltaX * 0.12; vy -= e.deltaY * 0.12; };
    const key = (e: KeyboardEvent) => {
      const k: Record<string, [number, number]> = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] };
      if (k[e.key]) { e.preventDefault(); [vx, vy] = k[e.key]; }
      else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const r = st.getBoundingClientRect();
        const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest<HTMLElement>('.ar-tile');
        if (el) onOpen(el.dataset.id!);
      }
    };
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('.ar-tile');
      if (el && moved < 6) onOpen(el.dataset.id!);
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
    };
  }, [rows, onOpen]);

  return (
    <>
      <div className="ar-stage" data-lenis-prevent ref={stage} tabIndex={0} aria-label={s.stage(ids.length)}>
        {ids.map((id, i) => (
          <button key={id} className="ar-tile" data-id={id} style={{ width: TW, height: TH }} aria-label={s.enlarge(i + 1)} tabIndex={-1}>
            <img src={img(id)} alt="" loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
      <div className="ar-hud t-12" aria-hidden="true">
        <span>{s.count(ids.length)}</span>
        <span>{s.drag}</span>
      </div>
    </>
  );
}
