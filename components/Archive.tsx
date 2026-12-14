'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { img } from '@/lib/data';
import { section, t, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';

// Seamless Infinite Spatial Couture Archive:
// - Uniform 9-column staggered tapestry with zero black gaps or collisions
// - Velocity-coupled 3D perspective tilt + center-of-viewport luminous focus
// - Clean minimal HUD (count + drag hint only) and Prev/Next keyboard Lightbox

const Q = '(pointer: fine) and (prefers-reduced-motion: no-preference)';
const sub = (cb: () => void) => {
  const m = matchMedia(Q);
  m.addEventListener('change', cb);
  return () => m.removeEventListener('change', cb);
};

const COLS = 9;
const TW = 244;
const TH = 316;
const GAP = 24;
const COL_STAGGER = [0, 42, -26, 56, -18, 36, -34, 48, -12];

const NAV_LABELS: Record<Locale, { prev: string; next: string }> = {
  en: { prev: 'Previous', next: 'Next' },
  ru: { prev: 'Назад', next: 'Далее' },
  uz: { prev: 'Oldingi', next: 'Keyingi' },
};

export default function Archive({ ids, lang }: { ids: string[]; lang: Locale }) {
  const s = t(lang).archive;
  const nav = NAV_LABELS[lang];
  const wall = useSyncExternalStore(sub, () => matchMedia(Q).matches, () => false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (openIdx !== null && dlg.current && !dlg.current.open) {
      dlg.current.showModal();
    }
  }, [openIdx]);

  const stepOpen = useCallback(
    (delta: number) => {
      setOpenIdx((cur) => (cur === null ? null : (cur + delta + ids.length) % ids.length));
    },
    [ids.length],
  );

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); stepOpen(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepOpen(-1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIdx, stepOpen]);

  const openId = openIdx !== null ? ids[openIdx] : null;

  return (
    <>
      {wall ? (
        <SpatialWall ids={ids} lang={lang} onOpen={(idx) => setOpenIdx(idx)} />
      ) : (
        <ul className="ar-grid">
          {ids.map((id, i) => (
            <li key={id}>
              <button type="button" aria-label={s.enlarge(i + 1)} onClick={() => setOpenIdx(i)}>
                <img src={img(id)} alt="" width={400} height={500} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dlg}
        className="ar-light"
        aria-label={s.photo}
        onClose={() => setOpenIdx(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}
      >
        {openId && (
          <figure className="ar-light-fig">
            <img src={img(openId)} alt={s.photo} />
          </figure>
        )}
        <div className="ar-light-bar">
          <button type="button" onClick={() => stepOpen(-1)} aria-label={nav.prev}>← {nav.prev}</button>
          {openIdx !== null && (
            <span className="ar-light-count">{section(strings, lang).archive.of(openIdx + 1, ids.length)}</span>
          )}
          <button type="button" onClick={() => stepOpen(1)} aria-label={nav.next}>{nav.next} →</button>
          <button type="button" autoFocus onClick={() => dlg.current?.close()}>{t(lang).nav.close}</button>
        </div>
      </dialog>
    </>
  );
}

function SpatialWall({ ids, lang, onOpen }: { ids: string[]; lang: Locale; onOpen: (idx: number) => void }) {
  const s = t(lang).archive;
  const stage = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const rows = Math.ceil(ids.length / COLS);

  useEffect(() => {
    document.documentElement.classList.add('lock');
    const st = stage.current!;
    const pl = plane.current!;
    const tiles = [...pl.querySelectorAll<HTMLElement>('.ar-tile')];
    const cw = COLS * (TW + GAP);
    const ch = rows * (TH + GAP);
    let x = -cw / 4;
    let y = -ch / 4;
    let vx = 0;
    let vy = 0;
    let drag = false;
    let lx = 0;
    let ly = 0;
    let moved = 0;
    let raf = 0;

    const wrap = (v: number, m: number) => ((v % m) + m) % m;

    const loop = () => {
      if (!drag) {
        x += vx;
        y += vy;
        vx *= 0.935;
        vy *= 0.935;
      }

      const vw = st.clientWidth || innerWidth;
      const vh = st.clientHeight || innerHeight;
      const cx = vw * 0.5;
      const cy = vh * 0.5;

      const rx = Math.max(-7, Math.min(7, vy * 0.18));
      const ry = Math.max(-7, Math.min(7, -vx * 0.18));
      pl.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

      const sp = Math.min(Math.hypot(vx, vy) / 65, 0.12);

      tiles.forEach((el, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const stagger = COL_STAGGER[col];

        const tx = wrap(col * (TW + GAP) + x, cw) - (TW + GAP);
        const ty = wrap(row * (TH + GAP) + y + stagger, ch) - (TH + GAP);

        const dist = Math.hypot(tx + TW * 0.5 - cx, ty + TH * 0.5 - cy) / Math.max(vw, vh);
        const focus = Math.max(0.55, 1 - dist * 0.52);
        const scale = 1 - sp * 0.32;

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = focus.toFixed(2);
      });

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const down = (e: PointerEvent) => {
      drag = true;
      moved = 0;
      lx = e.clientX;
      ly = e.clientY;
      vx = vy = 0;
      st.classList.add('grab');
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      x += dx;
      y += dy;
      vx = dx;
      vy = dy;
      lx = e.clientX;
      ly = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
    };
    const up = () => {
      drag = false;
      st.classList.remove('grab');
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      vx -= e.deltaX * 0.14;
      vy -= e.deltaY * 0.14;
    };
    const key = (e: KeyboardEvent) => {
      const k: Record<string, [number, number]> = {
        ArrowLeft: [28, 0],
        ArrowRight: [-28, 0],
        ArrowUp: [0, 28],
        ArrowDown: [0, -28],
      };
      if (k[e.key]) {
        e.preventDefault();
        [vx, vy] = k[e.key];
      }
    };
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('.ar-tile');
      if (el && moved < 6) onOpen(Number(el.dataset.idx));
    };

    st.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    st.addEventListener('wheel', wheel, { passive: false });
    st.addEventListener('click', click);
    st.addEventListener('keydown', key);

    return () => {
      cancelAnimationFrame(raf);
      st.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      st.removeEventListener('wheel', wheel);
      st.removeEventListener('click', click);
      st.removeEventListener('keydown', key);
      document.documentElement.classList.remove('lock');
    };
  }, [rows, onOpen]);

  return (
    <>
      <div className="ar-stage" data-lenis-prevent ref={stage} tabIndex={0} aria-label={s.stage(ids.length)}>
        <div className="ar-plane" ref={plane}>
          {ids.map((id, i) => (
            <button
              type="button"
              key={id}
              className="ar-tile"
              data-idx={i}
              style={{ width: TW, height: TH }}
              aria-label={s.enlarge(i + 1)}
              tabIndex={-1}
            >
              <img src={img(id)} alt="" loading="lazy" draggable={false} />
            </button>
          ))}
        </div>
      </div>

      <div className="ar-hud" aria-hidden="true">
        <span>{s.count(ids.length)}</span>
        <span>{s.drag}</span>
      </div>
    </>
  );
}
