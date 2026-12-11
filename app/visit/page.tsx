import type { Metadata } from 'next';
import { Parallax, Reveal } from '@/components/Motion';
import { HOUSE, img } from '@/lib/data';

export const metadata: Metadata = { title: 'Visit', description: 'The LALI boutique and atelier, Nukus street 32, Tashkent. Fittings, orders and worldwide shipping.' };

export default function Visit() {
  return (
    <section className="visit page-top wrap">
      <div className="visit-text">
        <p className="eyebrow">Boutique and atelier</p>
        <Reveal as="h1" text="Nukus street 32, Tashkent" className="visit-h" />
        <p className="muted">Yakkasaray district</p>
        <dl className="visit-lines">
          <div><dt>Orders and fittings</dt><dd>Message the house on Instagram or write by email; the atelier answers with price, sizes and availability.</dd></div>
          <div><dt>Shipping</dt><dd>Worldwide, from Tashkent.</dd></div>
          <div><dt>Email</dt><dd><a className="u" href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a></dd></div>
          <div><dt>Instagram</dt><dd><a className="u" href={HOUSE.instagram} target="_blank" rel="noopener">@lalifashion</a> · <a className="u" href={HOUSE.home} target="_blank" rel="noopener">@lali_home</a></dd></div>
        </dl>
        <div className="visit-actions">
          <a className="btn" href={HOUSE.map} target="_blank" rel="noopener">Get directions</a>
          <a className="btn line" href={HOUSE.dm} target="_blank" rel="noopener">Message LALI</a>
        </div>
      </div>
      <Parallax src={img('p78')} alt="Two pomegranates on a plate over a ruby LALI cloth" className="visit-pic" eager />
    </section>
  );
}
