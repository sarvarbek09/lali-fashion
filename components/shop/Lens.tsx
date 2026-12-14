'use client';

import { useEffect, useRef } from 'react';

/**
 * A jeweller's loupe for the product photographs: over any image inside `scope`, a small round lens follows the pointer
 * and shows the cloth at 2.6x, so the stitch can be read. Fine pointers only; touch keeps the gallery's own zoom.
 */
export function Lens({ scope }: { scope: string }) {
  const lens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const l = lens.current;
    const root = document.querySelector<HTMLElement>(scope);
    if (!l || !root || !matchMedia('(pointer: fine)').matches) return;
    const Z = 2.6;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0, on = false, img: HTMLImageElement | null = null;
    const move = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.('img') as HTMLImageElement | null;
      on = !!t && root.contains(t);
      if (!on || !t) { l.style.opacity = '0'; return; }
      if (t !== img) { img = t; l.style.backgroundImage = `url("${t.currentSrc || t.src}")`; }
      tx = e.clientX; ty = e.clientY;
      l.style.opacity = '1';
    };
    const leave = () => { on = false; l.style.opacity = '0'; };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!on || !img) return;
      x += (tx - x) * 0.25; y += (ty - y) * 0.25;
      const r = img.getBoundingClientRect();
      const s = l.offsetWidth;
      l.style.transform = `translate3d(${x - s / 2}px, ${y - s / 2}px, 0)`;
      l.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
      l.style.backgroundPosition = `${-((x - r.left) * Z - s / 2)}px ${-((y - r.top) * Z - s / 2)}px`;
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave); };
  }, [scope]);

  return <div ref={lens} className="lens" aria-hidden="true" />;
}
