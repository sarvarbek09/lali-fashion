// Homepage: the maison's front door. Facts only from lib/data.ts and the sourced show copy (sections/show.ts).
import type { SectionStrings } from '@/lib/i18n';

const en = {
  metaTitle: 'LALI — Uzbek couture house, Tashkent',
  description: 'LALI, the couture house of Lali Fazilova in Tashkent. The Gold of Bukhara, shown in Paris during Haute Couture Week, and the house’s other collections.',
  house: 'Couture house of Lali Fazilova, Tashkent',
  latest: 'The latest show',
  enterShow: 'Enter the show',
  shows: 'The shows',
  allShows: 'All collections',
  lali: 'Lali Fazilova on the gold embroidery of Central Asia',
  shop: 'The pieces',
  shopNote: 'Prices are given on request by the atelier in Tashkent.',
};

export default {
  en,
  ru: {
    metaTitle: 'LALI — узбекский дом высокой моды, Ташкент',
    description: 'LALI — дом высокой моды Лали Фазыловой в Ташкенте. «Золото Бухары», показанное в Париже в дни Недели высокой моды, и другие коллекции дома.',
    house: 'Дом высокой моды Лали Фазыловой, Ташкент',
    latest: 'Последний показ',
    enterShow: 'Смотреть показ',
    shows: 'Показы',
    allShows: 'Все коллекции',
    lali: 'Лали Фазылова о золотом шитье Центральной Азии',
    shop: 'Вещи',
    shopNote: 'Цены сообщает ателье в Ташкенте по запросу.',
  },
  uz: {
    metaTitle: 'LALI — o‘zbek oliy moda uyi, Toshkent',
    description: 'LALI — Lali Fazilovaning Toshkentdagi oliy moda uyi. Parijda Oliy moda haftaligi kunlarida namoyish etilgan «Buxoro oltini» va moda uyining boshqa kolleksiyalari.',
    house: 'Lali Fazilovaning oliy moda uyi, Toshkent',
    latest: 'So‘nggi namoyish',
    enterShow: 'Namoyishni ko‘rish',
    shows: 'Namoyishlar',
    allShows: 'Barcha kolleksiyalar',
    lali: 'Lali Fazilova Markaziy Osiyo zardo‘zligi haqida',
    shop: 'Liboslar',
    shopNote: 'Narxlarni Toshkentdagi atelye so‘rov bo‘yicha aytadi.',
  },
} satisfies SectionStrings<typeof en>;
