// Every fact here comes from @lalifashion captions or the press linked in PRESS.
// Photographs: LALI, taken from @lalifashion. No prices are published by the house, so none are shown.

export const img = (id: string) => (id.startsWith('p') ? `/img/lk/${id}.webp` : `/img/${id}.webp`);

export type Line = 'Couture' | 'Ready-to-wear' | 'Menswear' | 'Accessories';

export type Collection = {
  slug: string;
  title: string;
  season: string;
  place: string;
  lede: string;
  body: string[];
  cover: string;
  images: string[];
};

export const COLLECTIONS: Collection[] = [
  {
    slug: 'melancholia',
    title: 'Melancholia',
    season: '2026',
    place: 'Tashkent',
    lede: 'Black, gold and pomegranate, shot in low light.',
    body: [
      'The house calls these three colours its mood. Ruby velvet jackets carry gold and floral embroidery; black tulle falls to a chequered floor; gold diadems hold the hair back.',
      'The collection is in the LALI boutique on Nukus street.',
    ],
    cover: 'mel-2',
    images: ['mel-2', 'mel-1', 'mel-3', 'hero-red', 'hero-two', 'p2', 'p6'],
  },
  {
    slug: 'ss26',
    title: 'Two Heroines',
    season: 'Spring–Summer 2026',
    place: 'Tashkent',
    lede: 'One collection, told through two women.',
    body: [
      'Ruby taffeta, sheer gloves and a bow tied at the bust on one; a tailored black jacket, lace and an embroidered belt on the other.',
      'Shot among carved wood, suzani and kilim, with the gold work kept to belts, cuffs and borders.',
    ],
    cover: 'ss-3',
    images: ['ss-3', 'ss-2', 'p31', 'golden', 'p28', 'p30', 'p32', 'p35', 'p37', 'p38', 'p41', 'p43', 'p44', 'p47', 'p48', 'p49', 'ss-1', 'ss-4'],
  },
  {
    slug: 'menswear',
    title: 'Menswear',
    season: '2026',
    place: 'Tashkent',
    lede: 'Velvet, gold embroidery and accessories made by hand.',
    body: [
      'A modern take on menswear through the house’s handwork: velvet coats and jackets, borders in gold thread, wide trousers and a white shirt.',
      'Behind each piece are months of work by gulbur masters, the embroiderers who work in metal thread.',
    ],
    cover: 'men-1',
    images: ['men-1', 'p40', 'men-3', 'p33', 'p36', 'p45', 'men-2'],
  },
  {
    slug: 'spring-2026',
    title: 'Tashkent Sets the Rhythm',
    season: 'Spring 2026',
    place: 'Tashkent streets',
    lede: 'Ikat coats walked through the city.',
    body: [
      'A spring story shot on Tashkent’s granite steps and colonnades: hand-woven ikat coats in blue, coral and black and white, worn over black tailoring and lace.',
      'Embroidered bags and headpieces finish each look.',
    ],
    cover: 'p52',
    images: ['p52', 'p51', 'p55', 'p58', 'p54', 'p56', 'p59', 'p60', 'p61', 'p50'],
  },
  {
    slug: 'fw25-couture',
    title: 'The Gold of Bukhara',
    season: 'Couture Fall–Winter 2025/26',
    place: 'Paris · Bukhara · Urumqi',
    lede: 'An ode to Bukhara’s gold embroidery, shown in Paris in July 2025.',
    body: [
      'LALI showed the collection in Paris during Haute Couture week, with jewellery by SALTANAT Diamonds Gallery of Kazakhstan. It reworks the old needlework of Bukhara’s gold embroiderers for today.',
      'The ruby shade LAL — the word means ruby — runs through it, with the Lali circle sewn on the back of traditional chapans. In September 2025 the collection became LALI’s debut in China, at EuroAsia Fashion Week in Urumqi.',
    ],
    cover: 'p87',
    images: ['p87', 'p96', 'p102', 'p86', 'p89', 'p109', 'p118', 'p120', 'p85', 'p128', 'p111', 'p112', 'p100', 'p101', 'p103', 'p105', 'p108', 'p110', 'p113', 'p116', 'p123', 'p124', 'p125', 'p127', 'p129', 'p132', 'p134', 'p137', 'p139', 'p143', 'p151', 'p68', 'p70', 'p75', 'p83', 'p88', 'p90', 'p95', 'p98'],
  },
  {
    slug: 'ss25-scheherazade',
    title: 'Ballet & Poetry',
    season: 'Spring–Summer 2025',
    place: 'Bolshoi Theatre, Tashkent',
    lede: 'Diaghilev’s Scheherazade meets Navoi’s Layli and Majnun.',
    body: [
      'Lali Fazilova drew on Sergei Diaghilev’s Paris ballet Scheherazade and on Alisher Navoi’s poetry. The show took place in the halls of the Bolshoi Theatre in Tashkent, during Uzbekistan Fashion Week.',
      'Suzani panels, ikat silk, knitted sweaters with miniature-painting scenes, and embroidered caps.',
    ],
    cover: 'p184',
    images: ['p184', 'p183', 'p157', 'p159', 'p160', 'p161', 'p163', 'p164', 'p165', 'p166', 'p168', 'p170', 'p172', 'p176', 'p177', 'p179', 'p180', 'p181', 'p182', 'p185', 'p187', 'p188', 'p191', 'p192', 'p193', 'p194', 'p196', 'p197', 'p106'],
  },
];

export type Look = { slug: string; name: string; line: Line; collection: string; images: string[]; note: string };

export const LOOKS: Look[] = [
  { slug: 'ruby-velvet-zardozi-jacket', name: 'Ruby velvet jacket, gold zardozi', line: 'Couture', collection: 'melancholia', images: ['mel-1', 'mel-2'], note: 'Velvet with gold and floral hand embroidery, bell cuffs.' },
  { slug: 'black-tulle-gown', name: 'Black tulle gown', line: 'Couture', collection: 'melancholia', images: ['mel-3'], note: 'Layered black tulle with embroidered detail at the waist.' },
  { slug: 'ruby-silk-coat', name: 'Ruby silk coat', line: 'Couture', collection: 'melancholia', images: ['hero-red', 'hero-two'], note: 'Ruby silk covered in gold and coloured embroidery.' },
  { slug: 'ruby-taffeta-bow-dress', name: 'Ruby taffeta bow dress', line: 'Ready-to-wear', collection: 'ss26', images: ['ss-3'], note: 'A bow tied at the bust, a balloon skirt, embroidered panels at the hip.' },
  { slug: 'black-jacket-embroidered-belt', name: 'Black jacket with embroidered belt', line: 'Ready-to-wear', collection: 'ss26', images: ['ss-2'], note: 'Tailored black wool, cinched with a hand-embroidered belt.' },
  { slug: 'black-silk-robe-ruby-sash', name: 'Black silk robe, ruby sash', line: 'Couture', collection: 'ss26', images: ['ss-1', 'p44'], note: 'Black silk under dense gold embroidery, tied with a ruby sash.' },
  { slug: 'floral-embroidered-jacket', name: 'Black jacket with embroidered flowers', line: 'Ready-to-wear', collection: 'ss26', images: ['p31'], note: 'Coloured flowers on black, worn with a long lace skirt.' },
  { slug: 'burgundy-velvet-robe', name: 'Burgundy velvet robe', line: 'Couture', collection: 'ss26', images: ['p41'], note: 'Velvet with a gold-embroidered front.' },
  { slug: 'gold-border-black-coat', name: 'Black coat with gold borders', line: 'Couture', collection: 'ss26', images: ['p37', 'p30'], note: 'Long black coat edged in gold thread.' },
  { slug: 'ikat-silk-dress', name: 'Ikat silk dress', line: 'Ready-to-wear', collection: 'ss26', images: ['p47'], note: 'Ruby and pink ikat with a tulle veil.' },
  { slug: 'velvet-vest-puff-sleeves', name: 'Velvet vest and puff-sleeve blouse', line: 'Ready-to-wear', collection: 'ss26', images: ['p38'], note: 'Ruby velvet vest with gold embroidery over a white blouse.' },
  { slug: 'oversized-black-blazer', name: 'Oversized black blazer', line: 'Ready-to-wear', collection: 'ss26', images: ['p43'], note: 'Worn over a ruffled black skirt.' },
  { slug: 'blue-ikat-coat', name: 'Blue ikat coat', line: 'Ready-to-wear', collection: 'spring-2026', images: ['p51'], note: 'Hand-woven ikat with an organza collar.' },
  { slug: 'coral-ikat-coat', name: 'Coral ikat coat', line: 'Ready-to-wear', collection: 'spring-2026', images: ['p52', 'p60'], note: 'Coral and indigo ikat with striped borders.' },
  { slug: 'monochrome-ikat-coat', name: 'Black and white ikat coat', line: 'Ready-to-wear', collection: 'spring-2026', images: ['p58', 'p54'], note: 'Long ikat coat over a black skirt.' },
  { slug: 'suzani-coat', name: 'Suzani coat', line: 'Ready-to-wear', collection: 'spring-2026', images: ['p55'], note: 'Embroidered suzani panels on a long coat.' },
  { slug: 'zigzag-ikat-coat', name: 'Zigzag ikat coat', line: 'Ready-to-wear', collection: 'spring-2026', images: ['p61', 'p56'], note: 'Blue zigzag ikat over a black blazer.' },
  { slug: 'gold-embroidered-coat-tulle', name: 'Gold-embroidered coat, tulle trousers', line: 'Couture', collection: 'spring-2026', images: ['p50'], note: 'Black coat with gold embroidery over grey tulle.' },
  { slug: 'navy-velvet-chapan', name: 'Navy velvet chapan', line: 'Menswear', collection: 'menswear', images: ['men-1', 'p40'], note: 'Velvet chapan with wide gold-embroidered borders.' },
  { slug: 'black-jacket-tassel-tie', name: 'Black jacket, tasselled tie', line: 'Menswear', collection: 'menswear', images: ['men-3'], note: 'Gold embroidery at the shoulder, a hand-made tasselled tie.' },
  { slug: 'black-bomber-gold-motifs', name: 'Black bomber with gold motifs', line: 'Menswear', collection: 'menswear', images: ['men-2', 'p45'], note: 'Small gold motifs on black, worn with wide trousers.' },
  { slug: 'embroidered-black-suit', name: 'Black suit, embroidered seams', line: 'Menswear', collection: 'menswear', images: ['p33', 'p36'], note: 'Gold embroidery down the trouser seams and at the chest.' },
  { slug: 'green-silk-coat', name: 'Green silk coat, Bukhara gold', line: 'Couture', collection: 'fw25-couture', images: ['p87', 'p120', 'p86'], note: 'Green silk with gold and floral embroidery and an embroidered belt.' },
  { slug: 'pink-silk-coat', name: 'Pink silk coat', line: 'Couture', collection: 'fw25-couture', images: ['p96', 'p128'], note: 'Pink silk with gold embroidery at the cuffs and front.' },
  { slug: 'black-coat-rose-stripes', name: 'Black coat with embroidered bands', line: 'Couture', collection: 'fw25-couture', images: ['p89', 'p90', 'p113'], note: 'Ivory embroidered bands and coloured roses on black.' },
  { slug: 'black-velvet-silver-embroidery', name: 'Black velvet coat, white embroidery', line: 'Couture', collection: 'fw25-couture', images: ['p118'], note: 'Black velvet covered in white embroidery.' },
  { slug: 'ruby-velvet-trousers', name: 'Ruby velvet trousers and bow top', line: 'Couture', collection: 'fw25-couture', images: ['p102'], note: 'Velvet trousers scattered with gold embroidery.' },
  { slug: 'saffron-embroidered-dress', name: 'Saffron embroidered dress', line: 'Couture', collection: 'fw25-couture', images: ['p127', 'p137'], note: 'Saffron silk with a gold-embroidered neckline.' },
  { slug: 'black-roses-gown', name: 'Black gown with embroidered roses', line: 'Couture', collection: 'fw25-couture', images: ['p98'], note: 'Wide sleeves, red roses embroidered on black.' },
  { slug: 'ruby-velvet-jacket-fw25', name: 'Ruby velvet jacket and skirt', line: 'Couture', collection: 'fw25-couture', images: ['p100', 'p109'], note: 'Velvet with gold and floral embroidery.' },
  { slug: 'floral-velvet-coat', name: 'Floral velvet coat', line: 'Couture', collection: 'fw25-couture', images: ['p129'], note: 'Red floral velvet with wide gold borders.' },
  { slug: 'miniature-sweater', name: 'Miniature-painting sweater', line: 'Ready-to-wear', collection: 'ss25-scheherazade', images: ['p183', 'p106'], note: 'Knitted with a scene from Layli and Majnun.' },
  { slug: 'ikat-balloon-dress', name: 'Ikat balloon dress', line: 'Ready-to-wear', collection: 'ss25-scheherazade', images: ['p184', 'p187'], note: 'Red and green ikat with a crochet collar.' },
  { slug: 'suzani-denim-skirt', name: 'Suzani denim skirt', line: 'Ready-to-wear', collection: 'ss25-scheherazade', images: ['p159', 'p161'], note: 'Denim with suzani panels and lace hem.' },
  { slug: 'suzani-velvet-coat', name: 'Suzani velvet coat', line: 'Couture', collection: 'ss25-scheherazade', images: ['p157', 'p160'], note: 'Velvet and suzani patchwork.' },
  { slug: 'ikat-mens-shirt', name: 'Ikat overshirt', line: 'Menswear', collection: 'ss25-scheherazade', images: ['p182'], note: 'Black and white ikat with embroidered cuffs.' },
  { slug: 'embroidered-collar-jacket', name: 'Jacket with embroidered collar', line: 'Menswear', collection: 'ss25-scheherazade', images: ['p191'], note: 'Black cotton, white embroidery at collar and cuffs.' },
  { slug: 'suzani-patch-denim-jacket', name: 'Denim jacket, suzani pockets', line: 'Menswear', collection: 'ss25-scheherazade', images: ['p192'], note: 'Dark denim with embroidered patch pockets.' },
  { slug: 'ikat-pyramid-bag', name: 'Ikat pyramid bag', line: 'Accessories', collection: 'spring-2026', images: ['p77', 'p72'], note: 'Ikat body, red leather strap and a carved wooden handle marked LALI.' },
  { slug: 'suzani-frame-bag', name: 'Suzani frame bag', line: 'Accessories', collection: 'ss25-scheherazade', images: ['p163'], note: 'Embroidered suzani with a metal kiss-lock frame.' },
  { slug: 'embroidered-clasp-bag', name: 'Embroidered clasp bag', line: 'Accessories', collection: 'ss26', images: ['p48'], note: 'Suzani roundel on black, carried in the SS26 story.' },
];

export const SHOWS: { year: string; title: string; text: string; img: string | null }[] = [
  { year: '2019', title: 'Couture 2020 in Moscow', text: '25 looks shown at Fashion Parade Moscow, VDNKh, joining ancient cuts with hand-made cloth and embroidery.', img: null },
  { year: '2024', title: 'Paris debut, as a guest of OFS International', text: 'In June 2024 LALI takes its couture line to Paris for the first time.', img: null }, // ELLE /en/lali-inparis/: a guest show by OFS International
  { year: '2024', title: 'Ballet & Poetry, Tashkent', text: 'Spring–Summer 2025 shown in the halls of the Bolshoi Theatre during Uzbekistan Fashion Week.', img: 'p181' },
  { year: '2025', title: 'The Gold of Bukhara, Paris', text: 'Couture Fall–Winter 2025/26, shown in July with SALTANAT Diamonds Gallery, under the patronage of OFS Officiel.', img: 'p143' },
  { year: '2025', title: 'Bukhara Biennale pop-up', text: 'LALISTORE opens in a caravanserai, built around the colour LAL with masters of beshik woodwork.', img: 'p117' },
  { year: '2025', title: 'Debut in China', text: 'The FW25/26 couture is shown on the main stage of EuroAsia Fashion Week, Urumqi, by invitation.', img: null },
];

export const CRAFT = [
  { title: 'Zardozi', sub: 'Bukhara gold embroidery', text: 'Metal thread laid and couched by hand. The house’s gulbur masters spend months on a single coat.', img: 'p140' },
  { title: 'Ikat', sub: 'Abr, hand-woven', text: 'Silk and cotton dyed before weaving, so each motif blurs at its edge.', img: 'p58' },
  { title: 'Suzani', sub: 'Needlework panels', text: 'Embroidered roundels and flowers, cut into coats, skirts and bags.', img: 'p159' },
  { title: 'Beshik woodwork', sub: 'Turned and painted wood', text: 'The craft behind the red LALISTORE at the Bukhara Biennale.', img: 'p117' },
];

export const COLLABS = [
  { title: 'SELFIE × LALI', text: 'A bold, bright everyday line: embroidered tees, skirts and bags, launched with a campaign of drawings and photographs.', imgs: ['p10', 'p13', 'p14'] },
  { title: 'Fly Khiva × LALI', text: 'Uniforms rethought as part of an airline’s visual code, drawn from the rhythms of Khorezm architecture.', imgs: ['p62', 'p57'] },
];

export const PRESS = [
  { name: 'ELLE Uzbekistan', title: 'An ode to Uzbekistan’s heritage: LALI weaves history with golden threads', url: 'https://elleuzbekistan.com/en/?p=53390' },
  { name: 'ELLE Uzbekistan', title: 'Lali debuts in China', url: 'https://elleuzbekistan.com/en/?p=60830' },
  { name: 'ELLE Uzbekistan', title: 'Lali at the Bukhara Biennale', url: 'https://elleuzbekistan.com/en/?p=58869' },
  { name: 'Afisha.uz', title: 'LALI × MADINA improvised show', url: 'https://www.afisha.uz/ru/fashion/2024/04/30/lali-madina' },
];

export const HOUSE = {
  address: 'Nukus street 32, Yakkasaray district, Tashkent',
  email: 'lali.moda@gmail.com',
  instagram: 'https://www.instagram.com/lalifashion/',
  home: 'https://www.instagram.com/lali_home/',
  dm: 'https://ig.me/m/lalifashion',
  telegram: 'https://t.me/lalifashion',
  map: 'https://www.google.com/maps/search/?api=1&query=Nukus+street+32+Tashkent',
};

export const ARCHIVE = Array.from(
  new Set([...COLLECTIONS.flatMap((c) => c.images), ...LOOKS.flatMap((l) => l.images), 'p63', 'p71', 'p78', 'p88', 'p148', 'p151', 'p10', 'p12', 'p62', 'p117', 'p140']),
);

export const byCollection = (slug: string) => COLLECTIONS.find((c) => c.slug === slug)!;
