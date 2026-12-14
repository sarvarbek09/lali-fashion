import { preload } from 'react-dom';
import { getMedia, hdSrc, hdSrcSet } from '@/lib/media';
import type { Locale } from '@/lib/i18n';

/**
 * An HD photograph from lib/media.ts with its localized alt (alt="" when a caption next to it already says it).
 * `eager` marks the page's LCP image: loaded at high priority and preloaded from <head> with the same srcset/sizes.
 */
export function Photo({ code, lang, sizes, className, eager, decorative }: {
  code: string; lang: Locale; sizes: string; className?: string; eager?: boolean; decorative?: boolean;
}) {
  const m = getMedia(code);
  if (!m) return null;
  if (eager) preload(hdSrc(code, 800), { as: 'image', imageSrcSet: hdSrcSet(code), imageSizes: sizes, fetchPriority: 'high' });
  return (
    <img
      className={className}
      src={hdSrc(code, 800)}
      srcSet={hdSrcSet(code)}
      sizes={sizes}
      alt={decorative ? '' : m.alt[lang]}
      width={m.w}
      height={m.h}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}
