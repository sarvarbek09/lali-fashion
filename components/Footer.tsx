import TLink from './TLink';
import { HOUSE } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="ft-top">
          <p className="ft-big">Visit the atelier<br /><em>on Nukus street.</em></p>
          <TLink className="btn" href="/visit/">Plan a visit</TLink>
        </div>
        <div className="ft-cols">
          <div><p className="eyebrow">House</p><TLink className="u" href="/house/">About LALI</TLink><TLink className="u" href="/collections/">Collections</TLink><TLink className="u" href="/archive/">Archive</TLink></div>
          <div><p className="eyebrow">Shop</p><TLink className="u" href="/shop/">All pieces</TLink><a className="u" href={HOUSE.dm} target="_blank" rel="noopener">Order on Instagram</a><a className="u" href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a></div>
          <div><p className="eyebrow">Follow</p><a className="u" href={HOUSE.instagram} target="_blank" rel="noopener">@lalifashion</a><a className="u" href={HOUSE.home} target="_blank" rel="noopener">@lali_home</a></div>
          <div><p className="eyebrow">Boutique</p><p>{HOUSE.address}</p><a className="u" href={HOUSE.map} target="_blank" rel="noopener">Get directions</a></div>
        </div>
        <p className="ft-mark" aria-hidden="true">LALI</p>
        <div className="ft-base">
          <span>© LALI Fashion House, Tashkent</span>
          <span>Photographs: LALI, from @lalifashion</span>
        </div>
      </div>
    </footer>
  );
}
