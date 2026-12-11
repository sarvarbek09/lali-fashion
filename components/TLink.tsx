'use client';

import Link from 'next/link';
import { useShell } from './Shell';

type Props = React.ComponentProps<typeof Link> & { href: string };

// Plain Link for the browser (prefetch, middle-click, keyboard), curtain transition for a normal click.
export default function TLink({ href, onClick, ...rest }: Props) {
  const { go } = useShell();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href);
      }}
      {...rest}
    />
  );
}
