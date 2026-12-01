'use strict';

const categories = [
  ['all', 'Барлығы'], ['doner', 'Дөнер'], ['combo', 'Комбо'], ['baguettes', 'Багет'],
  ['fries', 'Фри'], ['drinks', 'Сусындар'], ['sauces', 'Тұздықтар'],
];
const categoryThumbs = {
  all: 'cat-all.jpg',
  doner: 'cat-doner.jpg',
  combo: 'cat-combo.jpg',
  baguettes: 'cat-baguettes.jpg',
  fries: 'cat-snacks.jpg',
  drinks: 'cat-drinks.jpg',
  sauces: 'cat-sauces.jpg',
};
const categoryLabels = Object.fromEntries(categories);

const catalog = [
  ['doner','doner','Тауық дөнері','Грильдегі лаваш. Өлшемін таңдаңыз.','doner',[['Кіші',1190],['Орта',1590],['Ұлы',2090]]],
  ['combo','doner-combo','Дөнер комбо','Дөнер, фри, тұздық және кола.','combo',[['Өлшем 1',2500],['Өлшем 1,5',3000]]],
  ['combo','student','Студент комбо','2 дөнер, фри, тұздық, халапеньо және 1 л кола.','student',3600],
  ['fries','fries','Фри','','fries',800],
  ['combo','baguette-combo','Тауық багет комбо','Тауық еті салынған багет, фри, тұздық және кола.','baguette-combo',2500],
  ['combo','set5','Дөнер сеті','5 тауық дөнері және 5 айран.','set5',7000],
  ['doner','shawarma','Ұлы шаурма','','shaurma',1090],
  ['fries','nuggets','Наггетс','','nuggets',1200],
  ['baguettes','baguette','Багет','','baguette',1190],
  ['baguettes','baguette-grill','Багет кәуаппен','','baguette-grill',1599],
  ['combo','combo-3','Комбо 3','','combo-3',9000],
  ['combo','box','Doner & Box','3 дөнер және 3 айран.','box',4500],
  ['combo','combo-5','5 комбо','5 тауық дөнері, 5 кола (0,5 л), 5 фри, тұздықтар және бұрыш.','combo-5',11000],
  ['sauces','garlic','Сарымсақ тұздығы','','garlic',200],
  ['sauces','cheese','Ірімшік тұздығы','','cheese',200],
  ['sauces','ketchup','Кетчуп','','ketchup',150],
  ['sauces','pepper','Ащы бұрыш','','pepper',150],
];
const drinkSizes = [['0,5 л', 450], ['1 л', 650], ['1,5 л', 850]];
const drinks = [
  ['cola','Кола','coca cola coca-cola', drinkSizes, '', ['drink-cola-05.jpg','drink-cola-1.jpg','drink-cola-15.jpg']],
  ['fanta','Фанта','fanta', drinkSizes, '', ['drink-fanta-05.jpg','drink-fanta-1.jpg','drink-fanta-15.jpg']],
  ['pepsi','Пепси','pepsi', drinkSizes, '', ['drink-pepsi-05.jpg','drink-pepsi-1.jpg','drink-pepsi-15.jpg']],
  ['mojito','Мохито','mojito', drinkSizes, '', 'drink-mojito-05.jpg'],
  ['gorilla','Горилла','gorilla', [['0,450 л', 600]], 'Көлемі: 0,450 л', 'drink-gorilla-can.png'],
  ['dizzy','Дизи','dizzy', [['0,33 л', 550]], 'Көлемі: 0,33 л', 'drink-dizzy.jpg'],
  ['fuzetea','Фюс чай','fuze tea fuzetea шай', drinkSizes, '', ['drink-fuzetea.jpg','drink-fuzetea-1.jpg','drink-fuzetea-15.jpg']],
  ['maxitea','Макси чай','maxi tea maxitea шай', drinkSizes, '', ['drink-maxitea.jpg','drink-maxitea-1.jpg','drink-maxitea-15.jpg']],
];
for (const [id, name, aliases, sizes, desc, drinkImg] of drinks) {
  catalog.push(['drinks',id,name,desc,drinkImg,sizes,aliases]);
}

const photoFiles = {
  doner: 'item-doner-studio.jpg',
  shaurma: 'item-shaurma-studio.jpg',
  baguette: 'item-baguette.jpg',
  'baguette-grill': 'item-baguette-grill.jpg',
  combo: 'combo-doner.jpg',
  student: 'combo-student.jpg',
  'baguette-combo': 'combo-baguette.jpg',
  set5: 'combo-set5.jpg',
  'combo-3': 'combo-3-studio.jpg',
  box: 'combo-box.jpg',
  'combo-5': 'combo-5-studio.jpg',
  fries: 'item-fries-studio.jpg',
  nuggets: 'item-nuggets-studio.jpg',
  garlic: 'item-garlic.jpg',
  cheese: 'item-cheese.png',
  ketchup: 'item-ketchup.jpg',
  pepper: 'item-pepper.jpg',
};
const products = catalog.map(([category,id,name,desc,image,prices,aliases = '']) => {
  const variantImages = Array.isArray(image) ? image : null;
  const singleImage = variantImages ? variantImages[0] : (photoFiles[image] || (typeof image === 'string' && image.includes('.') ? image : null));
  return {
    category,id,name,desc,
    image: singleImage,
    variantImages,
    whiteBg: category === 'drinks' || category === 'sauces',
    isCombo: category === 'combo',
    aliases,
    variants: Array.isArray(prices) ? prices : [['',prices]],
  };
});
const productsById = new Map(products.map(product => [product.id, product]));
const langStorageKey = 'khan-foods-lang';
let currentLang = (() => {
  try { return localStorage.getItem(langStorageKey) === 'ru' ? 'ru' : 'kk'; }
  catch { return 'kk'; }
})();

const ruCategories = {
  all: 'Все',
  doner: 'Донер',
  combo: 'Комбо',
  baguettes: 'Багет',
  fries: 'Фри',
  drinks: 'Напитки',
  sauces: 'Соусы',
};

const ruProducts = {
  doner: { name: 'Куриный донер', desc: 'Лаваш на гриле. Выберите размер.', variants: ['Мини', 'Стандарт', 'Большой'] },
  'doner-combo': { name: 'Донер комбо', desc: 'Донер, фри, соус и кола.', variants: ['Размер 1', 'Размер 1,5'] },
  student: { name: 'Студент комбо', desc: '2 донера, фри, соус, халапеньо и 1 л кола.' },
  fries: { name: 'Фри', desc: '' },
  'baguette-combo': { name: 'Куриный багет комбо', desc: 'Багет с курицей, фри, соус и кола.' },
  set5: { name: 'Донер сет', desc: '5 куриных донеров и 5 айранов.' },
  shawarma: { name: 'Большая шаурма', desc: '' },
  nuggets: { name: 'Наггетсы', desc: '' },
  baguette: { name: 'Багет', desc: '' },
  'baguette-grill': { name: 'Багет с кебабом', desc: '' },
  'combo-3': { name: 'Комбо 3', desc: '' },
  box: { name: 'Doner & Box', desc: '3 донера и 3 айрана.' },
  'combo-5': { name: '5 комбо', desc: '5 куриных донеров, 5 кола (0,5 л), 5 фри, соусы и перчики.' },
  garlic: { name: 'Чесночный соус', desc: '' },
  cheese: { name: 'Сырный соус', desc: '' },
  ketchup: { name: 'Кетчуп', desc: '' },
  pepper: { name: 'Острый перец', desc: '' },
  cola: { name: 'Кола', desc: '' },
  fanta: { name: 'Фанта', desc: '' },
  pepsi: { name: 'Пепси', desc: '' },
  mojito: { name: 'Мохито', desc: '' },
  gorilla: { name: 'Горилла', desc: 'Объём: 0,450 л' },
  dizzy: { name: 'Дизи', desc: 'Объём: 0,33 л' },
  fuzetea: { name: 'Фьюз чай', desc: '' },
  maxitea: { name: 'Макси чай', desc: '' },
};

const i18n = {
  kk: {
    pageTitle: 'Khan Foods Түркістан — Мәзір және тапсырыс',
    metaDesc: 'Түркістандағы Khan Foods мәзірі. Дөнер, комбо, багет, фри және сусындар. Тапсырысыңызды WhatsApp арқылы жіберіңіз.',
    skip: 'Мәзірге өту',
    brandAria: 'Khan Foods басты бет',
    navAria: 'Басты мәзір',
    serviceAria: 'Khan Foods туралы',
    filtersAria: 'Мәзір санаттары',
    closeCartAria: 'Себетті жабу',
    closePhotoAria: 'Жабу',
    heroImgAlt: 'Грильден шыққан дөнер, алтын түсті фри, сырлы тұздық және салқын кола',
    offerImgAlt: 'Дөнер, фри және кола',
    storeImgAlt: 'Түркістандағы Khan Foods автокафесінің сыртқы көрінісі',
    nav: ['Мәзір', 'Сусындар', 'Неге біз?', 'Байланыс'],
    cartLabel: 'Себет',
    cartOpenAria: 'Себетті ашу',
    city: 'ТҮРКІСТАН',
    heroTitle: 'Ыстық дөнер.<br><em>Қытырлақ фри.</em>',
    heroDesc: 'Ыстық дөнер, қытырлақ фри және фирменный тұздық. Таңдаңыз да, WhatsApp арқылы тапсырыс беріңіз.',
    heroMenuBtn: 'Мәзірді ашу',
    heroComboBtn: 'Комбо таңдау',
    heroBadge: 'Дөнер комбо',
    serviceReviews: '2GIS-тегі пікірлер',
    serviceDaily: 'Күн сайын',
    serviceDelivery: 'Жеткізу және автокафе',
    serviceModeHint: 'Тапсырыс тәсілін таңдаңыз',
    menuTitle: 'Мәзір',
    searchPlaceholder: 'Мәзірден іздеу',
    searchAria: 'Тағам немесе сусын іздеу',
    favOnly: '♡ Таңдаулылар',
    groupOnly: 'Бөлісуге арналған сеттер',
    sortLabel: 'Сұрыптау',
    sortOptions: ['Мәзір ретімен', 'Арзанынан бастап', 'Қымбатынан бастап'],
    modeLabel: 'Алу тәсілі',
    modes: { pickup: 'Өзім алып кетемін', delivery: 'Жеткізу', drive: 'Автокафе' },
    expandBtn: count => `Толық мәзірді көру (${count})`,
    collapseBtn: 'Мәзірді жию ▲',
    emptySearch: 'Бұл іздеу бойынша ештеңе табылмады.',
    pendingPrice: 'Бағасын сұрау',
    pendingInline: 'Бағасы нақтыланады',
    pendingTotal: 'Нақтылау қажет',
    offerTitle: 'Дөнер комбо',
    offerDesc: 'Дөнер, фри, тұздық және кола.',
    offerPrice: '2 500 ₸ бастап',
    offerBtn: 'Комболарды көру',
    highlightsEyebrow: 'KHAN FOODS ЕРЕКШЕЛІГІ',
    highlightsTitle: 'Неге дәл бізден тапсырыс береді?',
    highlightsSub: 'Түркістандағы дәмді, ыстық әрі сенімді стрит-фуд.',
    highlightsBtn: 'Тиімді комболарды көру',
    highlightsCards: [
      ['100% Халал және балғын ет', 'Күн сайын жаңа маринадталған тауық еті мен балғын көкөністер ғана қолданылады.', 'Күнделікті балғын'],
      ['Ыстық грильден — бірден қолға', 'Тапсырыс түскен сәтте пісіріледі: қытырлақ лаваш пен алтын түсті фри суып үлгермейді.', '~10–15 мин дайын'],
      ['Автокафе және жылдам жеткізу', 'Көліктен түспей алып кетуге немесе қала бойынша ыңғайлы жеткізуге тапсырыс беріңіз.', 'Түркістан бойынша'],
      ['Түнгі 02:00-ге дейін ашық', 'Күнделікті 12:00–02:00 аралығында түскі асқа да, түнгі тіскебасарға да дайынбыз.', 'Демалыссыз 12–02'],
    ],
    visitTitle: 'Khan Foods-қа келіңіз',
    visitBody: 'Күн сайын <strong>12:00–02:00</strong>.<br>Жеткізу аймағы мен құнын WhatsApp-та нақтылай аласыз.',
    visitMap: '2GIS картасын ашу',
    faqTitle: 'Жиі қойылатын сұрақтар',
    faqItems: [
      ['Тапсырысты қалай жіберемін?', 'Тағамдарды себетке қосыңыз, алу тәсілін таңдаңыз және «WhatsApp-та ашу» түймесін басыңыз. Дайын хабарламаны WhatsApp-та жіберіңіз.'],
      ['Тапсырысты өзім алып кете аламын ба?', 'Иә. Себеттен «Өзім алып кетемін» немесе «Автокафе» тәсілін таңдаңыз. Дайын болатын уақытын Khan Foods WhatsApp-та нақтылайды.'],
      ['Сусынның бағасы мен көлемін қалай таңдаймын?', 'Сусын карточкасынан қажетті көлемді (0,5 л, 1 л, 1,5 л) бассаңыз, сурет пен бағасы бірден жаңарады.'],
    ],
    footerReviews: '2GIS пікірлері',
    mobileCartPrefix: 'Себетті ашу · ',
    basketTitle: 'Себет',
    clearCart: 'Тазарту',
    emptyCart: 'Себет бос. Мәзірден тағам немесе сусын қосыңыз.',
    repeatCart: 'Соңғы себетті қалпына келтіру',
    totalKnownLabel: 'Жалпы сомасы',
    totalPartialLabel: 'Бағасы көрсетілгендер',
    unknownNote: 'Кейбір позицияның бағасы және жеткізу құны WhatsApp-та нақтыланады.',
    extrasSummary: 'Тапсырысқа тұздық қосу',
    modeLegend: 'Тапсырысты алу тәсілі',
    nameLabel: 'Есіміңіз',
    optional: '(міндетті емес)',
    namePlaceholder: 'Мысалы, Әли',
    timeLabel: 'Қалаған уақыт',
    timeHint: 'Міндетті емес. Уақытты кафе растайды (12:00–02:00).',
    addressLabel: 'Жеткізу мекенжайы',
    addressPlaceholder: 'Көше, үй нөмірі',
    addressInvalid: 'Жеткізу мекенжайын жазыңыз.',
    commentLabel: 'Түсініктеме',
    commentPlaceholder: 'Мысалы, ащы тұздық қоспаңыз',
    sendBtn: 'WhatsApp-та ашу',
    sendNote: 'Хабарламаны WhatsApp-та өзіңіз жібересіз. Тапсырыс пен дайын болатын уақытты кафе растайды.',
    toastAdded: title => `Себетке қосылды: ${title}`,
    toastExtra: title => `Қосылды: ${title}`,
    toastCleared: 'Себет тазартылды',
    waIntro: 'Сәлеметсіз бе! Khan Foods-қа тапсырыс берейін деп едім:',
    waName: name => `Есімім: ${name}`,
    waMode: modeText => `Алу тәсілі: ${modeText}`,
    waAddress: addr => `Мекенжай: ${addr}`,
    waTime: time => `Уақыты: ${time}`,
    waItemsHead: '*Тапсырыс:*',
    waUnknownPrice: 'бағасы нақтыланады',
    waTotalPartial: sum => `*Алдын ала сома:* ${sum} (+ бағасы нақтыланатын тауар бар)`,
    waTotal: sum => `*Жалпы сомасы:* ${sum}`,
    waComment: text => `Ескертпе: ${text}`,
    waAskUnknown: 'Тапсырысты қабылдап, нақты бағасы мен дайын болатын уақытын айтасыз ба? Рақмет!',
    waAskConfirm: 'Тапсырысты қабылдап, дайын болатын уақытын растайсыз ба? Рақмет!',
  },
  ru: {
    pageTitle: 'Khan Foods Туркестан — Меню и онлайн-заказ',
    metaDesc: 'Меню Khan Foods в Туркестане. Донер, комбо, багеты, фри и напитки. Оформляйте заказ через WhatsApp.',
    skip: 'Перейти к меню',
    brandAria: 'Khan Foods главная страница',
    navAria: 'Главное меню',
    serviceAria: 'О Khan Foods',
    filtersAria: 'Категории меню',
    closeCartAria: 'Закрыть корзину',
    closePhotoAria: 'Закрыть',
    heroImgAlt: 'Донер с гриля, золотистый картофель фри, сырный соус и холодная кола',
    offerImgAlt: 'Донер, фри и кола',
    storeImgAlt: 'Внешний вид автокафе Khan Foods в Туркестане',
    nav: ['Меню', 'Напитки', 'Почему мы?', 'Контакты'],
    cartLabel: 'Корзина',
    cartOpenAria: 'Открыть корзину',
    city: 'ТУРКЕСТАН',
    heroTitle: 'Горячий донер.<br><em>Хрустящий фри.</em>',
    heroDesc: 'Горячий донер, хрустящий картофель фри и фирменный соус. Выберите и закажите через WhatsApp.',
    heroMenuBtn: 'Открыть меню',
    heroComboBtn: 'Выбрать комбо',
    heroBadge: 'Донер комбо',
    serviceReviews: 'Отзывы в 2GIS',
    serviceDaily: 'Ежедневно',
    serviceDelivery: 'Доставка и автокафе',
    serviceModeHint: 'Выберите способ получения',
    menuTitle: 'Меню',
    searchPlaceholder: 'Поиск по меню',
    searchAria: 'Поиск блюда или напитка',
    favOnly: '♡ Избранное',
    groupOnly: 'Сеты для компании',
    sortLabel: 'Сортировка',
    sortOptions: ['По умолчанию', 'Сначала дешевле', 'Сначала дороже'],
    modeLabel: 'Получение',
    modes: { pickup: 'Самовывоз', delivery: 'Доставка', drive: 'Автокафе' },
    expandBtn: count => `Показать всё меню (${count})`,
    collapseBtn: 'Свернуть ▲',
    emptySearch: 'По вашему запросу ничего не найдено.',
    pendingPrice: 'Уточнить цену',
    pendingInline: 'Цена уточняется',
    pendingTotal: 'Нужно уточнить',
    offerTitle: 'Донер комбо',
    offerDesc: 'Донер, фри, соус и кола.',
    offerPrice: 'от 2 500 ₸',
    offerBtn: 'Смотреть комбо',
    highlightsEyebrow: 'ОСОБЕННОСТЬ KHAN FOODS',
    highlightsTitle: 'Почему заказывают именно у нас?',
    highlightsSub: 'Вкусный, горячий и проверенный стрит-фуд в Туркестане.',
    highlightsBtn: 'Смотреть выгодные комбо',
    highlightsCards: [
      ['100% Халал и свежее мясо', 'Каждый день используем только свежее маринованное куриное филе и свежие овощи.', 'Свежее каждый день'],
      ['С горячего гриля — сразу вам', 'Готовим сразу после заказа: хрустящий лаваш и золотистый фри подаются с пылу с жару.', 'Готово за ~10–15 мин'],
      ['Автокафе и быстрая доставка', 'Забирайте заказ не выходя из машины или оформляйте удобную доставку по городу.', 'По всему Туркестану'],
      ['Открыты до 02:00 ночи', 'Ежедневно с 12:00 до 02:00 — ждём вас на обед, ужин или поздний перекус.', 'Без выходных 12–02'],
    ],
    visitTitle: 'Приходите в Khan Foods',
    visitBody: 'Ежедневно <strong>12:00–02:00</strong>.<br>Зону и стоимость доставки можно уточнить в WhatsApp.',
    visitMap: 'Открыть карту 2GIS',
    faqTitle: 'Частые вопросы',
    faqItems: [
      ['Как оформить заказ?', 'Добавьте блюда в корзину, выберите способ получения и нажмите «Открыть в WhatsApp». Готовое сообщение отправьте в чате WhatsApp.'],
      ['Можно забрать заказ самому?', 'Да. В корзине выберите «Самовывоз» или «Автокафе». Время готовности подтвердит оператор Khan Foods в WhatsApp.'],
      ['Как выбрать объём и узнать цену напитка?', 'Нажмите на нужный объём (0,5 л, 1 л, 1,5 л) в карточке напитка — фото и цена обновятся сразу.'],
    ],
    footerReviews: 'Отзывы 2GIS',
    mobileCartPrefix: 'Открыть корзину · ',
    basketTitle: 'Корзина',
    clearCart: 'Очистить',
    emptyCart: 'Корзина пуста. Добавьте блюда или напитки из меню.',
    repeatCart: 'Повторить прошлый заказ',
    totalKnownLabel: 'Итого',
    totalPartialLabel: 'Позиции с ценой',
    unknownNote: 'Цена отдельных позиций и стоимость доставки уточняются в WhatsApp.',
    extrasSummary: 'Добавить соус к заказу',
    modeLegend: 'Способ получения',
    nameLabel: 'Ваше имя',
    optional: '(необязательно)',
    namePlaceholder: 'Например, Рустем',
    timeLabel: 'Желаемое время',
    timeHint: 'Необязательно. Время подтвердит кафе (12:00–02:00).',
    addressLabel: 'Адрес доставки',
    addressPlaceholder: 'Улица, номер дома',
    addressInvalid: 'Укажите адрес доставки.',
    commentLabel: 'Комментарий',
    commentPlaceholder: 'Например, без острого соуса',
    sendBtn: 'Открыть в WhatsApp',
    sendNote: 'Сообщение отправляется вами в WhatsApp. Состав и время готовности подтвердит кафе.',
    toastAdded: title => `Добавлено в корзину: ${title}`,
    toastExtra: title => `Добавлено: ${title}`,
    toastCleared: 'Корзина очищена',
    waIntro: 'Здравствуйте! Хочу сделать заказ в Khan Foods:',
    waName: name => `Имя: ${name}`,
    waMode: modeText => `Способ получения: ${modeText}`,
    waAddress: addr => `Адрес: ${addr}`,
    waTime: time => `Желаемое время: ${time}`,
    waItemsHead: '*Заказ:*',
    waUnknownPrice: 'цена уточняется',
    waTotalPartial: sum => `*Предварительная сумма:* ${sum} (+ есть позиции с уточнением цены)`,
    waTotal: sum => `*Итого:* ${sum}`,
    waComment: text => `Комментарий: ${text}`,
    waAskUnknown: 'Подтвердите, пожалуйста, заказ, точную сумму и время готовности. Спасибо!',
    waAskConfirm: 'Подтвердите, пожалуйста, заказ и время готовности. Спасибо!',
  },
};

const t = () => i18n[currentLang];
function getCategoryLabel(id) {
  return currentLang === 'ru' ? (ruCategories[id] || categoryLabels[id] || '') : (categoryLabels[id] || '');
}
function getProductCopy(product) {
  if (currentLang !== 'ru') return { name: product.name, desc: product.desc, variants: product.variants.map(([label]) => label) };
  const ru = ruProducts[product.id];
  return {
    name: ru?.name || product.name,
    desc: ru?.desc ?? product.desc,
    variants: product.variants.map(([label], idx) => (ru?.variants && ru.variants[idx]) || label),
  };
}
const storageKey = 'khan-foods-cart-v1';
const money = value => new Intl.NumberFormat('kk-KZ').format(value) + ' ₸';
const escapeHtml = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');
const chosen = new Map();
const $ = id => document.getElementById(id);
const grid = $('products');
const filterBar = $('filters');
const basket = $('basket');
const orderForm = $('order-form');
const search = $('search');
let activeCategory = location.hash === '#menu-drinks' ? 'drinks' : 'all';
let expanded = false;
let toastTimer = null;

function showToast(message) {
  const toast = $('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2000);
}

function itemDetails(key) {
  const [id, index] = key.split(':');
  const product = productsById.get(id);
  const variant = product?.variants[Number(index)];
  if (!variant) return null;
  const copy = getProductCopy(product);
  const variantLabel = copy.variants[Number(index)] || variant[0];
  return {product, title: [copy.name, variantLabel].filter(Boolean).join(' · '), price: variant[1]};
}

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return new Map(Object.entries(data).filter(([key, value]) =>
      itemDetails(key) && Number.isInteger(value) && value >= 1 && value <= 99));
  } catch {
    return new Map();
  }
}
const cart = loadCart();
let lastDraft = [];
try {
  lastDraft = Object.entries(JSON.parse(localStorage.getItem('khan-last-draft') || '{}'))
    .filter(([key,qty]) => itemDetails(key) && Number.isInteger(qty) && qty >= 1 && qty <= 99);
} catch {}

let favorites;
try { favorites = new Set(JSON.parse(localStorage.getItem('khan-favorites') || '[]')); }
catch { favorites = new Set(); }
let favoritesOnly = false;
let groupsOnly = false;
const sharedSets = new Set(['student','set5','combo-3','box','combo-5']);

function renderMenu() {
  const tr = t();
  for (const button of filterBar.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory));
  }
  const normalize = text => text.toLocaleLowerCase('kk').replaceAll('ё','е').replaceAll('ө','о');
  const tokens = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const matching = products.filter(product => {
    if (favoritesOnly && !favorites.has(product.id)) return false;
    if (groupsOnly && !sharedSets.has(product.id)) return false;
    if (activeCategory !== 'all' && product.category !== activeCategory) return false;
    const ru = ruProducts[product.id];
    const haystack = normalize([
      product.name, product.desc, product.aliases,
      ru?.name || '', ru?.desc || '', ...(ru?.variants || []),
      ...product.variants.map(([name]) => name),
    ].join(' '));
    return tokens.every(token => haystack.includes(token));
  });
  const sort = $('sort').value;
  if (sort === 'low' || sort === 'high') {
    const currentPrice = p => p.variants[chosen.get(p.id) ?? 0][1];
    matching.sort((a,b) => {
      const first = currentPrice(a);
      const second = currentPrice(b);
      if (first === null || second === null) return Number(first === null) - Number(second === null);
      return sort === 'low' ? first - second : second - first;
    });
  }
  const expandable = sort !== 'low' && sort !== 'high' && activeCategory === 'all' && tokens.length === 0 && !favoritesOnly && !groupsOnly && matching.length > 8;
  const featured = expandable && !expanded;
  const moreBtn = $('more');
  moreBtn.hidden = !expandable;
  moreBtn.setAttribute('aria-expanded', String(expanded));
  if (expandable) {
    moreBtn.textContent = expanded ? tr.collapseBtn : tr.expandBtn(matching.length);
  }
  const visible = featured ? matching.slice(0, 8) : matching;
  grid.innerHTML = visible.length ? visible.map(product => {
    const selected = chosen.get(product.id) ?? 0;
    const [, price] = product.variants[selected];
    const copy = getProductCopy(product);
    const safeName = escapeHtml(copy.name);
    const safeDesc = copy.desc ? escapeHtml(copy.desc) : '';
    const size = copy.variants[selected];
    const safeSize = size ? escapeHtml(size) : '';
    const activeImage = (product.variantImages && product.variantImages[selected]) || product.image;
    const key = `${product.id}:${selected}`;
    const inCart = cart.get(key) || 0;
    const image = activeImage
      ? `<button type="button" class="zoom-photo${product.whiteBg ? ' is-white' : ''}${product.isCombo ? ' is-combo' : ''}" data-zoom="${product.id}" aria-label="${safeName}"><img class="card-media" width="400" height="300" decoding="async" loading="lazy" alt="${safeName}" src="assets/${activeImage}"></button>`
      : `<div class="card-badge"><img src="assets/${categoryThumbs[product.category] || 'cat-all.jpg'}" alt="" width="28" height="28">${escapeHtml(getCategoryLabel(product.category))}</div>`;
    const choices = product.variants.length > 1 ? `<div class="variants" role="group" aria-label="${safeName}">${copy.variants.map((label, index) =>
      `<button type="button" class="variant" data-product="${product.id}" data-variant="${index}" aria-pressed="${index === selected}">${escapeHtml(label)}</button>`).join('')}</div>` : '';
    const actionControl = inCart > 0
      ? `<div class="inline-qty" role="group" aria-label="${safeName}"><button type="button" data-card-delta="-1" data-product="${product.id}" aria-label="−">−</button><span>${inCart}</span><button type="button" data-card-delta="1" data-product="${product.id}" aria-label="+">+</button></div>`
      : `<button type="button" class="add" data-add="${product.id}" aria-label="${safeName}${safeSize ? ' · ' + safeSize : ''}">+</button>`;
    return `<article class="card${product.image ? '' : ' text-card'}"><button type="button" class="heart" data-favorite="${product.id}" aria-label="${safeName}" aria-pressed="${favorites.has(product.id)}">${favorites.has(product.id) ? '♥' : '♡'}</button>${image}<div class="card-content">
      <h3>${safeName}</h3>${safeDesc ? `<p>${safeDesc}</p>` : ''}${choices}
      <div class="card-end"><span class="price${price === null ? ' pending' : ''}">${price === null ? escapeHtml(tr.pendingPrice) : money(price)}</span>
      ${actionControl}</div></div></article>`;
  }).join('') : `<p class="empty" role="status">${escapeHtml(tr.emptySearch)}</p>`;
}

function renderCart(focus = null) {
  const tr = t();
  const rows = [...cart].map(([key, qty]) => ({ key, qty, ...itemDetails(key) }));
  const count = rows.reduce((sum, row) => sum + row.qty, 0);
  const known = rows.reduce((sum, row) => sum + (row.price ?? 0) * row.qty, 0);
  const unknown = rows.some(row => row.price === null);
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = count; });
  document.querySelectorAll('[data-mobile-total]').forEach(el => {
    el.textContent = unknown && !known ? tr.pendingInline : money(known);
  });
  document.body.classList.toggle('has-cart', count > 0);
  $('clear-cart').hidden = count === 0;
  $('basket-items').innerHTML = count ? rows.map(row => {
    const safeTitle = escapeHtml(row.title);
    return `<div class="basket-row">
    <div><strong>${safeTitle}</strong><small>${row.price === null ? escapeHtml(tr.pendingInline) : money(row.qty * row.price)}</small></div>
    <div class="qty"><button type="button" data-key="${row.key}" data-delta="-1" aria-label="${safeTitle} −">−</button>
    <b>${row.qty}</b><button type="button" data-key="${row.key}" data-delta="1" aria-label="${safeTitle} +">+</button></div>
  </div>`;
  }).join('') : `<p>${escapeHtml(tr.emptyCart)}</p>`;
  orderForm.hidden = !count;
  $('repeat').hidden = count > 0 || lastDraft.length === 0;
  $('total-label').textContent = unknown ? tr.totalPartialLabel : tr.totalKnownLabel;
  $('total').textContent = unknown && !known ? tr.pendingTotal : money(known);
  $('unknown').hidden = !unknown;
  if (focus) {
    const controls = [...$('basket-items').querySelectorAll('button')];
    (controls.find(btn => btn.dataset.key === focus.key && btn.dataset.delta === focus.delta)
      || controls[Math.min(focus.index, controls.length - 1)] || $('close')).focus();
  }
}

function saveCart() {
  try { localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart))); } catch {}
}

function changeCart(key, delta, focus = null) {
  const next = Math.min(99, (cart.get(key) || 0) + delta);
  if (next <= 0) cart.delete(key);
  else cart.set(key, next);
  saveCart();
  renderCart(focus);
  renderMenu();
  return next;
}

function setCategory(category) {
  favoritesOnly = false;
  groupsOnly = false;
  $('fav-only').setAttribute('aria-pressed','false');
  $('group-only').setAttribute('aria-pressed','false');
  activeCategory = category;
  expanded = false;
  search.value = '';
  renderMenu();
}

function renderFilters() {
  filterBar.innerHTML = categories.map(([id]) =>
    `<button class="chip" type="button" data-category="${id}" aria-pressed="${id === activeCategory}"><img class="cat-thumb" src="assets/${categoryThumbs[id]}" alt="" width="44" height="44">${escapeHtml(getCategoryLabel(id))}</button>`).join('');
}

function renderExtras() {
  $('extras').innerHTML = products.filter(p => p.category === 'sauces').map(p => {
    const copy = getProductCopy(p);
    return `<button type="button" class="variant" data-extra="${p.id}">${escapeHtml(copy.name)} · ${money(p.variants[0][1])} +</button>`;
  }).join('');
}

renderFilters();

filterBar.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (button) setCategory(button.dataset.category);
});

document.querySelectorAll('[data-filter]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.tagName === 'A') event.preventDefault();
    setCategory(link.dataset.filter);
    $('menu').scrollIntoView();
  });
});

document.querySelectorAll('a[href="#menu"]:not([data-filter])').forEach(link => {
  link.addEventListener('click', () => setCategory('all'));
});

search.addEventListener('input', renderMenu);
$('sort').addEventListener('change', renderMenu);

document.addEventListener('click', event => {
  const customZoom = event.target.closest('[data-zoom-src]');
  if (customZoom) {
    $('photo-title').textContent = customZoom.dataset.zoomTitle || '';
    $('photo-large').src = customZoom.dataset.zoomSrc;
    $('photo-large').alt = customZoom.dataset.zoomTitle || '';
    $('photo-view').showModal();
    return;
  }
  const zoom = event.target.closest('[data-zoom]');
  if (!zoom) return;
  const product = productsById.get(zoom.dataset.zoom);
  if (!product) return;
  const selected = chosen.get(product.id) ?? 0;
  const activeImage = (product.variantImages && product.variantImages[selected]) || product.image;
  if (!activeImage) return;
  $('photo-title').textContent = getProductCopy(product).name;
  $('photo-large').src = 'assets/' + activeImage;
  $('photo-large').alt = getProductCopy(product).name;
  $('photo-view').showModal();
});

$('more').addEventListener('click', () => {
  expanded = !expanded;
  renderMenu();
  if (expanded) {
    grid.querySelectorAll('[data-add], [data-card-delta]')[8]?.focus({preventScroll:true});
  } else {
    $('menu').scrollIntoView({behavior:'smooth',block:'start'});
  }
});

grid.addEventListener('click', event => {
  const heart = event.target.closest('[data-favorite]');
  if (heart) {
    const id = heart.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    try { localStorage.setItem('khan-favorites',JSON.stringify([...favorites])); } catch {}
    renderMenu();
    (grid.querySelector('[data-favorite="'+id+'"]') || $('fav-only')).focus({preventScroll:true});
    return;
  }
  const variant = event.target.closest('[data-variant]');
  if (variant) {
    chosen.set(variant.dataset.product, Number(variant.dataset.variant));
    renderMenu();
    grid.querySelector(`[data-product="${variant.dataset.product}"][data-variant="${variant.dataset.variant}"]`)?.focus({preventScroll:true});
    return;
  }
  const stepper = event.target.closest('[data-card-delta]');
  if (stepper) {
    const id = stepper.dataset.product;
    const key = id + ':' + (chosen.get(id) ?? 0);
    const count = changeCart(key, Number(stepper.dataset.cardDelta));
    $('notice').textContent = itemDetails(key).title + ': ' + count;
    return;
  }
  const add = event.target.closest('[data-add]');
  if (!add) return;
  const id = add.dataset.add;
  const key = id + ':' + (chosen.get(id) ?? 0);
  const count = changeCart(key, 1);
  const details = itemDetails(key);
  $('notice').textContent = details.title + ': ' + count;
  showToast(t().toastAdded(details.title));
});

document.querySelectorAll('.cart-open').forEach(button => button.addEventListener('click', () => basket.showModal()));
$('close').addEventListener('click', () => basket.close());

$('clear-cart').addEventListener('click', () => {
  if (!cart.size) return;
  lastDraft = [...cart];
  try { localStorage.setItem('khan-last-draft', JSON.stringify(Object.fromEntries(cart))); } catch {}
  cart.clear();
  saveCart();
  renderCart();
  renderMenu();
  showToast(t().toastCleared);
});

[basket, $('photo-view')].forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});

$('basket-items').addEventListener('click', event => {
  const button = event.target.closest('[data-key]');
  if (!button) return;
  const {key, delta} = button.dataset;
  const index = [...$('basket-items').querySelectorAll('button')].indexOf(button);
  changeCart(key, Number(delta), {key, delta, index});
});

orderForm.addEventListener('change', () => {
  $('early-mode').value = orderForm.elements.mode.value;
  const delivery = orderForm.elements.mode.value === 'delivery';
  $('address-wrap').hidden = !delivery;
  $('address').required = delivery;
  $('address').setCustomValidity('');
});

orderForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!cart.size) return;
  const tr = t();
  const mode = orderForm.elements.mode.value;
  const address = $('address').value.trim();
  const customerName = $('customer-name').value.trim();
  $('address').setCustomValidity(mode === 'delivery' && !address ? tr.addressInvalid : '');
  if (!orderForm.reportValidity()) return;
  const lines = [tr.waIntro, ''];
  if (customerName) lines.push(tr.waName(customerName));
  lines.push(tr.waMode(tr.modes[mode]));
  if (mode === 'delivery') lines.push(tr.waAddress(address));
  const wantedTime = $('wanted-time').value;
  if (wantedTime) lines.push(tr.waTime(wantedTime));
  lines.push('', tr.waItemsHead);
  let subtotal = 0;
  let hasUnknown = false;
  for (const [key, qty] of cart) {
    const {title, price} = itemDetails(key);
    const label = title.includes(' · ') ? title.replace(' · ', ' (') + ')' : title;
    if (price === null) hasUnknown = true;
    else subtotal += qty * price;
    lines.push(`• ${label} × ${qty} — ${price === null ? tr.waUnknownPrice : money(qty * price)}`);
  }
  lines.push('');
  if (subtotal) {
    lines.push(hasUnknown ? tr.waTotalPartial(money(subtotal)) : tr.waTotal(money(subtotal)));
  }
  const comment = $('comment').value.trim();
  if (comment) lines.push(tr.waComment(comment));
  lines.push('', hasUnknown ? tr.waAskUnknown : tr.waAskConfirm);
  lastDraft = [...cart];
  try { localStorage.setItem('khan-last-draft',JSON.stringify(Object.fromEntries(cart))); } catch {}
  window.open('https://wa.me/77716616333?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
});

$('address').addEventListener('input', () => $('address').setCustomValidity(''));
$('early-mode').addEventListener('change', () => {
  orderForm.elements.mode.value = $('early-mode').value;
  orderForm.dispatchEvent(new Event('change'));
});

$('fav-only').addEventListener('click', () => {
  const next = !favoritesOnly;
  setCategory('all');
  favoritesOnly = next;
  $('fav-only').setAttribute('aria-pressed',String(next));
  renderMenu();
});

$('group-only').addEventListener('click', () => {
  const next = !groupsOnly;
  setCategory(next ? 'combo' : 'all');
  groupsOnly = next;
  $('group-only').setAttribute('aria-pressed',String(next));
  renderMenu();
});

$('extras').addEventListener('click', event => {
  const button = event.target.closest('[data-extra]');
  if (button) {
    const key = button.dataset.extra + ':0';
    changeCart(key, 1);
    showToast(t().toastExtra(itemDetails(key).title));
  }
});

$('repeat').addEventListener('click', () => {
  if (cart.size) return;
  for (const [key,qty] of lastDraft) cart.set(key,qty);
  saveCart();
  renderCart();
  renderMenu();
  $('close').focus();
});

$('photo-close').addEventListener('click', () => $('photo-view').close());

function setLeadText(el, text) {
  if (el && el.firstChild && el.firstChild.nodeType === 3) el.firstChild.nodeValue = text + ' ';
}

function applyLanguage(lang, persist = true) {
  currentLang = lang === 'ru' ? 'ru' : 'kk';
  if (persist) {
    try { localStorage.setItem(langStorageKey, currentLang); } catch {}
  }
  const tr = t();
  document.documentElement.lang = currentLang;
  document.title = tr.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute('content', tr.metaDesc);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
  });

  const skip = document.querySelector('.skip');
  if (skip) skip.textContent = tr.skip;
  document.querySelectorAll('.brand').forEach(el => el.setAttribute('aria-label', tr.brandAria));
  document.querySelector('.nav nav')?.setAttribute('aria-label', tr.navAria);
  document.querySelector('.service')?.setAttribute('aria-label', tr.serviceAria);
  filterBar.setAttribute('aria-label', tr.filtersAria);
  $('close').setAttribute('aria-label', tr.closeCartAria);
  $('photo-close').setAttribute('aria-label', tr.closePhotoAria);
  document.querySelectorAll('.nav nav a').forEach((a, i) => { if (tr.nav[i]) a.textContent = tr.nav[i]; });
  document.querySelectorAll('.cart-open .cart-label').forEach(el => { el.textContent = tr.cartLabel; });
  document.querySelectorAll('.cart-open').forEach(el => el.setAttribute('aria-label', tr.cartOpenAria));

  const heroCity = document.querySelector('.hero-copy .location');
  if (heroCity) heroCity.innerHTML = `<span aria-hidden="true">◉</span> ${tr.city}`;
  $('hero-title').innerHTML = tr.heroTitle;
  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc) heroDesc.textContent = tr.heroDesc;
  const heroBtns = document.querySelectorAll('.hero-actions a');
  if (heroBtns[0]) heroBtns[0].textContent = tr.heroMenuBtn;
  if (heroBtns[1]) heroBtns[1].textContent = tr.heroComboBtn;
  const heroImg = document.querySelector('.hero-media img');
  if (heroImg) heroImg.alt = tr.heroImgAlt;
  const heroBadge = document.querySelector('.hero-media span');
  if (heroBadge) heroBadge.textContent = tr.heroBadge;

  const svc = document.querySelectorAll('.service a');
  if (svc[0]) svc[0].querySelector('small').textContent = tr.serviceReviews;
  if (svc[1]) svc[1].querySelector('small').textContent = tr.serviceDaily;
  if (svc[2]) {
    svc[2].querySelector('strong').textContent = tr.serviceDelivery;
    svc[2].querySelector('small').textContent = tr.serviceModeHint;
  }

  $('menu-title').textContent = tr.menuTitle;
  search.placeholder = tr.searchPlaceholder;
  search.setAttribute('aria-label', tr.searchAria);
  $('fav-only').textContent = tr.favOnly;
  $('group-only').textContent = tr.groupOnly;

  const toolLabels = document.querySelectorAll('.tools-selects label');
  if (toolLabels[0]) setLeadText(toolLabels[0], tr.sortLabel);
  if (toolLabels[1]) setLeadText(toolLabels[1], tr.modeLabel);
  [...$('sort').options].forEach((opt, i) => { if (tr.sortOptions[i]) opt.textContent = tr.sortOptions[i]; });
  [...$('early-mode').options].forEach(opt => { if (tr.modes[opt.value]) opt.textContent = tr.modes[opt.value]; });

  const offer = document.querySelector('.offer');
  if (offer) {
    const offerImg = offer.querySelector('img');
    if (offerImg) offerImg.alt = tr.offerImgAlt;
    offer.querySelector('h3').textContent = tr.offerTitle;
    offer.querySelector('p').textContent = tr.offerDesc;
    offer.querySelector('strong').textContent = tr.offerPrice;
    offer.querySelector('.btn').textContent = tr.offerBtn;
  }

  const hlEyebrow = document.querySelector('#highlights .location');
  if (hlEyebrow) hlEyebrow.innerHTML = `<span aria-hidden="true">◉</span> ${tr.highlightsEyebrow}`;
  $('highlights-title').textContent = tr.highlightsTitle;
  const hlSub = document.querySelector('.highlights-sub');
  if (hlSub) hlSub.textContent = tr.highlightsSub;
  const hlBtn = document.querySelector('#highlights .btn');
  if (hlBtn) hlBtn.textContent = tr.highlightsBtn;
  document.querySelectorAll('.highlight-card').forEach((card, i) => {
    const pair = tr.highlightsCards[i];
    if (pair) {
      card.querySelector('h3').textContent = pair[0];
      card.querySelector('p').textContent = pair[1];
      const tag = card.querySelector('.highlight-tag');
      if (tag && pair[2]) tag.textContent = pair[2];
    }
  });

  const storeImg = document.querySelector('#visit > img');
  if (storeImg) storeImg.alt = tr.storeImgAlt;
  const visitCity = document.querySelector('#visit .location');
  if (visitCity) visitCity.textContent = tr.city;
  $('visit-title').textContent = tr.visitTitle;
  const visitBody = document.querySelector('#visit .visit-copy > p:not(.location)');
  if (visitBody) visitBody.innerHTML = tr.visitBody;
  const visitMap = document.querySelector('#visit .visit-actions a');
  if (visitMap) visitMap.textContent = tr.visitMap;

  $('faq-title').textContent = tr.faqTitle;
  document.querySelectorAll('.faq details').forEach((det, i) => {
    const pair = tr.faqItems[i];
    if (pair) {
      det.querySelector('summary').textContent = pair[0];
      det.querySelector('p').textContent = pair[1];
    }
  });

  const footerLast = document.querySelector('footer a:last-child');
  if (footerLast) footerLast.textContent = tr.footerReviews;

  const mobileBar = document.querySelector('.mobile-cart > span:first-child');
  if (mobileBar?.firstChild?.nodeType === 3) mobileBar.firstChild.nodeValue = tr.mobileCartPrefix;
  document.querySelector('.mobile-cart')?.setAttribute('aria-label', tr.cartOpenAria);

  $('basket-title').textContent = tr.basketTitle;
  $('clear-cart').textContent = tr.clearCart;
  $('repeat').textContent = tr.repeatCart;
  $('unknown').textContent = tr.unknownNote;
  const extrasSum = document.querySelector('.extras summary');
  if (extrasSum) extrasSum.textContent = tr.extrasSummary;
  const legend = orderForm.querySelector('fieldset legend');
  if (legend) legend.textContent = tr.modeLegend;
  orderForm.querySelectorAll('fieldset label').forEach(lbl => {
    const input = lbl.querySelector('input');
    if (input && lbl.lastChild?.nodeType === 3) lbl.lastChild.nodeValue = ' ' + tr.modes[input.value];
  });
  const formLabels = orderForm.querySelectorAll(':scope > label');
  if (formLabels[0]) {
    setLeadText(formLabels[0], tr.nameLabel);
    formLabels[0].querySelector('span').textContent = tr.optional;
    $('customer-name').placeholder = tr.namePlaceholder;
  }
  if (formLabels[1]) {
    setLeadText(formLabels[1], tr.timeLabel);
    formLabels[1].querySelector('small').textContent = tr.timeHint;
  }
  if (formLabels[2]) {
    setLeadText(formLabels[2], tr.addressLabel);
    $('address').placeholder = tr.addressPlaceholder;
  }
  if (formLabels[3]) {
    setLeadText(formLabels[3], tr.commentLabel);
    formLabels[3].querySelector('span').textContent = tr.optional;
    $('comment').placeholder = tr.commentPlaceholder;
  }
  orderForm.querySelector('.send').textContent = tr.sendBtn;
  const sendNote = orderForm.querySelector(':scope > p.price-note:last-of-type');
  if (sendNote) sendNote.textContent = tr.sendNote;

  renderFilters();
  renderExtras();
  renderMenu();
  renderCart();
}

document.querySelector('.lang-switch')?.addEventListener('click', event => {
  const btn = event.target.closest('[data-lang]');
  if (btn && btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
});

applyLanguage(currentLang, false);
