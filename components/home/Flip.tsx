'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A collection cover that turns into a runway in stop-motion while the pointer rests on it (or, on touch, while it is
 * on screen): its looks flash past at the pace of a model's step. The first frame is the real <img> with its alt.
 */
export function Flip({ srcs, alt, className, hover }: { srcs: string[]; alt: string; className?: string; hover: string }) {
  const [i, setI] = useState(0);
  const box = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current?.closest<HTMLElement>(hover) ?? box.current;
    if (!el || srcs.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let id = 0;
    const start = () => {
      srcs.forEach((s) => { const im = new Image(); im.src = s; });
      clearInterval(id);
      id = window.setInterval(() => setI((k) => (k + 1) % srcs.length), 170);
    };
    const stop = () => { clearInterval(id); setI(0); };
    const touch = !matchMedia('(pointer: fine)').matches;
    let io: IntersectionObserver | undefined;
    if (touch) {
      io = new IntersectionObserver(([e]) => (e.intersectionRatio > 0.7 ? start() : stop()), { threshold: [0, 0.7] });
      io.observe(el);
    } else {
      el.addEventListener('pointerenter', start);
      el.addEventListener('pointerleave', stop);
    }
    return () => { clearInterval(id); io?.disconnect(); el.removeEventListener('pointerenter', start); el.removeEventListener('pointerleave', stop); };
  }, [srcs, hover]);

  return (
    <span ref={box} className={className}>
      <img className="rl-img" src={srcs[i]} alt={alt} width={1440} height={1800} loading="lazy" />
      <span className="rl-tick" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(srcs.length).padStart(2, '0')}</span>
    </span>
  );
}
