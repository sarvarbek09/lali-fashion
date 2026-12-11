'use client';

import { usePathname } from 'next/navigation';
import { createContext, useContext, useState, useSyncExternalStore } from 'react';
import { BAG_KEY, LEGACY_KEY, addLine, bagCount, parseBag, removeLine, setQty, type BagLine } from '@/lib/bag';
import type { Locale } from '@/lib/i18n';
import BagSheet from './BagSheet';

type Bag = {
  lines: BagLine[]; count: number;
  add(slug: string, size: string | null): void;
  setQty(slug: string, size: string | null, qty: number): void;
  remove(slug: string, size: string | null): void;
  open(): void;
};
const BagCtx = createContext<Bag | null>(null);
export const useBag = () => useContext(BagCtx)!;

export const reduced = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Cached read of storage, re-read on every write and when another tab changes it; if storage throws it lives in memory.
const EMPTY: BagLine[] = [];
let lines: BagLine[] | null = null;
const subs = new Set<() => void>();
let memory = false; // storage threw: the cache is the only copy, never drop it

function save(next: BagLine[]) {
  lines = next;
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(next));
    localStorage.removeItem(LEGACY_KEY);
  } catch {
    memory = true;
  }
}
function read(): BagLine[] {
  if (lines === null) {
    let legacy: string | null = null;
    try {
      legacy = localStorage.getItem(LEGACY_KEY);
      lines = parseBag(localStorage.getItem(BAG_KEY), legacy);
    } catch {
      memory = true;
      lines = [];
    }
    if (legacy !== null) save(lines); // migrate the old enquiry list once
  }
  return lines;
}
const notify = () => subs.forEach((s) => s());
// re-read before writing so a piece added in another tab is not overwritten
const update = (f: (b: BagLine[]) => BagLine[]) => { if (!memory) lines = null; save(f(read())); notify(); };
const onStorage = (e: StorageEvent) => { if (e.key === BAG_KEY || e.key === null) { lines = null; notify(); } };
const subscribe = (s: () => void) => {
  if (!subs.size) window.addEventListener('storage', onStorage);
  subs.add(s);
  return () => { subs.delete(s); if (!subs.size) window.removeEventListener('storage', onStorage); };
};

export default function BagProvider({ children, nav, lang }: { children: React.ReactNode; nav: React.ReactNode; lang: Locale }) {
  const bag = useSyncExternalStore(subscribe, read, () => EMPTY);
  const [isOpen, setOpen] = useState(false);
  // a link followed from the sheet lands on a new page: close it (adjusted during render)
  const path = usePathname();
  const [seen, setSeen] = useState(path);
  if (seen !== path) { setSeen(path); setOpen(false); }
  const value: Bag = {
    lines: bag,
    count: bagCount(bag),
    add: (slug, size) => update((b) => addLine(b, slug, size)),
    setQty: (slug, size, qty) => update((b) => setQty(b, slug, size, qty)),
    remove: (slug, size) => update((b) => removeLine(b, slug, size)),
    open: () => setOpen(true),
  };
  return (
    <BagCtx.Provider value={value}>
      {nav}
      {children}
      <BagSheet lang={lang} open={isOpen} onClose={() => setOpen(false)} />
    </BagCtx.Provider>
  );
}
