import type { Metadata } from 'next';
import Archive from '@/components/Archive';
import { t, type Locale, alternates } from '@/lib/i18n';
import { ARCHIVE } from '@/lib/data';

export const generateMetadata = async ({ params }: PageProps<'/[lang]/archive'>): Promise<Metadata> => ({
  title: 'Archive', description: 'An open wall of LALI photographs from 2024 to 2026.',
  alternates: alternates((await params).lang as Locale, '/archive/'),
});

export default async function ArchivePage({ params }: PageProps<'/[lang]/archive'>) {
  const lang = (await params).lang as Locale;
  const s = t(lang).archive;
  return (
    <div className="wrap page">
      <h1>{s.title}</h1>
      <p className="t-14">{s.count(ARCHIVE.length)}</p>
      <Archive ids={ARCHIVE} lang={lang} />
    </div>
  );
}
