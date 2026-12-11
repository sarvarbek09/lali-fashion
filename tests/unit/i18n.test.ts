import { describe, expect, it } from 'vitest';
import { href, isLocale, t } from '@/lib/i18n';

describe('i18n', () => {
  it('prefixes paths with the locale', () => {
    expect(href('en', '/shop/')).toBe('/en/shop/');
    expect(href('en', '/')).toBe('/en/');
  });
  it('accepts only enabled locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('ru')).toBe(false);
    expect(isLocale('toString')).toBe(false);
  });
  it('returns the English dictionary', () => {
    expect(t('en').notFound.title).toBe('Page not found');
  });
});
