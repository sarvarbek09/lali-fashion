import { describe, expect, it } from 'vitest';
import { alternates, href, isLocale, localizeCollection, section, switchLocale, t, withFallback } from '@/lib/i18n';
import { COLLECTIONS } from '@/lib/data';

describe('i18n', () => {
  it('prefixes paths with the locale', () => {
    expect(href('en', '/shop/')).toBe('/en/shop/');
    expect(href('ru', '/')).toBe('/ru/');
  });
  it('accepts en, ru and uz only', () => {
    for (const l of ['en', 'ru', 'uz']) expect(isLocale(l)).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale('toString')).toBe(false);
  });
  it('returns the English dictionary and the translated ones', () => {
    expect(t('en').notFound.title).toBe('Page not found');
    expect(t('uz').product.addNamed('X')).toBe('Savatga qo‘shish: X');
  });
  it('switches the locale of a path and keeps the rest', () => {
    expect(switchLocale('/en/shop/ikat-silk-dress/', 'ru')).toBe('/ru/shop/ikat-silk-dress/');
    expect(switchLocale('/uz/', 'en')).toBe('/en/');
    expect(switchLocale('/ru', 'uz')).toBe('/uz/');
    expect(switchLocale('/nope/x/', 'ru')).toBe('/ru/');
  });
  it('builds hreflang alternates with x-default', () => {
    const a = alternates('ru', '/visit/');
    expect(a.canonical).toBe('/ru/visit/');
    expect(a.languages).toEqual({ en: '/en/visit/', ru: '/ru/visit/', 'uz-Latn': '/uz/visit/', 'x-default': '/en/visit/' });
  });
  it('falls back to English key by key', () => {
    const en = { a: 'A', n: { b: 'B', f: (x: number) => `${x}` } };
    const m = withFallback(en, { n: { b: 'Б' } });
    expect(m).toMatchObject({ a: 'A', n: { b: 'Б' } });
    expect(m.n.f(2)).toBe('2');
    expect(section({ en, ru: { a: 'А' } }, 'ru').a).toBe('А');
    expect(section({ en }, 'uz').n.b).toBe('B');
  });
  it('localizes content from an overlay and keeps English otherwise', () => {
    const c = COLLECTIONS[0];
    expect(localizeCollection(c, 'ru', { [c.slug]: { title: 'Меланхолия' } })).toMatchObject({ title: 'Меланхолия', lede: c.lede });
    expect(localizeCollection(c, 'en')).toBe(c);
    expect(localizeCollection(c, 'ru').lede).not.toBe(c.lede);
  });
});
