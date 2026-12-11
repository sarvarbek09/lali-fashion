import { HOUSE } from '@/lib/data';
import { getProduct } from '@/lib/catalog';
import type { BagLine } from '@/lib/bag';

const OPENING = 'Hello LALI, I would like to order the following pieces. Please reply with price and availability.';
const SUBJECT = 'Order request from the LALI website';
const LIMIT = 1800;

function lines(bag: BagLine[], origin: string | null): string[] {
  return bag.map((l, i) => {
    const name = getProduct(l.slug)?.name ?? l.slug;
    const head = `${i + 1}. ${name}, ${l.size ? `size ${l.size}` : 'size to confirm'}, × ${l.qty}`;
    return origin === null ? head : `${head}\n   ${origin}/en/shop/${l.slug}/`;
  });
}

const compose = (ls: string[]) => [OPENING, '', ...ls].join('\n');

export const orderMessage = (bag: BagLine[], origin: string): string => compose(lines(bag, origin));

export function mailtoHref(bag: BagLine[], origin: string): string {
  const href = (body: string) =>
    `mailto:${HOUSE.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(body)}`;
  const full = href(orderMessage(bag, origin));
  if (full.length <= LIMIT) return full;
  const plain = lines(bag, null);
  const noLinks = href(compose(plain));
  if (noLinks.length <= LIMIT) return noLinks;
  for (let n = plain.length - 1; n > 0; n--) {
    const k = plain.length - n;
    const h = href(compose([...plain.slice(0, n), `…and ${k} more pieces (list in the next message)`]));
    if (h.length <= LIMIT) return h;
  }
  return href(compose([]));
}
