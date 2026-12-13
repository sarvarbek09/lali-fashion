import type { Metadata } from 'next';
import Hd from '@/components/house/Hd';
import { Pending } from '@/components/Pending';
import { alternates, section, t, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import ru from '@/lib/content/ru';
import uz from '@/lib/content/uz';
import { HOUSE } from '@/lib/data';
import '@/components/house/house.css';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/visit'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const s = section(strings, lang).visit;
  return { title: s.metaTitle, description: s.metaDescription, alternates: alternates(lang, '/visit/') };
};

const ADDRESS: Record<Locale, string> = { en: HOUSE.address, ru: ru.house.address, uz: uz.house.address };

export default async function Visit({ params }: PageProps<'/[lang]/visit'>) {
  const lang = (await params).lang as Locale;
  const S = section(strings, lang);
  const s = S.visit;
  const d = t(lang);
  return (
    <div className="vs under" data-tone="red">
      <div className="vs-text">
        <h1 className="vs-title">{s.title}</h1>
        <address className="vs-address">
          <span className="sr-only">{s.address}: </span>{ADDRESS[lang]}
        </address>
        <a className="vs-map" href={HOUSE.map} target="_blank" rel="noopener">{d.home.map} <span className="sr-only">{S.newTab}</span></a>
        <dl className="vs-dl">
          <div><dt>{d.visit.hours}</dt><dd><Pending label={s.hoursTbc} /></dd></div>
          <div><dt>{d.visit.orders}</dt><dd>{d.visit.ordersText}</dd></div>
          <div><dt>{d.visit.email}</dt><dd><a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a></dd></div>
          <div>
            <dt>{s.instagram}</dt>
            <dd className="vs-pair">
              <a href={HOUSE.instagram} target="_blank" rel="noopener">@lalifashion<span className="sr-only"> {S.newTab}</span></a>
              <a href={HOUSE.home} target="_blank" rel="noopener">@lali_home<span className="sr-only"> {S.newTab}</span></a>
            </dd>
          </div>
          <div><dt>{s.telegram}</dt><dd><a href={HOUSE.telegram} target="_blank" rel="noopener">t.me/lalifashion<span className="sr-only"> {S.newTab}</span></a></dd></div>
        </dl>
        <a className="vs-btn" href={HOUSE.dm} target="_blank" rel="noopener">{d.visit.message}<span className="sr-only"> {S.newTab}</span></a>
      </div>
      <figure className="vs-photo"><Hd code="DVS2LruCDEU" lang={lang} sizes="(min-width: 1024px) 42vw, 100vw" eager /></figure>
    </div>
  );
}
