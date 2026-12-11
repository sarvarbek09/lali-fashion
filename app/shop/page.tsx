import type { Metadata } from 'next';
import Shop from '@/components/Shop';
import { Reveal } from '@/components/Motion';

export const metadata: Metadata = { title: 'Shop', description: 'Couture, ready-to-wear, menswear and accessories by LALI. Add pieces to a list and ask the atelier for price, sizes and availability.' };

export default function ShopPage() {
  return (
    <div className="page-top wrap">
      <div className="shop-head">
        <Reveal as="h1" text="The pieces" className="page-h" />
        <p className="shop-note">LALI sells from its Tashkent boutique and ships worldwide. Prices are given on request: save the pieces you like and send the list to the atelier in one message.</p>
      </div>
      <Shop />
    </div>
  );
}
