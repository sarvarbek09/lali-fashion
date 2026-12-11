'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ALT, MAISON_LANGS, SHOW, type MaisonLang } from '@/lib/maison';
import './maison.css';

type Piece = { name: string; line: string; href: string; img: string | null };

const LOOKS = ['look-1', 'look-2', 'look-3', 'look-4', 'look-5', 'look-6', 'look-7', 'look-8'];
const LANG_ATTR: Record<MaisonLang, string> = { en: 'en', ru: 'ru', uz: 'uz-Latn' };

function Photo({ k, lang, sizes, className, eager }: { k: string; lang: MaisonLang; sizes: string; className?: string; eager?: boolean }) {
  return (
    <img
      className={className}
      src={`/maison/${k}-1440.webp`}
      srcSet={`/maison/${k}-800.webp 800w, /maison/${k}-1440.webp 1440w`}
      sizes={sizes}
      alt={ALT[k][lang]}
      width={1440}
      height={k === 'niche' ? 1600 : 1800}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}

export default function Maison({ className, pieces }: { className: string; pieces: Piece[] }) {
  const [lang, setLang] = useState<MaisonLang>('en');
  const root = useRef<HTMLDivElement>(null);
  const s = SHOW[lang];

  // <html lang> follows the page switch while this page is mounted
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.lang;
    html.lang = LANG_ATTR[lang];
    return () => { html.lang = prev; };
  }, [lang]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // final states are the CSS defaults
    const el = root.current!;
    let dead = false;
    let cleanup = () => {};

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.1 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const mm = gsap.matchMedia();
      const q = (sel: string) => el.querySelector(sel) as HTMLElement;

      // 1. the aperture: a runway-proportioned slit that opens to the full photograph
      mm.add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
        const wide = ctx.conditions!.wide;
        gsap.timeline({ scrollTrigger: { trigger: q('.m-open'), start: 'top top', end: 'bottom bottom', scrub: true } })
          .fromTo(q('.m-ap'), { clipPath: wide ? 'inset(13% 41% 13% 41%)' : 'inset(11% 33% 26% 33%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
          .fromTo(q('.m-ap img'), { scale: 1.18 }, { scale: 1, ease: 'power2.inOut' }, 0)
          .to(q('.m-open-meta'), { opacity: 0, ease: 'power2.in', duration: 0.4 }, 0.1);
      });

      // 2. the source: line-work -> painted niche -> embroidered velvet
      const frame = q('.m-frame');
      const velvet = q('.m-velvet');
      let lines: { draw: (k: number) => void; destroy: () => void } | null = null;
      let k = 0;
      const lowPower = (navigator as Navigator & { deviceMemory?: number }).deviceMemory! < 4;
      const startLines = async () => {
        if (lowPower) return;
        try {
          const { mountLines } = await import('./lines');
          const canvas = q('.m-lines') as HTMLCanvasElement;
          lines = await mountLines(canvas, '/maison/niche-800.webp');
          if (lines && !dead) { canvas.hidden = false; lines.draw(k); }
        } catch { lines = null; } // graceful: the photograph is already underneath
      };
      if (document.readyState === 'complete') startLines();
      else addEventListener('load', startLines, { once: true });

      mm.add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => {
        const wide = ctx.conditions!.wide;
        gsap.timeline({
          scrollTrigger: {
            trigger: wide ? q('.m-source') : frame,
            start: wide ? 'top top' : 'top 80%',
            end: wide ? 'bottom bottom' : 'bottom 10%',
            scrub: true,
          },
        })
          .to({ v: 0 }, { v: 1, ease: 'none', duration: 0.55, onUpdate() { k = this.targets()[0].v; lines?.draw(k); } }, 0)
          .fromTo(velvet, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.35 }, 0.62);
      });

      // 4. the runway: looks approach from depth, pass the camera and step aside (desktop only; mobile is a plain sequence)
      mm.add('(min-width: 900px)', () => {
        const figs = gsap.utils.toArray<HTMLElement>('.m-look', el);
        const count = q('.m-count-n');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: q('.m-runway'), start: 'top top', end: 'bottom bottom', scrub: true,
            onUpdate: (st) => { count.textContent = String(Math.min(figs.length, Math.floor(st.progress * figs.length) + 1)); },
          },
        });
        figs.forEach((f, i) => {
          // one look at a time, each held still for a beat (the 0.25 gap) before it passes the camera
          if (i > 0) tl.fromTo(f, { z: -2600 }, { z: 0, ease: 'power2.out', duration: 1 }, (i - 1) * 1.25).fromTo(f, { opacity: 0 }, { opacity: 1, ease: 'power1.out', duration: 0.35 }, (i - 1) * 1.25 + 0.15);
          if (i < figs.length - 1) tl.to(f, { z: 650, xPercent: i % 2 ? 75 : -75, ease: 'power2.in', duration: 1 }, i * 1.25).to(f, { opacity: 0, ease: 'power1.in', duration: 0.3 }, i * 1.25);
        });
      });

      cleanup = () => {
        mm.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        lines?.destroy();
        removeEventListener('load', startLines);
      };
    })();

    return () => { dead = true; cleanup(); };
  }, []);

  return (
    <div ref={root} className={`maison ${className}`}>
      <div className="m-langs" role="group" aria-label={s.language}>
        {MAISON_LANGS.map((l) => (
          <button key={l.code} type="button" aria-pressed={l.code === lang} lang={LANG_ATTR[l.code]} onClick={() => setLang(l.code)}>{l.label}</button>
        ))}
      </div>

      <section className="m-open">
        <div className="m-stick">
          <div className="m-ap"><Photo k="aperture" lang={lang} sizes="100vw" eager /></div>
          <h1 className="m-title">{s.title}</h1>
          <div className="m-open-meta">
            <p>{s.season}</p>
            <p>{s.shown}</p>
          </div>
        </div>
      </section>

      <section className="m-source">
        <div className="m-stick m-source-in">
          <div className="m-frame">
            <Photo k="niche" lang={lang} sizes="(min-width: 900px) 45vw, 100vw" />
            <canvas className="m-lines" hidden aria-hidden="true" />
            <Photo k="velvet" lang={lang} sizes="(min-width: 900px) 45vw, 100vw" className="m-velvet" />
          </div>
          <p className="m-research">{s.research}</p>
        </div>
      </section>

      <section className="m-quote">
        <figure>
          <blockquote>{s.quote.map((p) => <p key={p}>{p}</p>)}</blockquote>
          <figcaption>{s.quoteBy}</figcaption>
        </figure>
      </section>

      <section className="m-runway">
        <div className="m-stage">
          <ol className="m-looks">
            {LOOKS.map((k, i) => (
              <li key={k} className="m-look" style={{ zIndex: LOOKS.length - i }}>
                <Photo k={k} lang={lang} sizes="(min-width: 900px) 40vw, 100vw" />
                <span className="m-look-n" aria-hidden="true">{i + 1}/{LOOKS.length}</span>
              </li>
            ))}
          </ol>
          <p className="m-count" aria-hidden="true"><span className="m-count-n">1</span>/{LOOKS.length}</p>
        </div>
      </section>

      <section className="m-pieces" aria-labelledby="m-pieces-h">
        <h2 id="m-pieces-h">{s.piecesHeading}</h2>
        <ul>
          {pieces.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                {p.img && <img src={p.img} alt="" width={400} height={500} loading="lazy" />}
                <span className="m-piece-name" lang="en">{p.name}</span>
                <span className="m-piece-go">{s.viewPiece}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="m-credits">
        <p>{s.jewellery}</p>
        <p>{s.patronage}</p>
      </section>
    </div>
  );
}
