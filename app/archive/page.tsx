import type { Metadata } from 'next';
import Archive from '@/components/Archive';
import { ARCHIVE } from '@/lib/data';

export const metadata: Metadata = { title: 'Archive', description: 'An open wall of LALI photographs from 2024 to 2026. Drag to explore.' };

export default function ArchivePage() {
  return (
    <>
      <h1 className="sr-only">Archive</h1>
      <Archive ids={ARCHIVE} />
      <div className="ar-hud" aria-hidden="true">
        <span>Archive</span>
        <span>{ARCHIVE.length} photographs · drag to explore</span>
      </div>
    </>
  );
}
