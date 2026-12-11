'use client';

import { useEffect, useRef, useState } from 'react';
import { closeOnLinkOrBackdrop } from './Search';

/**
 * Mobile only (CSS hides it from 768px): the "Shop this story (n)" pill for one spread, and its bottom sheet.
 * The pill shows while its spread crosses the middle of the viewport, so only one pill is ever visible.
 * children = the same server-rendered rows as the shop leaf.
 */
export function StoryStrip({ title, pill, close, children }: { title: string; pill: string; close: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const spread = ref.current!.closest('.spread')!;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '-50% 0px -50% 0px' });
    io.observe(spread);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="story-shop">
      <button className="pill" hidden={!inView} onClick={() => dialog.current!.showModal()}>{pill}</button>
      <dialog ref={dialog} className="sheet sheet-story" aria-label={title} onClick={closeOnLinkOrBackdrop}>
        <div className="sheet-panel">
          <div className="sheet-head">
            <h2 className="t-20">{title}</h2>
            <button className="hdr-btn" onClick={() => dialog.current!.close()}>{close}</button>
          </div>
          {children}
        </div>
      </dialog>
    </div>
  );
}
