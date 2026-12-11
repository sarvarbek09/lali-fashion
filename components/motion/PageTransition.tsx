import { ViewTransition, type ReactNode } from 'react';

/**
 * Wrap a page's content (in page.tsx, not a layout: layouts persist, so enter/exit never fire there).
 * Crossfade with a short rise on every <Link> navigation; browsers without the View Transitions API swap instantly.
 * CSS: globals.css "page transitions".
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * A photograph that morphs between pages: give the same `name` on both ends (e.g. `piece-${slug}`).
 * A name must be unique on a page; never name images inside dialogs or repeated lists.
 */
export function Morph({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
