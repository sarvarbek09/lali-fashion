import type { Metadata } from 'next';
import '../globals.css';

export const metadata: Metadata = { title: 'LALI', robots: { index: false } };

// Root `/` only forwards to the default locale; it has its own root layout because `[lang]` owns <html lang>.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
