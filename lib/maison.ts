// Copy for the spike show page. Every line traces to a source:
// IG = LALI Instagram reel caption, 7 Jul 2025 (instagram.com/lalifashion/reel/DLz3OE_oAII/)
// ELLE = elleuzbekistan.com/en/lali-couture-fw25-26/ and /lali-inparis/
// The Lali quote is the house's own English (IG); RU and UZ are translations of it.

export type MaisonLang = "en" | "ru" | "uz";

export const MAISON_LANGS: { code: MaisonLang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "uz", label: "UZ" },
];

type ShowCopy = {
  title: string;
  season: string;
  shown: string; // IG + ELLE (6 July 2025, Paris Haute Couture Week)
  research: string; // IG (a year of research) + ELLE (murals, ayvan bouquets)
  quote: string[]; // IG, verbatim in EN
  quoteBy: string;
  jewellery: string; // IG
  patronage: string; // IG
  piecesHeading: string;
  viewPiece: string;
  shop: string;
  bag: string;
  language: string; // neutral UI word
};

export const SHOW: Record<MaisonLang, ShowCopy> = {
  en: {
    title: "The Gold of Bukhara",
    season: "Couture Fall–Winter 2025/26",
    shown: "Shown in Paris during Haute Couture Week, 6 July 2025",
    research:
      "For a year, the LALI team studied the rare gold embroidery techniques still practised by Uzbekistan's master embroiderers: their ornament, their hidden meanings, their structure. The palace murals of Sitorai Mohi Xosa and the bouquets painted on the ayvans of old Bukhara were the main references.",
    quote: [
      "The gold embroidery heritage of Central Asia is a true cultural treasure. It's long held a place in museum collections around the world, yet it's often framed solely within a folkloric or ethnographic context.",
      "With this collection, we wanted to reimagine it through the prism of modern fashion.",
    ],
    quoteBy: "Lali Fazilova, designer",
    jewellery: "Jewellery by SALTANAT Diamonds Gallery, Kazakhstan, shown with LALI for the first time.",
    patronage: "Presented under the patronage of OFS Officiel.",
    piecesHeading: "Pieces from the show",
    viewPiece: "View the piece",
    shop: "Shop",
    bag: "Bag",
    language: "Language",
  },
  ru: {
    title: "Золото Бухары",
    season: "Couture осень–зима 2025/26",
    shown: "Показ в Париже в дни Недели высокой моды, 6 июля 2025 года",
    research:
      "Целый год команда LALI изучала редкие техники золотого шитья, которые до сих пор хранят мастера Узбекистана: орнамент, его скрытые смыслы, особенности конструкции. Главными источниками стали росписи дворца Ситораи Мохи Хоса и букеты на айванах старой Бухары.",
    quote: [
      "Золотое шитьё Центральной Азии — настоящее культурное сокровище. Оно давно хранится в музейных собраниях по всему миру, но его почти всегда показывают только в фольклорном или этнографическом контексте.",
      "В этой коллекции мы хотели переосмыслить его через призму современной моды.",
    ],
    quoteBy: "Лали Фазылова, дизайнер",
    jewellery: "Украшения SALTANAT Diamonds Gallery, Казахстан. Ювелирный дом впервые показан вместе с LALI.",
    patronage: "Показ прошёл под патронажем OFS Officiel.",
    piecesHeading: "Вещи из показа",
    viewPiece: "Смотреть изделие",
    shop: "Магазин",
    bag: "Корзина",
    language: "Язык",
  },
  uz: {
    title: "Buxoro oltini",
    season: "Couture kuz–qish 2025/26",
    shown: "Parijda, Oliy moda haftaligi kunlarida namoyish etildi, 2025-yil 6-iyul",
    research:
      "LALI jamoasi bir yil davomida O‘zbekiston zardo‘z ustalari hanuz saqlab kelayotgan noyob zardo‘zlik usullarini o‘rgandi: naqshlar tili, ulardagi yashirin ma’nolar va bichim xususiyatlari. Asosiy manba sifatida Sitorai Mohi Xosa saroyi devoriy suratlari va qadimiy Buxoro ayvonlaridagi guldastalar olindi.",
    quote: [
      "Markaziy Osiyoning zardo‘zlik merosi haqiqiy madaniy xazinadir. U azaldan dunyo muzeylari kolleksiyalaridan o‘rin olgan, biroq ko‘pincha faqat folklor yoki etnografiya doirasida ko‘rsatiladi.",
      "Ushbu kolleksiyada biz uni zamonaviy moda nigohi orqali qayta talqin qilmoqchi bo‘ldik.",
    ],
    quoteBy: "Lali Fazilova, dizayner",
    jewellery: "Zargarlik buyumlari: SALTANAT Diamonds Gallery, Qozog‘iston. Zargarlik uyi LALI bilan ilk bor birga namoyish etildi.",
    patronage: "Namoyish OFS Officiel homiyligida o‘tkazildi.",
    piecesHeading: "Namoyishdagi liboslar",
    viewPiece: "Libosni ko‘rish",
    shop: "Do‘kon",
    bag: "Savat",
    language: "Til",
  },
};

// Alt text describes only what is visible in each photograph; no garment facts, no places for the painted niche.
export const ALT: Record<string, Record<MaisonLang, string>> = {
  aperture: {
    en: "A model in a green velvet coat worked with gold and floral embroidery, her hand at her collar",
    ru: "Модель в пальто из зелёного бархата с золотой и цветочной вышивкой, рука у воротника",
    uz: "Oltin va gulli kashta tikilgan yashil baxmal paltodagi model, qo‘li yoqasida",
  },
  niche: {
    en: "A painted wall niche: a tall bouquet in a vase, framed by smaller painted vases of flowers",
    ru: "Расписная ниша в стене: высокий букет в вазе в окружении меньших расписных ваз с цветами",
    uz: "Devordagi naqshli tokcha: vazadagi baland guldasta, atrofida kichikroq gulli vazalar",
  },
  velvet: {
    en: "Two models in green velvet with gold embroidery, in front of a green bronze relief",
    ru: "Две модели в зелёном бархате с золотой вышивкой на фоне зелёного бронзового рельефа",
    uz: "Yashil bronza bo‘rtma tasvir oldida oltin kashtali yashil baxmal kiygan ikki model",
  },
  "look-1": {
    en: "A model walks towards the camera in a long black coat with ivory embroidered bands, between clipped hedges",
    ru: "Модель идёт навстречу камере в длинном чёрном пальто с вышитыми светлыми полосами, между подстриженными кустами",
    uz: "Model kesilgan butalar orasidan kameraga qarab yurib keladi: uzun qora palto, oqish kashtali hoshiyalar",
  },
  "look-2": {
    en: "A model in a ruby velvet jacket and balloon skirt against a turquoise wall painted with gold ornament",
    ru: "Модель в рубиновом бархатном жакете и юбке-баллон у бирюзовой стены с золотым орнаментом",
    uz: "Oltin naqshli feruza devor oldida yoqut rang baxmal kamzul va pufak yubkadagi model",
  },
  "look-3": {
    en: "A model in a pink silk coat with gold embroidery leans beside a bronze lamppost",
    ru: "Модель в розовом шёлковом пальто с золотой вышивкой у бронзового фонарного столба",
    uz: "Oltin kashtali pushti ipak paltodagi model bronza chiroq ustuniga suyanib turibdi",
  },
  "look-4": {
    en: "A model in ruby velvet stands inside a painted niche, a vase of flowers painted behind her",
    ru: "Модель в рубиновом бархате стоит в расписной нише, за ней нарисована ваза с цветами",
    uz: "Yoqut rang baxmaldagi model naqshli tokcha ichida turibdi, ortida gulli vaza chizilgan",
  },
  "look-5": {
    en: "A model in black velvet covered in white embroidery, the Eiffel Tower behind her",
    ru: "Модель в чёрном бархате, сплошь покрытом белой вышивкой, за ней Эйфелева башня",
    uz: "Oq kashta bilan qoplangan qora baxmaldagi model, ortida Eyfel minorasi",
  },
  "look-6": {
    en: "A model in a black coat with a red floral pattern and wide gold borders, under a blue sky",
    ru: "Модель в чёрном пальто с красным цветочным узором и широкой золотой каймой под синим небом",
    uz: "Moviy osmon ostida qizil gulli naqsh va keng oltin hoshiyali qora paltodagi model",
  },
  "look-7": {
    en: "A model on a lawn in a long black coat with gold and coloured embroidery",
    ru: "Модель на газоне в длинном чёрном пальто с золотой и цветной вышивкой",
    uz: "Maysazorda oltin va rangli kashtali uzun qora paltodagi model",
  },
  "look-8": {
    en: "A model in a ruby satin bow top and velvet trousers with gold embroidery, wearing long black gloves, beside water",
    ru: "Модель в рубиновом атласном топе с бантом и бархатных брюках с золотой вышивкой, в длинных чёрных перчатках, у воды",
    uz: "Suv bo‘yida yoqut rang atlas kamonli top va oltin kashtali baxmal shimdagi, uzun qora qo‘lqopli model",
  },
};
