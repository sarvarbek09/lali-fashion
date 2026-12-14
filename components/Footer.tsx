import Link from 'next/link';
import LangSwitch from './LangSwitch';
import { href, section, t, type Locale } from '@/lib/i18n';
import shell from '@/lib/i18n-strings/sections/shell';
import { HOUSE } from '@/lib/data';
import ru from '@/lib/content/ru';
import uz from '@/lib/content/uz';
import { TashkentClock } from '@/components/motion/Clock';

/** The boutique's address in each language (the Visit page uses it too). */
export const ADDRESS: Record<Locale, string> = { en: HOUSE.address, ru: ru.house.address, uz: uz.house.address };

const CITY: Record<Locale, string> = { en: 'Tashkent', ru: 'Ташкент', uz: 'Toshkent' };
const CONTACT: Record<Locale, string> = { en: 'Contact', ru: 'Контакты', uz: 'Aloqa' };
const TOP: Record<Locale, string> = { en: 'Back to top', ru: 'Наверх', uz: 'Yuqoriga' };

// The end of every page, set the way the quiet houses set theirs (Toteme, Khaite, The Row): small type in a few
// columns, a hairline, the house's name kept small. The category links double as the no-JS route to the shop.
export default function Footer({ lang }: { lang: Locale }) {
  const s = t(lang);
  const sh = section(shell, lang);
  const shop: [string, string][] = [['/shop/', s.shop.all], ['/shop/women/', s.nav.women], ['/shop/men/', s.nav.men], ['/shop/accessories/', s.nav.accessories]];
  const house: [string, string][] = [['/collections/', s.nav.collections], ['/house/', s.nav.house], ['/lali/', sh.lali], ['/archive/', s.nav.archive]];
  return (
    <footer className="ft" data-tone="dark">
      <div className="wrap ft-grid">
        <div className="ft-brand">
          <Link href={href(lang, '/')} className="ft-wm" aria-label={s.nav.homeLabel}>LALI<span>Fashion</span></Link>
        </div>
        <nav className="ft-col" aria-label={s.nav.shop}>
          <p className="ft-h">{s.nav.shop}</p>
          <ul>{shop.map(([p, l]) => <li key={p}><Link href={href(lang, p)}>{l}</Link></li>)}</ul>
        </nav>
        <nav className="ft-col" aria-label={s.nav.house}>
          <p className="ft-h">{s.nav.house}</p>
          <ul>{house.map(([p, l]) => <li key={p}><Link href={href(lang, p)}>{l}</Link></li>)}</ul>
        </nav>
        <address className="ft-col">
          <p className="ft-h">{CONTACT[lang]}</p>
          <ul>
            <li><Link href={href(lang, '/visit/')}>{ADDRESS[lang]}</Link></li>
            <li><a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a></li>
            <li><a href={HOUSE.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a href={HOUSE.telegram} target="_blank" rel="noopener">{sh.telegram}</a></li>
          </ul>
        </address>
        <div className="ft-col">
          <p className="ft-h">{CITY[lang]}</p>
          <TashkentClock label="" />
          <LangSwitch lang={lang} full landmark={false} className="ft-langs" />
        </div>
      </div>
      <div className="wrap ft-base">
        <p>{s.footer.credit}</p>
        <p>{s.footer.shipping}</p>
        <a href="#main" className="ft-top">{TOP[lang]} ↑</a>
      </div>
    </footer>
  );
}
