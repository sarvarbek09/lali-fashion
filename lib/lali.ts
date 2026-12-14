// The designer, her words and the Paris chronology. Every line traces to one of SOURCES; nothing else is stated.
// EN is the house's own English except where marked "translated from Russian"; RU and UZ are translations.
import type { Locale } from './i18n';

export type L<T = string> = Record<Locale, T>;

export const SOURCES = {
  /** Instagram bio, instagram.com/lalifashion */
  bio: 'https://www.instagram.com/lalifashion/',
  /** IG reel caption, 7 Jul 2025: FW25/26 couture, the Lali quote, partners */
  reel: 'https://www.instagram.com/lalifashion/reel/DLz3OE_oAII/',
  /** ELLE Uzbekistan (4 July 2025): murals of Sitorai Mohi Xosa, bouquets of old Bukhara ayvans. It gives no show date. */
  elle: 'https://elleuzbekistan.com/en/lali-couture-fw25-26/',
  /** LALI Telegram, June 2024: FW24/25 debut (rehearsal, references, Margilan textiles, the founder's quote) */
  tg1568: 'https://t.me/lalifashion/1568',
  tg1572: 'https://t.me/lalifashion/1572',
  tg1698: 'https://t.me/lalifashion/1698',
} as const;

/** Instagram bio, verbatim in EN (capitalisation of "Uzbek" and "RTW" spelt out for reading). */
export const BIO: L = {
  en: 'Sustainable eco-fashion made in Central Asia. Couture and ready-to-wear collections by Uzbek couturier Lali.',
  ru: 'Устойчивая эко-мода, созданная в Центральной Азии. Коллекции couture и прет-а-порте узбекского кутюрье Лали.',
  uz: 'Markaziy Osiyoda yaratilgan barqaror eko-moda. O‘zbek kutyuryesi Lalining couture va pret-a-porte kolleksiyalari.',
};

export const NAME: L = { en: 'Lali Fazilova', ru: 'Лали Фазылова', uz: 'Lali Fazilova' };

export type Quote = { id: 'mission' | 'gold'; year: string; text: L<string[]>; by: L; source: string; translatedFromRussian?: true };

export const QUOTES: Quote[] = [
  {
    // Telegram, June 2024 (t.me/lalifashion/1568). Russian original:
    // «Наша приоритетная миссия - поддержка и возрождение ремесленного и текстильного наследия Узбекистана. Мы уделяем
    // особое внимание устойчивому производству на всех этапах работы наших ателье и мастерских», — Лали Фазылова, основатель бренда.
    // EN and UZ are translated from Russian.
    id: 'mission',
    year: '2024',
    translatedFromRussian: true,
    source: SOURCES.tg1568,
    text: {
      en: [
        'Our priority mission is to support and revive the craft and textile heritage of Uzbekistan.',
        'We pay particular attention to sustainable production at every stage of the work of our ateliers and workshops.',
      ],
      ru: [
        'Наша приоритетная миссия — поддержка и возрождение ремесленного и текстильного наследия Узбекистана.',
        'Мы уделяем особое внимание устойчивому производству на всех этапах работы наших ателье и мастерских.',
      ],
      uz: [
        'Bizning ustuvor missiyamiz — O‘zbekistonning hunarmandchilik va to‘qimachilik merosini qo‘llab-quvvatlash va qayta tiklash.',
        'Atelye va ustaxonalarimiz ishining barcha bosqichlarida barqaror ishlab chiqarishga alohida e’tibor qaratamiz.',
      ],
    },
    by: { en: 'Lali Fazilova, founder of the brand', ru: 'Лали Фазылова, основатель бренда', uz: 'Lali Fazilova, brend asoschisi' },
  },
  {
    // IG reel caption, 7 Jul 2025, verbatim EN (SOURCES.reel). RU/UZ: first two sentences as in lib/maison.ts.
    id: 'gold',
    year: '2025',
    source: SOURCES.reel,
    text: {
      en: [
        'The gold embroidery heritage of Central Asia is a true cultural treasure. It’s long held a place in museum collections around the world, yet it’s often framed solely within a folkloric or ethnographic context.',
        'With this collection, we wanted to reimagine it through the prism of modern fashion.',
        'I hope our research and the resulting garments resonate with the global fashion community and contribute to a new chapter in the cultural code of Eastern style.',
      ],
      ru: [
        'Золотое шитьё Центральной Азии — настоящее культурное сокровище. Оно давно хранится в музейных собраниях по всему миру, но его почти всегда показывают только в фольклорном или этнографическом контексте.',
        'В этой коллекции мы хотели переосмыслить его через призму современной моды.',
        'Надеюсь, что наше исследование и созданные по его итогам вещи найдут отклик в мировом модном сообществе и станут вкладом в новую главу культурного кода восточного стиля.',
      ],
      uz: [
        'Markaziy Osiyoning zardo‘zlik merosi haqiqiy madaniy xazinadir. U azaldan dunyo muzeylari kolleksiyalaridan o‘rin olgan, biroq ko‘pincha faqat folklor yoki etnografiya doirasida ko‘rsatiladi.',
        'Ushbu kolleksiyada biz uni zamonaviy moda nigohi orqali qayta talqin qilmoqchi bo‘ldik.',
        'Umid qilamanki, tadqiqotimiz va uning natijasida yaratilgan liboslar jahon moda hamjamiyatida aks-sado beradi hamda Sharq uslubi madaniy kodining yangi sahifasiga hissa qo‘shadi.',
      ],
    },
    by: { en: 'Lali Fazilova, designer', ru: 'Лали Фазылова, дизайнер', uz: 'Lali Fazilova, dizayner' },
  },
];

export type Partner = { role: L; name: string; place?: L };
export type ParisShow = {
  id: 'fw24' | 'fw25';
  year: string;
  date: L;
  title: L;
  season: L;
  /** each point is one sourced fact */
  points: L<string[]>;
  partners?: Partner[];
  slug?: string; // collection page, when the house has one
  sources: string[];
};

export const PARIS: ParisShow[] = [
  {
    // Telegram, June 2024: 1568 (quote, mission), 1572 (rehearsal at Shangri-La), 1698 (references, textiles)
    id: 'fw24',
    year: '2024',
    date: { en: 'June 2024', ru: 'Июнь 2024', uz: '2024-yil, iyun' },
    title: { en: 'The debut in Paris', ru: 'Дебют в Париже', uz: 'Parijdagi debyut' },
    season: { en: 'Couture Fall–Winter 2024/25', ru: 'Couture осень–зима 2024/25', uz: 'Couture kuz–qish 2024/25' },
    sources: [SOURCES.tg1568, SOURCES.tg1572, SOURCES.tg1698],
    points: {
      en: [
        'The rehearsal took place at the Shangri-La Paris hotel.',
        'The collection was inspired by Art Deco: ivory cocoon-shaped dresses and trousers, vintage lace with sequins, knitted headpieces.',
        'It referred to the “Oriental” images of Diaghilev’s ballets in Paris.',
        'Vintage suzanis were given a second life through upcycling and careful restoration.',
        'The Uzbek artisanal textiles adras and shoi carried new patterns from Lali’s sketches, made by the brand’s artisans in Margilan.',
      ],
      ru: [
        'Репетиция прошла в парижском отеле Shangri-La.',
        'Коллекция вдохновлена эстетикой ар-деко: платья и брюки цвета слоновой кости в форме кокона, винтажное кружево с пайетками, вязаные головные уборы.',
        'В ней есть отсылки к «восточным» образам балетов Дягилева в Париже.',
        'Винтажные сюзане получили вторую жизнь благодаря апсайклингу и бережной реставрации.',
        'Узбекские ремесленные ткани адрас и шои — с новыми узорами по эскизам Лали, их создали мастера бренда в Маргилане.',
      ],
      uz: [
        'Repetitsiya Parijdagi Shangri-La mehmonxonasida o‘tdi.',
        'Kolleksiya ar-deko estetikasidan ilhomlangan: fil suyagi rangidagi pilla shaklidagi ko‘ylak va shimlar, payetkali vintaj to‘r, to‘qilgan bosh kiyimlar.',
        'Unda Dyagilevning Parijdagi baletlaridagi «sharqona» obrazlarga ishoralar bor.',
        'Vintaj so‘zanalar apsayklingi va ehtiyotkor restavratsiya orqali ikkinchi hayotga ega bo‘ldi.',
        'O‘zbek hunarmandchilik matolari adras va shoyi Lalining eskizlari asosidagi yangi naqshlar bilan brend ustalari tomonidan Marg‘ilonda yaratildi.',
      ],
    },
  },
  {
    // IG reel caption 7 Jul 2025 (research, partners) + ELLE (references). Month only: FHCM lists the week as 7–10 July 2025.
    id: 'fw25',
    year: '2025',
    date: { en: 'July 2025', ru: 'Июль 2025', uz: '2025-yil, iyul' },
    title: { en: 'The Gold of Bukhara', ru: 'Золото Бухары', uz: 'Buxoro oltini' },
    season: { en: 'Couture Fall–Winter 2025/26', ru: 'Couture осень–зима 2025/26', uz: 'Couture kuz–qish 2025/26' },
    slug: 'fw25-couture',
    sources: [SOURCES.reel, SOURCES.elle],
    points: {
      en: [
        'A year of research into rare Bukharan gold-embroidery techniques still practised by Uzbekistan’s master embroiderers.',
        'The references: the palace murals of Sitorai Mohi Xosa and the bouquet motifs of old Bukhara ayvans.',
      ],
      ru: [
        'Год исследования редких бухарских техник золотого шитья, которые до сих пор хранят мастера-вышивальщики Узбекистана.',
        'Источники: росписи дворца Ситораи Мохи Хоса и букетные мотивы айванов старой Бухары.',
      ],
      uz: [
        'O‘zbekiston zardo‘z ustalari hanuz saqlab kelayotgan noyob Buxoro zardo‘zlik usullari bo‘yicha bir yillik tadqiqot.',
        'Manbalar: Sitorai Mohi Xosa saroyi devoriy suratlari va qadimiy Buxoro ayvonlaridagi guldasta naqshlari.',
      ],
    },
    partners: [
      { role: { en: 'Jewellery', ru: 'Украшения', uz: 'Zargarlik' }, name: 'SALTANAT Diamonds Gallery', place: { en: 'Kazakhstan', ru: 'Казахстан', uz: 'Qozog‘iston' } },
      { role: { en: 'Patronage', ru: 'Патронаж', uz: 'Homiylik' }, name: 'OFS Officiel' },
      { role: { en: 'Supported by', ru: 'При поддержке', uz: 'Ko‘mak' }, name: 'ACDF Uzbekistan' },
      { role: { en: 'Logistics', ru: 'Логистика', uz: 'Logistika' }, name: 'Uzbekistan Airways' },
    ],
  },
];

/** SHOWS (lib/data.ts) index → collection page, where the house has one. */
export const SHOW_SLUG: Record<number, string> = { 2: 'ss25-scheherazade', 3: 'fw25-couture', 5: 'fw25-couture' };

/** The atelier, from the June 2024 Telegram posts and the 2025 reel. */
export const ATELIER: L<{ title: string; text: string }[]> = {
  en: [
    { title: 'Adras and shoi', text: 'Uzbek artisanal textiles with new patterns from Lali’s sketches, made by the brand’s artisans in Margilan.' },
    { title: 'Suzani', text: 'Vintage suzanis given a second life through upcycling and careful restoration.' },
    { title: 'Gold embroidery', text: 'A year of research into the rare Bukharan techniques still practised by Uzbekistan’s master embroiderers.' },
  ],
  ru: [
    { title: 'Адрас и шои', text: 'Узбекские ремесленные ткани с новыми узорами по эскизам Лали; их создают мастера бренда в Маргилане.' },
    { title: 'Сюзане', text: 'Винтажные сюзане, которым апсайклинг и бережная реставрация дали вторую жизнь.' },
    { title: 'Золотое шитьё', text: 'Год исследования редких бухарских техник, которые до сих пор хранят мастера-вышивальщики Узбекистана.' },
  ],
  uz: [
    { title: 'Adras va shoyi', text: 'Lalining eskizlari asosidagi yangi naqshli o‘zbek hunarmandchilik matolari; ularni brend ustalari Marg‘ilonda yaratadi.' },
    { title: 'So‘zana', text: 'Apsayklingi va ehtiyotkor restavratsiya tufayli ikkinchi hayot topgan vintaj so‘zanalar.' },
    { title: 'Zardo‘zlik', text: 'O‘zbekiston zardo‘z ustalari hanuz saqlab kelayotgan noyob Buxoro usullari bo‘yicha bir yillik tadqiqot.' },
  ],
};
