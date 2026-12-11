import Link from 'next/link';
import LangSwitch from './LangSwitch';
import { href, section, t, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';
import { HOUSE } from '@/lib/data';

// Ink field. The category links double as the no-JS route to the shop on mobile (the menu sheet needs JS).
export default function Footer({ lang }: { lang: Locale }) {
  const s = t(lang);
  const sh = section(shell, lang);
  const links: [string, string][] = [
    ['/shop/', s.shop.all], ['/shop/women/', s.nav.women], ['/shop/men/', s.nav.men], ['/shop/accessories/', s.nav.accessories],
    ['/collections/', s.nav.collections], ['/house/', s.nav.house], ['/lali/', sh.lali], ['/visit/', s.nav.visit], ['/archive/', s.nav.archive],
  ];
  return (
    <footer className="ft" data-tone="dark">
      <div className="wrap ft-in">
        <p className="ft-mark wordmark" aria-hidden="true">LALI</p>
        <address className="ft-house">
          <span>{HOUSE.address}</span>
          <a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a>
          <a href={HOUSE.instagram} target="_blank" rel="noopener">@lalifashion</a>
          <a href={HOUSE.telegram} target="_blank" rel="noopener">{sh.telegram}</a>
        </address>
        <nav aria-label={s.footer.nav}>
          <ul className="ft-links">
            {links.map(([p, label]) => <li key={p}><Link href={href(lang, p)}>{label}</Link></li>)}
          </ul>
        </nav>
        <LangSwitch lang={lang} full landmark={false} className="ft-langs" />
        <p className="ft-note t-14">{s.footer.shipping}</p>
        <p className="ft-base t-12">{s.footer.credit}</p>
      </div>
    </footer>
  );
}
