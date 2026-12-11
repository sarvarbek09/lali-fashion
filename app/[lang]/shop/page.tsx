import type { Metadata } from 'next';
import Shop from '@/components/Shop';
import type { Locale } from '@/lib/i18n';

export const metadata: Metadata = { title: 'Shop', description: 'Couture, ready-to-wear, menswear and accessories by LALI. Add pieces to a list and ask the atelier for price, sizes and availability.' };

export default async function ShopPage({ params }: PageProps<'/[lang]/shop'>) {
  const lang = (await params).lang as Locale;
  return (
    <div className="page-top wrap">
      <div className="shop-head">
        <h1>The pieces</h1>
        <p className="shop-note">LALI sells from its Tashkent boutique. Prices are given on request: save the pieces you like and send the list to the atelier in one message.</p>
      </div>
      <Shop lang={lang} />
    </div>
  );
}
