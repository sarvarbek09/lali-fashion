'use client';

import { Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduced } from './Shell';

gsap.registerPlugin(ScrollTrigger);

/** Display heading whose words rise out of a mask once, when it enters the screen. */
export function Reveal({ as: Tag = 'h2', text, className, delay = 0 }: { as?: 'h1' | 'h2' | 'h3' | 'p'; text: string; className?: string; delay?: number }) {
  const el = useRef<HTMLElement>(null);
  useEffect(() => {
    const n = el.current!;
    if (reduced()) return n.classList.add('in');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { n.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(n);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={el as never} className={`reveal ${className ?? ''}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="rw" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * 0.045}s` }}>{w}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Image that sits slightly larger than its frame and drifts with the scroll (the frame stays put). */
export function Parallax({ src, alt, className, amount = 12, eager }: { src: string; alt: string; className?: string; amount?: number; eager?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(frame.current!.querySelector('img'), { yPercent: -amount / 2 }, {
        yPercent: amount / 2, ease: 'none',
        scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
    return () => ctx.revert();
  }, [amount]);
  return (
    <div className={`px ${className ?? ''}`} ref={frame} style={{ ['--px' as string]: `${amount}%` }}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} />
    </div>
  );
}

/** Marquee that runs on its own and is pushed faster, or reversed, by scroll velocity. */
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const t = track.current!;
    let x = 0, dir = 1, boost = 0, raf = 0;
    const st = ScrollTrigger.create({ onUpdate: (s) => { dir = s.direction; boost = Math.min(Math.abs(s.getVelocity()) / 400, 8); } });
    const loop = () => {
      boost *= 0.94;
      x -= (0.6 + boost) * dir;
      const w = t.scrollWidth / 2;
      if (x < -w) x += w;
      if (x > 0) x -= w;
      t.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); st.kill(); };
  }, []);
  const row = items.map((s, i) => <span key={i}>{s}<i>✦</i></span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track" ref={track}>{row}{row}</div>
    </div>
  );
}

/** Words of a statement light up one by one as the section scrolls past (a scrubbed moment, pinned on wide screens). */
export function Statement({ text, cite }: { text: string; cite?: string }) {
  const sec = useRef<HTMLElement>(null);
  useEffect(() => {
    const words = sec.current!.querySelectorAll('.st-w');
    if (reduced()) return words.forEach((w) => w.classList.add('lit'));
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sec.current, start: 'top 70%', end: 'bottom 60%', scrub: true,
        onUpdate: (s) => words.forEach((w, i) => w.classList.toggle('lit', i / words.length < s.progress * 1.05)),
      });
    });
    return () => ctx.revert();
  }, []);
  return (
    <section className="statement" ref={sec}>
      <p aria-label={text}>
        {text.split(' ').map((w, i) => <span className="st-w" aria-hidden="true" key={i}>{w} </span>)}
      </p>
      {cite && <p className="statement-cite">{cite}</p>}
    </section>
  );
}
