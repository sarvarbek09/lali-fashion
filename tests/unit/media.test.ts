import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { COLLECTIONS } from '@/lib/data';
import { HD_WIDTHS, MEDIA, hdSrc, mediaFor } from '@/lib/media';

describe('media registry', () => {
  it('every entry has both webp files on disk', () => {
    for (const m of MEDIA) for (const w of HD_WIDTHS) expect(existsSync(`public${hdSrc(m.code, w)}`), `${m.code}-${w}`).toBe(true);
  });
  it('codes are unique, collections exist, alts are filled in all three languages', () => {
    expect(new Set(MEDIA.map((m) => m.code)).size).toBe(MEDIA.length);
    const slugs = new Set(COLLECTIONS.map((c) => c.slug));
    for (const m of MEDIA) {
      if (m.collection) expect(slugs.has(m.collection), m.code).toBe(true);
      for (const l of ['en', 'ru', 'uz'] as const) expect(m.alt[l].length, `${m.code} ${l}`).toBeGreaterThan(10);
    }
  });
  it('every collection has photographs', () => {
    for (const c of COLLECTIONS) expect(mediaFor(c.slug).length, c.slug).toBeGreaterThanOrEqual(5);
  });
});
