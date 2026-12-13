import type { Metadata } from 'next';
import Archive from '@/components/Archive';
import { alternates, section, t, type Locale } from '@/lib/i18n';
import strings from '@/lib/i18n-strings/sections/house';
import { ARCHIVE } from '@/lib/data';
import '@/components/house/house.css';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/archive'>): Promise<Metadata> => {
  const lang = (await params).lang as Locale;
  const s = section(strings, lang).archive;
  return { title: s.metaTitle, description: s.metaDescription, alternates: alternates(lang, '/archive/') };
};

export default async function ArchivePage({ params }: PageProps<'/[lang]/archive'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang).archive;
  return (
    <div className="ax under" data-tone="dark">
      <div className="wrap ax-head">
        <h1 className="ax-title">{s.title}</h1>
        <p className="t-14">{s.count(ARCHIVE.length)}</p>
      </div>
      <div className="wrap">
        <Archive ids={ARCHIVE} lang={lang} />
      </div>
    </div>
  );
}
