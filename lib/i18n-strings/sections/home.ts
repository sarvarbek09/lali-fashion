// Homepage: the maison's front door. Facts only from lib/data.ts and the sourced show copy (sections/show.ts).
import type { SectionStrings } from '@/lib/i18n';

const en = {
  metaTitle: 'LALI — Uzbek couture house, Tashkent',
  description: 'LALI, the couture house of Lali Fazilova in Tashkent. The Gold of Bukhara, shown in Paris during Haute Couture Week, and the house’s other collections.',
  h1: 'LALI, couture house of Lali Fazilova, Tashkent',
  latest: 'The latest show',
  enterShow: 'Enter the show',
  shows: 'The shows',
  allShows: 'All collections',
  source: 'From mural to garment',
  sourceSteps: [
    'The bouquets painted on the ayvans of old Bukhara',
    'A year spent with the rare gold embroidery techniques of Uzbekistan’s masters',
    'The Gold of Bukhara, Couture Fall–Winter 2025/26',
  ],
  sourceMore: 'How the collection began',
  stage: 'Where the house has shown',
  shop: 'The pieces',
  shopNote: 'Prices are given on request by the atelier in Tashkent.',
};

export default {
  en,
  ru: {
    metaTitle: 'LALI — узбекский дом высокой моды, Ташкент',
    description: 'LALI — дом высокой моды Лали Фазыловой в Ташкенте. «Золото Бухары», показанное в Париже в дни Недели высокой моды, и другие коллекции дома.',
    h1: 'LALI, дом высокой моды Лали Фазыловой, Ташкент',
    latest: 'Последний показ',
    enterShow: 'Смотреть показ',
    shows: 'Показы',
    allShows: 'Все коллекции',
    source: 'От росписи к платью',
    sourceSteps: [
      'Букеты, расписанные на айванах старой Бухары',
      'Год изучения редких техник золотого шитья мастеров Узбекистана',
      '«Золото Бухары», couture осень–зима 2025/26',
    ],
    sourceMore: 'Как начиналась коллекция',
    stage: 'Где показывал дом',
    shop: 'Изделия',
    shopNote: 'Цены сообщает ателье в Ташкенте по запросу.',
  },
  uz: {
    metaTitle: 'LALI — o‘zbek oliy moda uyi, Toshkent',
    description: 'LALI — Lali Fazilovaning Toshkentdagi oliy moda uyi. Parijda Oliy moda haftaligi kunlarida namoyish etilgan “Buxoro oltini” va uyning boshqa kolleksiyalari.',
    h1: 'LALI, Lali Fazilovaning oliy moda uyi, Toshkent',
    latest: 'So‘nggi namoyish',
    enterShow: 'Namoyishni ko‘rish',
    shows: 'Namoyishlar',
    allShows: 'Barcha kolleksiyalar',
    source: 'Devoriy suratdan libosgacha',
    sourceSteps: [
      'Qadimiy Buxoro ayvonlariga chizilgan guldastalar',
      'O‘zbekiston ustalarining noyob zardo‘zlik usullarini o‘rganishga bag‘ishlangan bir yil',
      '“Buxoro oltini”, couture kuz–qish 2025/26',
    ],
    sourceMore: 'Kolleksiya qanday boshlangan',
    stage: 'Uy qayerlarda namoyish etgan',
    shop: 'Liboslar',
    shopNote: 'Narxlarni Toshkentdagi atelye so‘rov bo‘yicha aytadi.',
  },
} satisfies SectionStrings<typeof en>;
