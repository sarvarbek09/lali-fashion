'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { HOUSE, LOOKS, img } from '@/lib/data';

// Interim enquiry-list provider; Task 5 replaces it with the bag (lib/bag.ts).
type Ctx = { list: string[]; toggle: (slug: string) => void; openList: () => void };
const ShellCtx = createContext<Ctx | null>(null);
export const useShell = () => useContext(ShellCtx)!;

export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Shell({ children, nav }: { children: React.ReactNode; nav: React.ReactNode }) {
  const [list, setList] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // enquiry list survives reloads; storage can throw in private modes
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
      setList(JSON.parse(localStorage.getItem('lali-list') || '[]'));
    } catch {}
  }, []);
  const toggle = useCallback((slug: string) => {
    setList((l) => {
      const n = l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug];
      try {
        localStorage.setItem('lali-list', JSON.stringify(n));
      } catch {}
      return n;
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('lock', drawer || !!document.querySelector('.ar-stage'));
    if (!drawer) return;
    // focus moves into the drawer and comes back to where it was
    const back = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false);
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); back?.focus(); };
  }, [drawer]);

  const items = LOOKS.filter((l) => list.includes(l.slug));
  const mail = `mailto:${HOUSE.email}?subject=${encodeURIComponent('Enquiry from lali website')}&body=${encodeURIComponent(
    `Hello LALI,\n\nI would like to ask about price, sizes and availability for:\n\n${items.map((i) => `- ${i.name}`).join('\n')}\n\nThank you.`,
  )}`;

  return (
    <ShellCtx.Provider value={{ list, toggle, openList: () => setDrawer(true) }}>
      <div inert={drawer}>
        {nav}
        {children}
      </div>
      <aside className={drawer ? 'drawer open' : 'drawer'} aria-hidden={!drawer} aria-label="Enquiry list">
        <button className="drawer-scrim" tabIndex={drawer ? 0 : -1} aria-label="Close list" onClick={() => setDrawer(false)} />
        <div className="drawer-panel">
          <div>
            <h2>Enquiry list</h2>
            <button ref={closeBtn} tabIndex={drawer ? 0 : -1} onClick={() => setDrawer(false)}>Close</button>
          </div>
          {items.length === 0 ? (
            <p>Nothing saved yet. Add pieces from the shop and send them to the house in one message.</p>
          ) : (
            <ul className="drawer-list">
              {items.map((i) => (
                <li key={i.slug}>
                  <img src={img(i.images[0])} alt="" />
                  <p>{i.name}</p>
                  <p>{i.line} · price on request</p>
                  <button tabIndex={drawer ? 0 : -1} onClick={() => toggle(i.slug)}>Remove</button>
                </li>
              ))}
            </ul>
          )}
          <p>LALI does not publish prices online. The atelier replies with price, sizes and availability.</p>
          <a aria-disabled={!items.length} tabIndex={drawer && items.length ? 0 : -1} href={items.length ? mail : undefined}>Send by email</a>
          <a tabIndex={drawer ? 0 : -1} href={HOUSE.dm} target="_blank" rel="noopener">Message on Instagram</a>
        </div>
      </aside>
    </ShellCtx.Provider>
  );
}
