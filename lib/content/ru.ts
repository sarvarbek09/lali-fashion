// Russian text for the content in lib/data.ts at commit f3107cb. Proper names, URLs and publication names stay as in data.ts.
import type { Line } from '../data';

export type CollectionSlug = 'melancholia' | 'ss26' | 'menswear' | 'spring-2026' | 'fw25-couture' | 'ss25-scheherazade';
export type LookSlug =
  | 'ruby-velvet-zardozi-jacket' | 'black-tulle-gown' | 'ruby-silk-coat' | 'ruby-taffeta-bow-dress' | 'black-jacket-embroidered-belt'
  | 'black-silk-robe-ruby-sash' | 'floral-embroidered-jacket' | 'burgundy-velvet-robe' | 'gold-border-black-coat' | 'ikat-silk-dress'
  | 'velvet-vest-puff-sleeves' | 'oversized-black-blazer' | 'blue-ikat-coat' | 'coral-ikat-coat' | 'monochrome-ikat-coat'
  | 'suzani-coat' | 'zigzag-ikat-coat' | 'gold-embroidered-coat-tulle' | 'navy-velvet-chapan' | 'black-jacket-tassel-tie'
  | 'black-bomber-gold-motifs' | 'embroidered-black-suit' | 'green-silk-coat' | 'pink-silk-coat' | 'black-coat-rose-stripes'
  | 'black-velvet-silver-embroidery' | 'ruby-velvet-trousers' | 'saffron-embroidered-dress' | 'black-roses-gown' | 'ruby-velvet-jacket-fw25'
  | 'floral-velvet-coat' | 'miniature-sweater' | 'ikat-balloon-dress' | 'suzani-denim-skirt' | 'suzani-velvet-coat'
  | 'ikat-mens-shirt' | 'embroidered-collar-jacket' | 'suzani-patch-denim-jacket' | 'ikat-pyramid-bag' | 'suzani-frame-bag'
  | 'embroidered-clasp-bag';

type T = { title: string; text: string };
/** Arrays follow data.ts order (SHOWS, CRAFT, COLLABS, PRESS). Field names follow data.ts. */
export type Content = {
  lines: Record<Line, string>;
  collections: Record<CollectionSlug, { title: string; season: string; place: string; lede: string; body: string[] }>;
  looks: Record<LookSlug, { name: string; note: string }>;
  shows: [T, T, T, T, T, T];
  craft: [{ title: string; sub: string; text: string }, { title: string; sub: string; text: string }, { title: string; sub: string; text: string }, { title: string; sub: string; text: string }];
  collabs: [T, T];
  /** Article headlines stay in their published language; only descriptive labels are translated. */
  press: [{ title: string }, { title: string }, { title: string }, { title: string }];
  house: { address: string };
};

export const content: Content = {
  lines: { Couture: 'Couture', 'Ready-to-wear': 'Прет-а-порте', Menswear: 'Мужская линия', Accessories: 'Аксессуары' },
  collections: {
    melancholia: {
      title: 'Melancholia',
      season: '2026',
      place: 'Ташкент',
      lede: 'Чёрный, золотой и гранатовый в приглушённом свете.',
      body: [
        'Эти три цвета дом называет своим настроением. Жакеты из рубинового бархата расшиты золотом и цветами; чёрный тюль ниспадает на пол в шахматную клетку; золотые диадемы придерживают волосы.',
        'Коллекция представлена в бутике LALI на улице Нукус.',
      ],
    },
    ss26: {
      title: 'Две героини',
      season: 'весна–лето 2026',
      place: 'Ташкент',
      lede: 'Одна коллекция в образах двух женщин.',
      body: [
        'На одной — рубиновая тафта, прозрачные перчатки и бант, завязанный на груди; на другой — чёрный жакет по фигуре, кружево и вышитый пояс.',
        'Съёмка прошла среди резного дерева, сюзане и килимов; золотое шитьё оставлено только на поясах, манжетах и каймах.',
      ],
    },
    menswear: {
      title: 'Мужская коллекция',
      season: '2026',
      place: 'Ташкент',
      lede: 'Бархат, золотое шитьё и аксессуары ручной работы.',
      body: [
        'Современный взгляд на мужской костюм через ручную работу дома: бархатные пальто и жакеты, каймы, вышитые золотой нитью, широкие брюки и белая рубашка.',
        'За каждой вещью — месяцы работы мастеров-гульбуров, вышивальщиков металлической нитью.',
      ],
    },
    'spring-2026': {
      title: 'Ташкент задаёт ритм',
      season: 'весна 2026',
      place: 'Улицы Ташкента',
      lede: 'Пальто из иката на прогулке по городу.',
      body: [
        'Весенняя история, снятая на гранитных ступенях и в колоннадах Ташкента: пальто из иката ручного ткачества — синие, коралловые, чёрно-белые — поверх чёрных костюмов и кружева.',
        'Каждый образ завершают вышитые сумки и головные уборы.',
      ],
    },
    'fw25-couture': {
      title: 'Золото Бухары',
      season: 'Couture, осень–зима 2025/26',
      place: 'Париж · Бухара · Урумчи',
      lede: 'Ода бухарскому золотому шитью, показанная в Париже в июле 2025 года.',
      body: [
        'LALI показала коллекцию в Париже во время Недели высокой моды, с украшениями казахстанской SALTANAT Diamonds Gallery. В ней старинное рукоделие бухарских золотошвеев переосмыслено для сегодняшнего дня.',
        'Через всю коллекцию проходит рубиновый оттенок LAL — само слово означает «рубин», а на спинах традиционных чапанов нашит круг Lali. В сентябре 2025 года коллекция стала дебютом LALI в Китае — на EuroAsia Fashion Week в Урумчи.',
      ],
    },
    'ss25-scheherazade': {
      title: 'Балет и поэзия',
      season: 'весна–лето 2025',
      place: 'Большой театр, Ташкент',
      lede: '«Шехеразада» Дягилева встречается с «Лейли и Меджнуном» Навои.',
      body: [
        'Лали Фазылова вдохновлялась парижским балетом Сергея Дягилева «Шехеразада» и поэзией Алишера Навои. Показ прошёл в залах Большого театра в Ташкенте в рамках Uzbekistan Fashion Week.',
        'Панно сюзане, шёлковый икат, вязаные свитеры со сценами в духе миниатюрной живописи и вышитые шапочки.',
      ],
    },
  },
  looks: {
    'ruby-velvet-zardozi-jacket': { name: 'Жакет из рубинового бархата с золотым шитьём', note: 'Бархат с ручной вышивкой золотом и цветами, манжеты-колокол.' },
    'black-tulle-gown': { name: 'Платье из чёрного тюля', note: 'Многослойный чёрный тюль, вышитая деталь на талии.' },
    'ruby-silk-coat': { name: 'Пальто из рубинового шёлка', note: 'Рубиновый шёлк, сплошь покрытый золотой и цветной вышивкой.' },
    'ruby-taffeta-bow-dress': { name: 'Платье из рубиновой тафты с бантом', note: 'Бант, завязанный на груди, юбка-баллон, вышитые вставки на бёдрах.' },
    'black-jacket-embroidered-belt': { name: 'Чёрный жакет с вышитым поясом', note: 'Чёрная шерсть по фигуре, стянутая поясом с ручной вышивкой.' },
    'black-silk-robe-ruby-sash': { name: 'Халат из чёрного шёлка, рубиновый пояс', note: 'Чёрный шёлк под плотным золотым шитьём, перехваченный рубиновым поясом.' },
    'floral-embroidered-jacket': { name: 'Чёрный жакет с вышитыми цветами', note: 'Разноцветные цветы на чёрном; в паре с длинной кружевной юбкой.' },
    'burgundy-velvet-robe': { name: 'Халат из бордового бархата', note: 'Бархат, перед расшит золотом.' },
    'gold-border-black-coat': { name: 'Чёрное пальто с золотыми каймами', note: 'Длинное чёрное пальто, отделанное по краю золотой нитью.' },
    'ikat-silk-dress': { name: 'Платье из шёлкового иката', note: 'Рубиново-розовый икат с вуалью из тюля.' },
    'velvet-vest-puff-sleeves': { name: 'Бархатный жилет и блуза с рукавами-фонариками', note: 'Жилет из рубинового бархата с золотым шитьём поверх белой блузы.' },
    'oversized-black-blazer': { name: 'Чёрный блейзер оверсайз', note: 'Носится поверх чёрной юбки с воланами.' },
    'blue-ikat-coat': { name: 'Синее пальто из иката', note: 'Икат ручного ткачества, воротник из органзы.' },
    'coral-ikat-coat': { name: 'Коралловое пальто из иката', note: 'Икат кораллового цвета и цвета индиго, полосатая кайма.' },
    'monochrome-ikat-coat': { name: 'Чёрно-белое пальто из иката', note: 'Длинное пальто из иката поверх чёрной юбки.' },
    'suzani-coat': { name: 'Пальто с сюзане', note: 'Длинное пальто со вставками из вышитого сюзане.' },
    'zigzag-ikat-coat': { name: 'Пальто из иката с зигзагом', note: 'Синий икат с зигзагом поверх чёрного блейзера.' },
    'gold-embroidered-coat-tulle': { name: 'Пальто с золотым шитьём, брюки из тюля', note: 'Чёрное пальто с золотым шитьём поверх серого тюля.' },
    'navy-velvet-chapan': { name: 'Чапан из тёмно-синего бархата', note: 'Бархатный чапан с широкими каймами золотого шитья.' },
    'black-jacket-tassel-tie': { name: 'Чёрный жакет, галстук с кистями', note: 'Золотое шитьё на плече, галстук с кистями ручной работы.' },
    'black-bomber-gold-motifs': { name: 'Чёрный бомбер с золотыми мотивами', note: 'Мелкие золотые мотивы на чёрном; в паре с широкими брюками.' },
    'embroidered-black-suit': { name: 'Чёрный костюм с вышитыми швами', note: 'Золотое шитьё вдоль швов брюк и на груди.' },
    'green-silk-coat': { name: 'Пальто из зелёного шёлка, бухарское золото', note: 'Зелёный шёлк с золотой и цветочной вышивкой, вышитый пояс.' },
    'pink-silk-coat': { name: 'Пальто из розового шёлка', note: 'Розовый шёлк с золотым шитьём на манжетах и по переду.' },
    'black-coat-rose-stripes': { name: 'Чёрное пальто с вышитыми полосами', note: 'Вышитые полосы цвета слоновой кости и разноцветные розы на чёрном.' },
    'black-velvet-silver-embroidery': { name: 'Пальто из чёрного бархата с белой вышивкой', note: 'Чёрный бархат, сплошь покрытый белой вышивкой.' },
    'ruby-velvet-trousers': { name: 'Брюки из рубинового бархата и топ с бантом', note: 'Бархатные брюки, усыпанные золотым шитьём.' },
    'saffron-embroidered-dress': { name: 'Шафрановое платье с вышивкой', note: 'Шёлк цвета шафрана, вырез расшит золотом.' },
    'black-roses-gown': { name: 'Чёрное платье с вышитыми розами', note: 'Широкие рукава, красные розы, вышитые на чёрном.' },
    'ruby-velvet-jacket-fw25': { name: 'Жакет и юбка из рубинового бархата', note: 'Бархат с золотой и цветочной вышивкой.' },
    'floral-velvet-coat': { name: 'Пальто из бархата с цветочным узором', note: 'Красный бархат в цветах, широкие золотые каймы.' },
    'miniature-sweater': { name: 'Свитер с миниатюрой', note: 'Связан со сценой из «Лейли и Меджнуна».' },
    'ikat-balloon-dress': { name: 'Платье-баллон из иката', note: 'Красно-зелёный икат, воротник, связанный крючком.' },
    'suzani-denim-skirt': { name: 'Джинсовая юбка с сюзане', note: 'Деним со вставками сюзане и кружевным подолом.' },
    'suzani-velvet-coat': { name: 'Пальто из бархата и сюзане', note: 'Пэчворк из бархата и сюзане.' },
    'ikat-mens-shirt': { name: 'Рубашка-куртка из иката', note: 'Чёрно-белый икат с вышитыми манжетами.' },
    'embroidered-collar-jacket': { name: 'Жакет с вышитым воротником', note: 'Чёрный хлопок, белая вышивка на воротнике и манжетах.' },
    'suzani-patch-denim-jacket': { name: 'Джинсовая куртка, карманы из сюзане', note: 'Тёмный деним с вышитыми накладными карманами.' },
    'ikat-pyramid-bag': { name: 'Сумка-пирамида из иката', note: 'Корпус из иката, ремень из красной кожи и резная деревянная ручка с меткой LALI.' },
    'suzani-frame-bag': { name: 'Сумка с фермуаром из сюзане', note: 'Вышитое сюзане и металлический фермуар.' },
    'embroidered-clasp-bag': { name: 'Сумка с вышивкой и застёжкой', note: 'Медальон сюзане на чёрном; из истории весна–лето 2026.' },
  },
  shows: [
    { title: 'Couture 2020 в Москве', text: '25 образов на Fashion Parade Moscow на ВДНХ: древний крой в сочетании с тканями и вышивкой ручной работы.' },
    { title: 'Дебют в Париже, гостевой показ OFS International', text: 'В июне 2024 года LALI впервые привозит свою линию couture в Париж.' },
    { title: '«Балет и поэзия», Ташкент', text: 'Коллекция весна–лето 2025 показана в залах Большого театра во время Uzbekistan Fashion Week.' },
    { title: '«Золото Бухары», Париж', text: 'Couture осень–зима 2025/26 показана в июле вместе с SALTANAT Diamonds Gallery, под патронажем OFS Officiel.' },
    { title: 'Pop-up на Бухарской биеннале', text: 'LALISTORE открывается в караван-сарае: пространство построено вокруг цвета LAL и создано с мастерами бешика.' },
    { title: 'Дебют в Китае', text: 'Couture осень–зима 2025/26 по приглашению показана на главной сцене EuroAsia Fashion Week в Урумчи.' },
  ],
  craft: [
    { title: 'Золотое шитьё', sub: 'Zardozi, бухарская вышивка золотом', text: 'Металлическую нить вручную выкладывают по ткани и прикрепляют. Мастера-гульбуры дома тратят на одно пальто несколько месяцев.' },
    { title: 'Икат', sub: 'Абр, ручное ткачество', text: 'Шёлк и хлопок окрашивают до ткачества, поэтому каждый узор размыт по краю.' },
    { title: 'Сюзане', sub: 'Вышитые панно', text: 'Вышитые медальоны и цветы, вкроенные в пальто, юбки и сумки.' },
    { title: 'Бешик', sub: 'Точёное и расписное дерево', text: 'Ремесло, на котором построен красный LALISTORE на Бухарской биеннале.' },
  ],
  collabs: [
    { title: 'SELFIE × LALI', text: 'Смелая, яркая повседневная линия: футболки с вышивкой, юбки и сумки. Её запуск сопровождала кампания из рисунков и фотографий.' },
    { title: 'Fly Khiva × LALI', text: 'Форма, переосмысленная как часть визуального кода авиакомпании, по мотивам ритмов хорезмской архитектуры.' },
  ],
  press: [
    { title: 'An ode to Uzbekistan’s heritage: LALI weaves history with golden threads' },
    { title: 'Lali debuts in China' },
    { title: 'Lali at the Bukhara Biennale' },
    { title: 'Импровизированный показ LALI × MADINA' },
  ],
  house: { address: 'ул. Нукус, 32, Яккасарайский район, Ташкент' },
};

export default content;
