'use client';

import { useEffect, useRef } from 'react';
import { hdSrc } from '@/lib/media';

/**
 * A jeweller's loupe over a couture photograph: a lens that follows the pointer and shows the stitch at 2.8x.
 * On touch, or before the pointer arrives, the lens drifts slowly over the embroidery by itself.
 */
export function Loupe({ code, alt, hint }: { code: string; alt: string; hint: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = frame.current, l = lens.current;
    if (!f || !l) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Z = 2.8;
    let tx = 0.55, ty = 0.5, x = tx, y = ty, user = 0, raf = 0, visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(f);
    const move = (e: PointerEvent) => {
      const r = f.getBoundingClientRect();
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      user = performance.now();
    };
    f.addEventListener('pointermove', move);
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      if (t - user > 2500 && !reduced) {
        // drift along the embroidered front of the coat
        tx = 0.55 + Math.sin(t / 2300) * 0.18;
        ty = 0.55 + Math.sin(t / 1700) * 0.22;
      }
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      const w = f.clientWidth, h = f.clientHeight, s = l.clientWidth;
      l.style.transform = `translate3d(${x * w - s / 2}px, ${y * h - s / 2}px, 0)`;
      l.style.backgroundSize = `${w * Z}px ${h * Z}px`;
      l.style.backgroundPosition = `${-(x * w * Z - s / 2)}px ${-(y * h * Z - s / 2)}px`;
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); f.removeEventListener('pointermove', move); };
  }, []);

  return (
    <figure className="lp">
      <div ref={frame} className="lp-frame" data-cursor="none">
        <img src={hdSrc(code, 1440)} alt={alt} width={1440} height={1799} loading="lazy" />
        <div ref={lens} className="lp-lens" style={{ backgroundImage: `url(${hdSrc(code, 1440)})` }} aria-hidden="true" />
      </div>
      <figcaption className="lp-hint">{hint}</figcaption>
    </figure>
  );
}
