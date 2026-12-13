'use client';

import { useRef, type CSSProperties } from 'react';
import Link from 'next/link';
import { useMotion } from '@/components/motion/gsap';
import { getLenis } from '@/components/motion/SmoothScroll';
import type { Locale } from '@/lib/i18n';
import { Photo } from './Photo';
import type { Frame } from './data';
import './show.css';

const STEP = 1.25; // one look: 1 to walk up from the back of the stage, 0.25 held at the front
const HOLD = 0.25;

/*
 * The stage. Purpose: the looks walk towards the viewer one at a time on a lacquered floor, with their reflection.
 * Desktop with motion: a sticky stage in perspective; each look advances from depth (translateZ), holds at the front
 * with its name and a link to the piece, then passes the camera. Below 900px, under reduced motion, without JS or if
 * GSAP fails: the same looks stand in a vertical sequence on the floor line, every caption visible.
 * Budget: transforms and opacity only on <= 9 images; the reflection is -webkit-box-reflect (no copies; none in Firefox).
 * Keyboard: focusing a look's link scrolls the stage to the moment that look is at the front.
 */
export function Stage({ frames, lang, heading, viewPiece, tone }: { frames: Frame[]; lang: Locale; heading: string; viewPiece: string; tone: 'red' | 'dark' }) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, ({ gsap }) => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      el.classList.add('is-stage');
      const looks = gsap.utils.toArray<HTMLElement>('.stg-look', el);
      const n = looks.length;
      const total = (n - 1) * STEP + HOLD * 2;
      const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el.querySelector('.stg-run'), start: 'top top', end: 'bottom bottom', scrub: true } });
      looks.forEach((look, i) => {
        const at = i * STEP; // the moment look i reaches the front
        const cap = look.querySelector('.stg-cap');
        if (i > 0) {
          tl.fromTo(look, { z: -2800 }, { z: 0, ease: 'power2.out', duration: STEP - HOLD }, at - (STEP - HOLD))
            .fromTo(look, { opacity: 0 }, { opacity: 1, ease: 'power1.out', duration: 0.3 }, at - (STEP - HOLD) + 0.1);
          // the name arrives only once the look has reached the front, so two captions never overlap
          if (cap) tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: 0.12 }, at - 0.12);
        }
        if (i < n - 1) {
          if (cap) tl.to(cap, { opacity: 0, duration: 0.1 }, at + HOLD);
          tl.to(look, { z: 700, xPercent: i % 2 ? 70 : -70, ease: 'power2.in', duration: STEP - HOLD }, at + HOLD)
            .to(look, { opacity: 0, ease: 'power1.in', duration: 0.35 }, at + HOLD + 0.45);
        }
      });
      tl.to({}, { duration: total - tl.duration() }); // keep the last look at the front until the stage ends
      const st = tl.scrollTrigger!;
      const onFocus = (e: FocusEvent) => {
        const i = looks.findIndex((l) => l.contains(e.target as Node));
        if (i < 0) return;
        const y = st.start + (st.end - st.start) * ((i * STEP + HOLD / 2) / tl.duration());
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(y, { immediate: true });
        else window.scrollTo(0, y);
      };
      el.addEventListener('focusin', onFocus);
      return () => { el.removeEventListener('focusin', onFocus); el.classList.remove('is-stage'); };
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} className="stg" data-tone={tone} aria-labelledby="stg-h" style={{ '--n': frames.length } as CSSProperties}>
      <h2 id="stg-h" className="stg-h">{heading}</h2>
      <div className="stg-run">
        <div className="stg-stage">
          <div className="stg-floor" aria-hidden="true" />
          <ol className="stg-looks">
            {frames.map((f, i) => (
              <li key={f.code} className="stg-look" style={{ zIndex: frames.length - i }}>
                <figure>
                  <div className="stg-fig"><Photo code={f.code} lang={lang} sizes="(min-width: 900px) 46vh, 86vw" /></div>
                  {f.name && (
                    <figcaption className="stg-cap">
                      <span className="stg-name">{f.name}</span>
                      <Link href={f.href!}>{viewPiece}<span className="sr-only">: {f.name}</span></Link>
                    </figcaption>
                  )}
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
