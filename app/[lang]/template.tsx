import PageTransition from '@/components/motion/PageTransition';

// A template remounts when the top-level section changes (/shop → /collections), so its <ViewTransition> enter/exit fire
// there. Moves inside a section (index → collection, piece → piece) rely on named <Morph> photographs instead.
export default function Template({ children }: LayoutProps<'/[lang]'>) {
  return <PageTransition>{children}</PageTransition>;
}
