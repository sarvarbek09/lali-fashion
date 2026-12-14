'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { useMotion } from '@/components/motion/gsap';
import type { Locale } from '@/lib/i18n';
import { Photo } from './Photo';
import type { Frame } from './data';
import './show.css';

// The rhythm: a full-bleed frame, a staggered pair, an offset single, an offset single on the other side.
const RHYTHM = ['full', 'pair-a', 'pair-b', 'single', 'single-l'] as const;
const PAIR = '(min-width: 900px) 40vw, 50vw';
const SINGLE = '(min-width: 900px) 42vw, 72vw';
const SIZES = { full: 'min(100vw, 1440px)', 'pair-a': PAIR, 'pair-b': PAIR, single: SINGLE, 'single-l': SINGLE };

/*
 * The looks, as an editorial sequence of the house's own photographs (verified, of this collection; no runway is claimed).
 * Purpose: each piece shown large, with its name and a way to it. Static by default: the sequence is the design.
 * Motion (>= 900px, motion allowed): each photograph drifts 8% inside its frame as the frame crosses the viewport.
 * Mobile, reduced motion, no JS or a failed GSAP chunk: the same sequence, still. Budget: one scrubbed transform per
 * image (<= 5), no layout work.
 */
export function Looks({ frames, lang, heading, viewPiece }: { frames: Frame[]; lang: Locale; heading: string; viewPiece: string }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      for (const ph of gsap.utils.toArray<HTMLElement>('.lk-ph', ref.current)) {
        gsap.fromTo(ph.querySelector('img'), { yPercent: -4, scale: 1.1 }, {
          yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="lk" aria-labelledby="lk-h">
      <h2 id="lk-h" className="lk-h">{heading}</h2>
      <ol className="lk-seq">
        {frames.map((f, i) => {
          const kind = RHYTHM[i % RHYTHM.length];
          return (
            <li key={f.code} className={`lk-f lk-${kind}`}>
              <figure>
                <div className="lk-ph"><Photo code={f.code} lang={lang} sizes={SIZES[kind]} /></div>
                {f.name && (
                  <figcaption className="lk-cap">
                    <span className="lk-name">{f.name}</span>
                    <Link href={f.href!}>{viewPiece}<span className="sr-only">: {f.name}</span></Link>
                  </figcaption>
                )}
              </figure>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
