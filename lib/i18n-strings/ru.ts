// Mirrors the en dictionary in lib/i18n.ts at commit f3107cb
// Swap the Dict import for `typeof import('./en').default` once en moves here.
import type { Dict } from '../i18n';

/** Russian plural: plural(1|21, …) → one, plural(2–4|22–24, …) → few, else many. */
const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};
const pieces = (n: number) => `${n} ${plural(n, 'вещь', 'вещи', 'вещей')}`;
const photos = (n: number) => `${n} ${plural(n, 'фотография', 'фотографии', 'фотографий')}`;

const ru: Dict = {
  nav: {
    home: 'Главная', shop: 'Каталог', collections: 'Коллекции', archive: 'Архив', house: 'О доме', visit: 'Бутик',
    women: 'Женщинам', men: 'Мужчинам', accessories: 'Аксессуары', main: 'Основная навигация', homeLabel: 'LALI, главная',
    menu: 'Меню', close: 'Закрыть', search: 'Поиск',
    pieces,
    searchLabel: 'Ищите по вещам, коллекциям и ремёслам',
    results: (n: number, total: number) => (total ? (total > n ? `${n} из ${total}` : pieces(total)) : 'Ничего не найдено'),
  },
  skip: 'Перейти к содержанию',
  pending: 'Фотография скоро появится',
  shop: {
    all: 'Все вещи',
    note: 'Вещи LALI продаются в бутике в Ташкенте. Цену подскажет ателье: добавьте понравившееся в корзину и отправьте список одним сообщением.',
    filters: 'Фильтры',
    line: 'Линия',
    collection: 'Коллекция',
    craft: 'Ремесло',
    shown: pieces,
    clear: 'Сбросить фильтры',
    none: 'По этим фильтрам ничего нет.',
  },
  product: {
    size: 'Размер',
    sizeTbc: 'Размер подберёт ателье',
    chooseSize: 'Выберите размер',
    askNoJs: 'Написать в ателье об этой вещи',
    addNamed: (name: string) => `Добавить в корзину: ${name}`,
    // craft arrives as the English catalogue key
    madeWith: 'Техника',
    related: 'Из этой коллекции',
    gallery: (name: string) => `Фотографии: ${name}`,
  },
  home: {
    title: 'Дом моды LALI',
    readStory: 'Читать историю',
    piecesIn: (title: string, n: number) => `${title}: ${pieces(n)}`,
    shopStory: (n: number) => `Вещи из коллекции (${n})`,
    cover: (title: string) => `${title}: кадр из коллекции`,
    shown: 'Показы',
    visit: 'Посетить бутик',
    map: 'Открыть в Google Картах',
  },
  footer: {
    nav: 'Сайт',
    shipping: 'Доставку, возврат и часы работы уточняйте в ателье',
    credit: '© Дом моды LALI, Ташкент · Фотографии: LALI, из @lalifashion',
  },
  collections: {
    title: 'Коллекции',
    photo: (title: string, n: number) => `${title}, фотография ${n}`,
    photos: (title: string) => `${title}: фотографии`,
    pieces: (title: string) => `Вещи из коллекции «${title}»`,
    next: 'Следующая коллекция',
  },
  archive: {
    title: 'Архив',
    count: photos,
    drag: 'потяните, чтобы листать',
    stage: (n: number) => `Архив: ${photos(n)}. Листайте перетаскиванием, прокруткой или клавишами со стрелками. Чтобы увеличить фотографию, нажмите на неё; клавиша Enter откроет ту, что в центре.`,
    enlarge: (n: number) => `Увеличить фотографию ${n}`,
    photo: 'Фотография LALI из архива',
  },
  visit: {
    title: 'Посетить бутик',
    orders: 'Заказы и примерки',
    ordersText: 'Напишите нам в Instagram или на почту — ателье подскажет цену, размер и наличие.',
    email: 'Электронная почта',
    message: 'Написать LALI в Instagram',
  },
  notFound: { title: 'Страница не найдена', body: 'Такой страницы нет — возможно, её убрали.', back: 'На главную' },
  root: { continue: 'Перейти на сайт LALI' },
  bag: {
    title: 'Корзина',
    close: 'Закрыть',
    empty: 'В корзине пока пусто.',
    size: (s: string) => `Размер: ${s}`,
    sizeTbc: 'Размер уточняется',
    price: 'Цена по запросу',
    fewer: (name: string) => `Меньше: ${name}`,
    more: (name: string) => `Больше: ${name}`,
    qty: 'Количество',
    remove: 'Удалить',
    removeLabel: (name: string) => `Удалить: ${name}`,
    replies: 'Ателье напишет вам цену и наличие.',
    email: 'Отправить по почте',
    instagram: 'Отправить в Instagram',
    copied: 'Заказ скопирован — вставьте его в чат Instagram.',
    copyThis: 'Скопируйте это сообщение и вставьте его в чат',
    openChat: 'Открыть чат в Instagram',
    add: 'Добавить в корзину',
    addShort: 'Добавить',
    inBag: (n: number) => `В корзине (${n})`,
    noscript: 'Для корзины нужен JavaScript. Написать в ателье можно напрямую:',
  },
};

export { ru };
export default ru;
