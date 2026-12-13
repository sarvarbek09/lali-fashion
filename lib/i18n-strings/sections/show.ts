// Show pages (/collections/<slug>/) and the collections index.
// The Gold of Bukhara copy moved here from the prototype's lib/maison.ts. Every line traces to a source:
// IG = LALI Instagram reel caption, 7 Jul 2025 (instagram.com/lalifashion/reel/DLz3OE_oAII/)
// ELLE = elleuzbekistan.com/en/lali-couture-fw25-26/ and /lali-inparis/
// The Lali quote is the house's own English (IG); RU and UZ are translations of it.
import type { SectionStrings } from '@/lib/i18n';

const en = {
  indexLede: 'The house’s shows and stories, newest first.',
  indexDescription: 'LALI collections, from the Gold of Bukhara couture shown in Paris to Melancholia and Spring–Summer 2026.',
  looks: 'The looks',
  viewPiece: 'View the piece',
  photos: 'All photographs from the story',
  enter: 'Open the story',
  gold: {
    shown: 'Shown in Paris during Haute Couture Week, 6 July 2025', // IG + ELLE
    source: 'The source',
    research: // IG (a year of research) + ELLE (murals, ayvan bouquets)
      'For a year, the LALI team studied the rare gold embroidery techniques still practised by Uzbekistan’s master embroiderers: their ornament, their hidden meanings, their structure. The palace murals of Sitorai Mohi Xosa and the bouquets painted on the ayvans of old Bukhara were the main references.',
    quote: [ // IG, verbatim
      'The gold embroidery heritage of Central Asia is a true cultural treasure. It’s long held a place in museum collections around the world, yet it’s often framed solely within a folkloric or ethnographic context.',
      'With this collection, we wanted to reimagine it through the prism of modern fashion.',
    ],
    quoteBy: 'Lali Fazilova, designer',
    jewellery: 'Jewellery by SALTANAT Diamonds Gallery, Kazakhstan, shown with LALI for the first time.', // IG
    patronage: 'Presented under the patronage of OFS Officiel.', // IG
  },
};

export default {
  en,
  ru: {
    indexLede: 'Показы и истории дома, от новых к ранним.',
    indexDescription: 'Коллекции LALI: от couture «Золото Бухары», показанной в Париже, до Melancholia и сезона весна–лето 2026.',
    looks: 'Образы',
    viewPiece: 'Смотреть изделие',
    photos: 'Все фотографии истории',
    enter: 'Открыть историю',
    gold: {
      shown: 'Показ в Париже в дни Недели высокой моды, 6 июля 2025 года',
      source: 'Источник',
      research:
        'Целый год команда LALI изучала редкие техники золотого шитья, которые до сих пор хранят мастера Узбекистана: орнамент, его скрытые смыслы, особенности конструкции. Главными источниками стали росписи дворца Ситораи Мохи Хоса и букеты на айванах старой Бухары.',
      quote: [
        'Золотое шитьё Центральной Азии — настоящее культурное сокровище. Оно давно хранится в музейных собраниях по всему миру, но его почти всегда показывают только в фольклорном или этнографическом контексте.',
        'В этой коллекции мы хотели переосмыслить его через призму современной моды.',
      ],
      quoteBy: 'Лали Фазылова, дизайнер',
      jewellery: 'Украшения SALTANAT Diamonds Gallery, Казахстан. Ювелирный дом впервые показан вместе с LALI.',
      patronage: 'Показ прошёл под патронажем OFS Officiel.',
    },
  },
  uz: {
    indexLede: 'Uyning namoyishlari va hikoyalari, eng yangisidan boshlab.',
    indexDescription: 'LALI kolleksiyalari: Parijda namoyish etilgan “Buxoro oltini” couture’idan Melancholia va 2026-yil bahor–yoz mavsumigacha.',
    looks: 'Obrazlar',
    viewPiece: 'Libosni ko‘rish',
    photos: 'Hikoyadagi barcha suratlar',
    enter: 'Hikoyani ochish',
    gold: {
      shown: 'Parijda, Oliy moda haftaligi kunlarida namoyish etildi, 2025-yil 6-iyul',
      source: 'Manba',
      research:
        'LALI jamoasi bir yil davomida O‘zbekiston zardo‘z ustalari hanuz saqlab kelayotgan noyob zardo‘zlik usullarini o‘rgandi: naqshlar tili, ulardagi yashirin ma’nolar va bichim xususiyatlari. Asosiy manba sifatida Sitorai Mohi Xosa saroyi devoriy suratlari va qadimiy Buxoro ayvonlaridagi guldastalar olindi.',
      quote: [
        'Markaziy Osiyoning zardo‘zlik merosi haqiqiy madaniy xazinadir. U azaldan dunyo muzeylari kolleksiyalaridan o‘rin olgan, biroq ko‘pincha faqat folklor yoki etnografiya doirasida ko‘rsatiladi.',
        'Ushbu kolleksiyada biz uni zamonaviy moda nigohi orqali qayta talqin qilmoqchi bo‘ldik.',
      ],
      quoteBy: 'Lali Fazilova, dizayner',
      jewellery: 'Zargarlik buyumlari: SALTANAT Diamonds Gallery, Qozog‘iston. Zargarlik uyi LALI bilan ilk bor birga namoyish etildi.',
      patronage: 'Namoyish OFS Officiel homiyligida o‘tkazildi.',
    },
  },
} satisfies SectionStrings<typeof en>;
