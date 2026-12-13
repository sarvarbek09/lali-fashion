import type { Metadata } from 'next';
import { BagContents } from '@/components/BagSheet';
import { HOUSE } from '@/lib/data';
import { t, type Locale, alternates } from '@/lib/i18n';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/bag'>): Promise<Metadata> => ({
  title: t((await params).lang as Locale).bag.title, robots: { index: false },
  alternates: alternates((await params).lang as Locale, '/bag/'),
});

export default async function BagPage({ params }: PageProps<'/[lang]/bag'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang).bag;
  return (
    <section className="letter-page">
      <h1>{s.title}</h1>
      <noscript>
        <p>{s.noscript} <a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a>.</p>
      </noscript>
      <BagContents lang={lang} />
    </section>
  );
}
