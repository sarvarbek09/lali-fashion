'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HTML_LANG, LOCALES, LOCALE_NAME, LOCALE_SHORT, section, switchLocale, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';

/**
 * Premium language switcher with dropdown on desktop, inline on mobile.
 * Desktop: shows current language with dropdown menu
 * Mobile/Menu: shows all languages inline
 */
export default function LangSwitch({ lang, full = false, landmark = true, className = '' }: { lang: Locale; full?: boolean; landmark?: boolean; className?: string }) {
  const path = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const Tag = landmark ? 'nav' : 'div';

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!isOpen) return;
    
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Desktop dropdown version (for header)
  if (!full && !className.includes('menu-langs') && !className.includes('ft-langs')) {
    return (
      <div ref={dropdownRef} className={`lang-dropdown ${className}`}>
        <button 
          className="lang-dropdown-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={section(shell, lang).language}
        >
          <span className="lang-current">{LOCALE_SHORT[lang]}</span>
          <span className="lang-arrow" aria-hidden="true">
            {isOpen ? '▲' : '▼'}
          </span>
        </button>
        
        {isOpen && (
          <div className="lang-dropdown-menu">
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={switchLocale(path, l)}
                lang={HTML_LANG[l]}
                hrefLang={HTML_LANG[l]}
                className={`lang-dropdown-item ${l === lang ? 'is-active' : ''}`}
                onClick={() => setIsOpen(false)}
                prefetch={false}
              >
                <span className="lang-short">{LOCALE_SHORT[l]}</span>
                <span className="lang-full">{LOCALE_NAME[l]}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Mobile/menu/footer inline version (original behavior with enhanced styling)
  return (
    <Tag className={`langs ${className}`} role={landmark ? undefined : 'group'} aria-label={section(shell, lang).language}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={switchLocale(path, l)}
          lang={HTML_LANG[l]}
          hrefLang={HTML_LANG[l]}
          aria-current={l === lang ? 'true' : undefined}
          title={LOCALE_NAME[l]}
          className={`lang-link ${l === lang ? 'is-active' : ''}`}
          prefetch={false}
        >
          {full ? LOCALE_NAME[l] : LOCALE_SHORT[l]}
        </Link>
      ))}
    </Tag>
  );
}
