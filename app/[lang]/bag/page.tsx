import type { Metadata } from 'next';
import { BagContents } from '@/components/BagSheet';
import { HOUSE } from '@/lib/data';
import { t, type Locale } from '@/lib/i18n';

export const metadata: Metadata = { title: 'Bag', robots: { index: false } };

export default async function BagPage({ params }: PageProps<'/[lang]/bag'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang).bag;
  return (
    <section className="wrap bag-page">
      <h1 className="t-28">{s.title}</h1>
      <noscript>
        <p>{s.noscript} <a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a>.</p>
      </noscript>
      <BagContents lang={lang} />
    </section>
  );
}
