import type { Metadata } from 'next';
import { Pending } from '@/components/Pending';
import { t, type Locale, alternates } from '@/lib/i18n';
import { HOUSE, img } from '@/lib/data';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/visit'>): Promise<Metadata> => ({
  title: 'Visit', description: 'The LALI boutique and atelier, Nukus street 32, Tashkent. Fittings and orders.',
  alternates: alternates((await params).lang as Locale, '/visit/'),
});

export default async function Visit({ params }: PageProps<'/[lang]/visit'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang);
  return (
    <div className="wrap page visit-page">
      <div className="visit-text">
        <h1>{s.visit.title}</h1>
        <p className="t-20">{HOUSE.address}</p>
        <a href={HOUSE.map} target="_blank" rel="noopener">{s.home.map}</a>
        <dl className="pdp-dl">
          <div><dt>{s.visit.hours}</dt><dd><Pending label={s.home.hoursTbc} /></dd></div>
          <div><dt>{s.visit.orders}</dt><dd>{s.visit.ordersText}</dd></div>
          <div><dt>{s.visit.email}</dt><dd><a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a></dd></div>
          <div><dt>Instagram</dt><dd><a href={HOUSE.instagram} target="_blank" rel="noopener">@lalifashion</a> · <a href={HOUSE.home} target="_blank" rel="noopener">@lali_home</a></dd></div>
        </dl>
        <a className="bag-btn" href={HOUSE.dm} target="_blank" rel="noopener">{s.visit.message}</a>
      </div>
      <img src={img('p78')} alt="Two pomegranates on a plate over a ruby LALI cloth" width={800} height={1000} />
    </div>
  );
}
