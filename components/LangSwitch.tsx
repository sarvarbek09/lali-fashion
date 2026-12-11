'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HTML_LANG, LOCALES, LOCALE_NAME, LOCALE_SHORT, section, switchLocale, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';

/**
 * Links to the same page in each locale. `full` names each language in itself (menu, footer); otherwise En / Ru / Uz.
 * `landmark={false}` renders a labelled group instead of a nav, for a second copy on the same page (footer).
 */
export default function LangSwitch({ lang, full = false, landmark = true, className = '' }: { lang: Locale; full?: boolean; landmark?: boolean; className?: string }) {
  const path = usePathname();
  const Tag = landmark ? 'nav' : 'div';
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
          prefetch={false}
        >
          {full ? LOCALE_NAME[l] : LOCALE_SHORT[l]}
        </Link>
      ))}
    </Tag>
  );
}
