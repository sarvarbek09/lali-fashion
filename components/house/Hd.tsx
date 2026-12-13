import { getMedia, hdSrc, hdSrcSet } from '@/lib/media';
import type { Locale } from '@/lib/i18n';

/** An HD photograph from lib/media.ts with its alt in the page language. */
export default function Hd({ code, lang, sizes, className, eager }: { code: string; lang: Locale; sizes: string; className?: string; eager?: boolean }) {
  const m = getMedia(code);
  if (!m) throw new Error(`unknown media ${code}`); // build-time: a typo must fail the export, not ship a broken image
  return (
    <img
      className={className}
      src={hdSrc(code)}
      srcSet={hdSrcSet(code)}
      sizes={sizes}
      width={m.w}
      height={m.h}
      alt={m.alt[lang]}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}
