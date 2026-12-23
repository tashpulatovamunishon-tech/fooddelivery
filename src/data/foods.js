// Real photography served from Unsplash's image CDN.
// Every text field is { uz, ru, en } and is resolved with tr() from the language context.
// Product cards are ~300px wide, so 480px keeps them sharp while halving the download size.
const img = (id, width = 480) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=72`;

export const heroImage = img('1572442388796-11668a67e53d', 1000);
export const heroMacarons = img('1569864358642-9d1684040f43', 240);
export const heroDonut = img('1551024601-bec78aea704b', 240);

export const categories = [
  { id: 'all', name: { uz: 'Hammasi', ru: 'Все', en: 'All' }, image: img('1488477181946-6428a0291777', 200) },
  { id: 'coffee', name: { uz: 'Qahva', ru: 'Кофе', en: 'Coffee' }, image: img('1534778101976-62847782c213', 200) },
  { id: 'tea', name: { uz: 'Choy', ru: 'Чай', en: 'Tea' }, image: img('1564890369478-c89ca6d9cde9', 200) },
  { id: 'juice', name: { uz: 'Sharbat va limonad', ru: 'Соки и лимонады', en: 'Juices & Lemonade' }, image: img('1600271886742-f049cd451bba', 200) },
  { id: 'shakes', name: { uz: 'Smuzi va sheyk', ru: 'Смузи и шейки', en: 'Smoothies & Shakes' }, image: img('1505252585461-04db1eb84625', 200) },
  { id: 'cakes', name: { uz: 'Tortlar', ru: 'Торты', en: 'Cakes' }, image: img('1464349095431-e9a21285b5f3', 200) },
  { id: 'pastry', name: { uz: 'Pishiriqlar', ru: 'Выпечка', en: 'Pastries' }, image: img('1555507036-ab1f4038808a', 200) },
  { id: 'icecream', name: { uz: 'Muzqaymoq', ru: 'Мороженое', en: 'Ice Cream' }, image: img('1501443762994-82bd5dace89a', 200) },
];

export const getCategory = (id) => categories.find((category) => category.id === id);

// tag: hit | new | cold | hot
export const foods = [
  // ---------- Coffee ----------
  {
    id: 1,
    category: 'coffee',
    name: { uz: 'Kapuchino', ru: 'Капучино', en: 'Cappuccino' },
    description: {
      uz: "Saralangan arabika espressosi, mayin ko'pikli sut va chiroyli latte-art.",
      ru: 'Эспрессо из отборной арабики, нежная молочная пенка и латте-арт.',
      en: 'Specialty arabica espresso, silky milk foam and beautiful latte art.',
    },
    price: 24000, kcal: 120, rating: 4.9, reviews: 1840, time: 7, tag: 'hit',
    image: img('1572442388796-11668a67e53d'),
  },
  {
    id: 2,
    category: 'coffee',
    name: { uz: 'Klassik latte', ru: 'Классический латте', en: 'Classic Latte' },
    description: {
      uz: "Ikki shot espresso va ko'p miqdordagi qaynoq sut — yumshoq va muvozanatli ta'm.",
      ru: 'Двойной эспрессо и много горячего молока — мягкий, сбалансированный вкус.',
      en: 'A double shot of espresso with plenty of steamed milk — smooth and balanced.',
    },
    price: 26000, kcal: 190, rating: 4.8, reviews: 1120, time: 7, tag: 'hot',
    image: img('1541167760496-1628856ab772'),
  },
  {
    id: 3,
    category: 'coffee',
    name: { uz: 'Muzli qahva', ru: 'Айс-кофе', en: 'Iced Coffee' },
    description: {
      uz: 'Sovuq usulda damlangan qahva, muz va bir oz karamel siropi bilan.',
      ru: 'Кофе холодного заваривания со льдом и каплей карамельного сиропа.',
      en: 'Cold-brewed coffee over ice with a touch of caramel syrup.',
    },
    price: 28000, kcal: 110, rating: 4.7, reviews: 760, time: 5, tag: 'cold',
    image: img('1461023058943-07fcbe16d735'),
  },
  {
    id: 4,
    category: 'coffee',
    name: { uz: 'Muzli mokka', ru: 'Айс-мокко', en: 'Iced Mocha' },
    description: {
      uz: 'Espresso, belgiya shokoladi va sovuq sut — shokolad ixlosmandlari uchun.',
      ru: 'Эспрессо, бельгийский шоколад и холодное молоко — для любителей шоколада.',
      en: 'Espresso, Belgian chocolate and cold milk — made for chocolate lovers.',
    },
    price: 32000, kcal: 290, rating: 4.8, reviews: 540, time: 6, tag: 'cold',
    image: img('1517701604599-bb29b565090c'),
  },

  // ---------- Tea ----------
  {
    id: 5,
    category: 'tea',
    name: { uz: 'Matcha latte', ru: 'Матча латте', en: 'Matcha Latte' },
    description: {
      uz: "Yaponiyaning ceremonial matchasi, ko'pikli sut va bir tomchi asal.",
      ru: 'Японская церемониальная матча, вспененное молоко и капля мёда.',
      en: 'Ceremonial-grade Japanese matcha, frothy milk and a drizzle of honey.',
    },
    price: 34000, kcal: 180, rating: 4.8, reviews: 690, time: 6, tag: 'new',
    image: img('1515823064-d6e0c04616a7'),
  },
  {
    id: 6,
    category: 'tea',
    name: { uz: 'Ziravorli qora choy', ru: 'Пряный чёрный чай', en: 'Spiced Black Tea' },
    description: {
      uz: "Doljin, qalampirmunchoq va kardamon qo'shilgan xushbo'y qora choy, choynakda.",
      ru: 'Ароматный чёрный чай с корицей, гвоздикой и кардамоном, в чайнике.',
      en: 'Fragrant black tea with cinnamon, clove and cardamom, served in a pot.',
    },
    price: 15000, kcal: 10, rating: 4.7, reviews: 920, time: 5, tag: 'hot',
    image: img('1571934811356-5cc061b6821f'),
  },
  {
    id: 7,
    category: 'tea',
    name: { uz: 'Limonli muzli choy', ru: 'Холодный чай с лимоном', en: 'Lemon Iced Tea' },
    description: {
      uz: "Uyda damlangan qora choy, yangi limon, laym bo'laklari va ko'p muz.",
      ru: 'Домашний чёрный чай, свежий лимон, дольки лайма и много льда.',
      en: 'House-brewed black tea, fresh lemon, lime wedges and lots of ice.',
    },
    price: 22000, kcal: 90, rating: 4.6, reviews: 480, time: 4, tag: 'cold',
    image: img('1556679343-c7306c1976bc'),
  },
  {
    id: 8,
    category: 'tea',
    name: { uz: 'Sutli choy va pechenye', ru: 'Чай с молоком и печенье', en: 'Milk Tea & Cookies' },
    description: {
      uz: 'Issiq sutli choy va ikki dona uy pechenyesi — eng shinam kombinatsiya.',
      ru: 'Горячий чай с молоком и два домашних печенья — самое уютное сочетание.',
      en: 'Hot milk tea with two homemade cookies — the coziest combination.',
    },
    price: 18000, kcal: 260, rating: 4.7, reviews: 410, time: 5,
    image: img('1544787219-7f47ccb76574'),
  },

  // ---------- Juices & lemonade ----------
  {
    id: 9,
    category: 'juice',
    name: { uz: 'Yangi apelsin sharbati', ru: 'Свежевыжатый апельсиновый сок', en: 'Fresh Orange Juice' },
    description: {
      uz: 'Buyurtma paytida siqiladigan 100% tabiiy apelsin sharbati, shakarsiz.',
      ru: '100% натуральный апельсиновый сок, выжатый при заказе, без сахара.',
      en: '100% natural orange juice squeezed to order, no added sugar.',
    },
    price: 25000, kcal: 140, rating: 4.9, reviews: 1050, time: 4, tag: 'hit',
    image: img('1600271886742-f049cd451bba'),
  },
  {
    id: 10,
    category: 'juice',
    name: { uz: 'Qulupnayli limonad', ru: 'Клубничный лимонад', en: 'Strawberry Lemonade' },
    description: {
      uz: 'Yangi limon, ezilgan qulupnay va gazli suv — yozning eng sevimli ichimligi.',
      ru: 'Свежий лимон, давленая клубника и газированная вода — любимый напиток лета.',
      en: 'Fresh lemons, muddled strawberries and sparkling water — summer in a glass.',
    },
    price: 27000, kcal: 150, rating: 4.8, reviews: 960, time: 4, tag: 'cold',
    image: img('1497534446932-c925b458314e'),
  },
  {
    id: 11,
    category: 'juice',
    name: { uz: 'Klassik limonad', ru: 'Классический лимонад', en: 'Classic Lemonade' },
    description: {
      uz: 'Limon, yalpiz barglari va qamish shakari bilan tayyorlangan tetiklantiruvchi limonad.',
      ru: 'Освежающий лимонад с лимоном, листьями мяты и тростниковым сахаром.',
      en: 'Refreshing lemonade with lemon, mint leaves and cane sugar.',
    },
    price: 22000, kcal: 130, rating: 4.7, reviews: 620, time: 4,
    image: img('1621263764928-df1444c5e859'),
  },
  {
    id: 12,
    category: 'juice',
    name: { uz: 'Alkogolsiz mohito', ru: 'Безалкогольный мохито', en: 'Virgin Mojito' },
    description: {
      uz: 'Laym, yangi yalpiz, qamish shakari va maydalangan muz — 0% alkogol.',
      ru: 'Лайм, свежая мята, тростниковый сахар и колотый лёд — 0% алкоголя.',
      en: 'Lime, fresh mint, cane sugar and crushed ice — 0% alcohol.',
    },
    price: 29000, kcal: 120, rating: 4.8, reviews: 580, time: 5, tag: 'new',
    image: img('1551538827-9c037cb4f32a'),
  },

  // ---------- Smoothies & shakes ----------
  {
    id: 13,
    category: 'shakes',
    name: { uz: 'Rezavorli smuzi', ru: 'Ягодный смузи', en: 'Berry Smoothie' },
    description: {
      uz: "Qulupnay, malina, ko'k rezavor va banan — yogurt bilan quyuq aralashma.",
      ru: 'Клубника, малина, черника и банан — густой коктейль с йогуртом.',
      en: 'Strawberry, raspberry, blueberry and banana blended thick with yogurt.',
    },
    price: 32000, kcal: 250, rating: 4.8, reviews: 730, time: 5,
    image: img('1553530666-ba11a7da3888'),
  },
  {
    id: 14,
    category: 'shakes',
    name: { uz: 'Oreo milksheyk', ru: 'Милкшейк Oreo', en: 'Oreo Milkshake' },
    description: {
      uz: 'Quyuq vanilli sheyk, maydalangan shokoladli pechenye va fadj sousi.',
      ru: 'Густой ванильный шейк с измельчённым шоколадным печеньем и соусом фадж.',
      en: 'Thick vanilla shake with crushed chocolate cookies and fudge sauce.',
    },
    price: 35000, kcal: 620, rating: 4.9, reviews: 1210, time: 6, tag: 'hit',
    image: img('1563805042-7684c019e1cb'),
  },
  {
    id: 15,
    category: 'shakes',
    name: { uz: 'Karamelli milksheyk', ru: 'Карамельный милкшейк', en: 'Caramel Milkshake' },
    description: {
      uz: 'Muzqaymoq, tuzli karamel va qaymoq — ustidan karamel sousi quyilgan.',
      ru: 'Мороженое, солёная карамель и сливки, сверху — карамельный соус.',
      en: 'Ice cream, salted caramel and whipped cream topped with caramel sauce.',
    },
    price: 34000, kcal: 580, rating: 4.7, reviews: 650, time: 6,
    image: img('1505252585461-04db1eb84625'),
  },
  {
    id: 16,
    category: 'shakes',
    name: { uz: 'Tropik kokteyl', ru: 'Тропический коктейль', en: 'Tropical Mocktail' },
    description: {
      uz: 'Apelsin, marakuyya va anor siropi muz bilan chayqatiladi, laym bilan bezatiladi.',
      ru: 'Апельсин, маракуйя и гранатовый сироп со льдом, украшен лаймом.',
      en: 'Orange, passion fruit and grenadine shaken over ice with a lime twist.',
    },
    price: 30000, kcal: 160, rating: 4.6, reviews: 390, time: 5, tag: 'cold',
    image: img('1544145945-f90425340c7e'),
  },

  // ---------- Cakes ----------
  {
    id: 17,
    category: 'cakes',
    name: { uz: 'Uch qavatli shokoladli tort', ru: 'Тройной шоколадный торт', en: 'Triple Chocolate Cake' },
    description: {
      uz: 'Qora shokoladli biskvit, ganash va shokoladli kremning uch qavati.',
      ru: 'Три слоя: тёмный шоколадный бисквит, ганаш и шоколадный крем.',
      en: 'Three layers of dark chocolate sponge, ganache and chocolate cream.',
    },
    price: 38000, kcal: 520, rating: 4.9, reviews: 1380, time: 8, tag: 'hit',
    image: img('1578985545062-69928b1d9587'),
  },
  {
    id: 18,
    category: 'cakes',
    name: { uz: 'Medovik', ru: 'Медовик', en: 'Honey Cake' },
    description: {
      uz: 'Asalli yupqa qatlamlar va mayin smetanali krem — klassik uy torti.',
      ru: 'Тонкие медовые коржи и нежный сметанный крем — классика домашней выпечки.',
      en: 'Thin honey layers with a delicate sour-cream frosting — a true classic.',
    },
    price: 32000, kcal: 430, rating: 4.9, reviews: 1560, time: 8,
    image: img('1571115177098-24ec42ed204d'),
  },
  {
    id: 19,
    category: 'cakes',
    name: { uz: 'Nyu-York chizkeyki', ru: 'Чизкейк Нью-Йорк', en: 'New York Cheesecake' },
    description: {
      uz: 'Qaymoqli pishloq, qumloq asos va yangi rezavorlar bilan bezatilgan.',
      ru: 'Сливочный сыр, песочная основа и свежие ягоды сверху.',
      en: 'Creamy cheese filling, buttery biscuit base and fresh berries on top.',
    },
    price: 39000, kcal: 450, rating: 4.8, reviews: 870, time: 8,
    image: img('1524351199678-941a58a3df50'),
  },
  {
    id: 20,
    category: 'cakes',
    name: { uz: "Qora o'rmon torti", ru: 'Торт «Чёрный лес»', en: 'Black Forest Cake' },
    description: {
      uz: "Shokoladli biskvit, olcha, ko'pirtirilgan qaymoq va shokolad qirindilari.",
      ru: 'Шоколадный бисквит, вишня, взбитые сливки и шоколадная стружка.',
      en: 'Chocolate sponge, cherries, whipped cream and chocolate shavings.',
    },
    price: 42000, kcal: 400, rating: 4.8, reviews: 610, time: 8, tag: 'new',
    image: img('1606890737304-57a1ca8a5b62'),
  },
  {
    id: 21,
    category: 'cakes',
    name: { uz: 'Klassik tiramisu', ru: 'Классический тирамису', en: 'Classic Tiramisu' },
    description: {
      uz: 'Espressoga botirilgan savoyardi, maskarpone kremi va kakao kukuni.',
      ru: 'Савоярди, пропитанные эспрессо, крем маскарпоне и какао.',
      en: 'Espresso-soaked ladyfingers, mascarpone cream and a dusting of cocoa.',
    },
    price: 36000, kcal: 420, rating: 4.8, reviews: 720, time: 8,
    image: img('1571877227200-a0d98ea607e9'),
  },

  // ---------- Pastries ----------
  {
    id: 22,
    category: 'pastry',
    name: { uz: "Sariyog'li kruassan", ru: 'Масляный круассан', en: 'Butter Croissant' },
    description: {
      uz: "Fransuz sariyog'ida tayyorlangan, 27 qavatli qarsildoq kruassan.",
      ru: 'Хрустящий круассан из 27 слоёв на французском сливочном масле.',
      en: 'Flaky 27-layer croissant made with French butter.',
    },
    price: 18000, kcal: 270, rating: 4.8, reviews: 990, time: 5, tag: 'hot',
    image: img('1555507036-ab1f4038808a'),
  },
  {
    id: 23,
    category: 'pastry',
    name: { uz: 'Shokoladli pechenye', ru: 'Шоколадное печенье', en: 'Chocolate Chip Cookies' },
    description: {
      uz: "Ichi yumshoq, sirti qarsildoq — belgiya shokoladi bo'laklari bilan (3 dona).",
      ru: 'Мягкое внутри и хрустящее снаружи, с кусочками бельгийского шоколада (3 шт.).',
      en: 'Soft centre, crisp edges and chunks of Belgian chocolate (3 pcs).',
    },
    price: 15000, kcal: 420, rating: 4.7, reviews: 840, time: 4,
    image: img('1558961363-fa8fdf82db35'),
  },
  {
    id: 24,
    category: 'pastry',
    name: { uz: 'Fransuz makaronlari', ru: 'Французские макарон', en: 'French Macarons' },
    description: {
      uz: "Bodomli nozik pishiriqlar: pista, malina, vanil va karamel ta'mlari (6 dona).",
      ru: 'Нежное миндальное печенье: фисташка, малина, ваниль и карамель (6 шт.).',
      en: 'Delicate almond cookies in pistachio, raspberry, vanilla and caramel (6 pcs).',
    },
    price: 30000, kcal: 420, rating: 4.8, reviews: 560, time: 4, tag: 'new',
    image: img('1569864358642-9d1684040f43'),
  },
  {
    id: 25,
    category: 'pastry',
    name: { uz: 'Glazurlangan donutlar', ru: 'Пончики в глазури', en: 'Glazed Donuts' },
    description: {
      uz: "Qo'lda glazurlangan to'rtta donut, shokolad va rangli sepma bilan.",
      ru: 'Четыре пончика в глазури ручной работы с шоколадом и посыпкой.',
      en: 'Four hand-glazed donuts with chocolate drizzle and rainbow sprinkles.',
    },
    price: 28000, kcal: 980, rating: 4.7, reviews: 890, time: 5,
    image: img('1551024601-bec78aea704b'),
  },
  {
    id: 26,
    category: 'pastry',
    name: { uz: 'Shokoladli brauni', ru: 'Шоколадный брауни', en: 'Chocolate Brownie' },
    description: {
      uz: "Quyuq, nam va juda shokoladli brauni — ustidan shokolad sousi quyilgan.",
      ru: 'Плотный, влажный и очень шоколадный брауни под шоколадным соусом.',
      en: 'Dense, fudgy and seriously chocolatey, finished with chocolate sauce.',
    },
    price: 22000, kcal: 380, rating: 4.9, reviews: 1030, time: 5, tag: 'hit',
    image: img('1606313564200-e75d5e30476c'),
  },

  // ---------- Ice cream ----------
  {
    id: 27,
    category: 'icecream',
    name: { uz: 'Vafli rojokdagi muzqaymoq', ru: 'Мороженое в вафельном рожке', en: 'Ice Cream Cone' },
    description: {
      uz: 'Ikki shar tabiiy vanilli muzqaymoq, qarsildoq vafli rojokda.',
      ru: 'Два шарика натурального ванильного мороженого в хрустящем рожке.',
      en: 'Two scoops of natural vanilla ice cream in a crispy waffle cone.',
    },
    price: 16000, kcal: 300, rating: 4.7, reviews: 1150, time: 3, tag: 'cold',
    image: img('1497034825429-c343d7c6a68f'),
  },
  {
    id: 28,
    category: 'icecream',
    name: { uz: 'Karamelli muzqaymoq sharlari', ru: 'Карамельное мороженое', en: 'Caramel Gelato Scoops' },
    description: {
      uz: "Uch shar tuzli karamel muzqaymog'i, yong'oq va karamel sousi bilan.",
      ru: 'Три шарика мороженого с солёной карамелью, орехами и соусом.',
      en: 'Three scoops of salted caramel gelato with nuts and caramel sauce.',
    },
    price: 24000, kcal: 450, rating: 4.8, reviews: 620, time: 3,
    image: img('1570197788417-0e82375c9371'),
  },
  {
    id: 29,
    category: 'icecream',
    name: { uz: 'Rezavorli eskimo', ru: 'Ягодное эскимо', en: 'Berry Popsicle' },
    description: {
      uz: "Malina va qoragatdan tayyorlangan tabiiy meva muzqaymog'i, tayoqchada.",
      ru: 'Натуральное фруктовое мороженое из малины и смородины на палочке.',
      en: 'All-natural raspberry and blackcurrant sorbet on a stick.',
    },
    price: 14000, kcal: 80, rating: 4.6, reviews: 430, time: 3, tag: 'cold',
    image: img('1488900128323-21503983a07e'),
  },
  {
    id: 30,
    category: 'icecream',
    name: { uz: 'Karamelli sandey', ru: 'Карамельный сандей', en: 'Caramel Sundae' },
    description: {
      uz: 'Vanilli muzqaymoq, issiq brauni, karamel sousi va vafli trubochka.',
      ru: 'Ванильное мороженое, тёплый брауни, карамельный соус и вафельная трубочка.',
      en: 'Vanilla ice cream, warm brownie, caramel sauce and a wafer roll.',
    },
    price: 33000, kcal: 650, rating: 4.9, reviews: 780, time: 4, tag: 'new',
    image: img('1551024506-0bccd828d307'),
  },
];

export const offers = [
  {
    id: 'offer-cappuccino',
    badge: { uz: '50% CHEGIRMA', ru: 'СКИДКА 50%', en: '50% OFF' },
    title: { uz: 'Ikkita kapuchino — bittasi narxiga', ru: 'Два капучино по цене одного', en: 'Two cappuccinos for the price of one' },
    description: {
      uz: "Do'stingiz bilan bo'lishing: har kuni 08:00 dan 12:00 gacha ikki kapuchino yarim narxda.",
      ru: 'Поделитесь с другом: каждый день с 08:00 до 12:00 два капучино за полцены.',
      en: 'Share with a friend: every day from 08:00 to 12:00, two cappuccinos at half price.',
    },
    price: 24000,
    oldPrice: 48000,
    image: img('1509042239860-f550ce710b93', 1000),
    variant: 'large',
  },
  {
    id: 'offer-cake',
    badge: { uz: '30% CHEGIRMA', ru: 'СКИДКА 30%', en: '30% OFF' },
    title: { uz: "Qulupnayli tort bo'lagi", ru: 'Клубничный торт', en: 'Strawberry Cake Slice' },
    description: { uz: 'Yangi qulupnay va vanilli krem.', ru: 'Свежая клубника и ванильный крем.', en: 'Fresh strawberries and vanilla cream.' },
    price: 29000,
    oldPrice: 42000,
    image: img('1535141192574-5d4897c12636', 700),
    variant: 'small',
  },
  {
    id: 'offer-combo',
    badge: { uz: 'Maxsus kombo', ru: 'Спецкомбо', en: 'Special Combo' },
    title: { uz: 'Shirin kombo', ru: 'Сладкое комбо', en: 'Sweet Combo' },
    description: { uz: '4 ta kapkeyk + 2 ta limonad.', ru: '4 капкейка + 2 лимонада.', en: '4 cupcakes + 2 lemonades.' },
    price: 79000,
    oldPrice: 110000,
    image: img('1486427944299-d1955d23e34d', 700),
    variant: 'small',
  },
  {
    id: 'offer-daily',
    badge: { uz: 'Kun taklifi', ru: 'Предложение дня', en: 'Daily Offer' },
    title: { uz: 'Asalli pankeyklar', ru: 'Панкейки с мёдом', en: 'Honey Pancakes' },
    description: {
      uz: "Faqat bugun: yumshoq pankeyklar, asal, sariyog' va yangi rezavorlar bilan.",
      ru: 'Только сегодня: пышные панкейки с мёдом, сливочным маслом и свежими ягодами.',
      en: 'Today only: fluffy pancakes with honey, butter and fresh berries.',
    },
    price: 35000,
    oldPrice: 49000,
    image: img('1567620905732-2d1ec7ab7445', 1000),
    variant: 'wide',
    hasTimer: true,
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Madina R.',
    city: { uz: "Farg'ona", ru: 'Фергана', en: 'Fergana' },
    rating: 5,
    favourite: { uz: 'Medovik', ru: 'Медовик', en: 'Honey Cake' },
    text: {
      uz: "Medovik xuddi buvimnikidek! Buyurtma 20 daqiqada keldi, quti ham juda chiroyli edi. Endi har dam olish kuni shu yerdan olamiz.",
      ru: 'Медовик точно как у бабушки! Заказ приехал за 20 минут, упаковка очень красивая. Теперь берём каждые выходные.',
      en: 'The honey cake tastes just like my grandma’s! It arrived in 20 minutes in a beautiful box. Now it’s our weekend ritual.',
    },
  },
  {
    id: 2,
    name: 'Jasur K.',
    city: { uz: "Farg'ona", ru: 'Фергана', en: 'Fergana' },
    rating: 5,
    favourite: { uz: 'Muzli qahva', ru: 'Айс-кофе', en: 'Iced Coffee' },
    text: {
      uz: "Ofisga har kuni ertalab muzli qahva buyuraman. Muz erib ketmagan holda keladi — bu men uchun eng muhimi.",
      ru: 'Каждое утро заказываю айс-кофе в офис. Привозят так, что лёд даже не успевает растаять — для меня это главное.',
      en: 'I order iced coffee to the office every morning. It arrives before the ice even starts melting — that’s all I need.',
    },
  },
  {
    id: 3,
    name: 'Aziza T.',
    city: { uz: "Marg'ilon", ru: 'Маргилан', en: 'Margilan' },
    rating: 5,
    favourite: { uz: 'Fransuz makaronlari', ru: 'Макарон', en: 'Macarons' },
    text: {
      uz: "Qizimning tug'ilgan kuniga makaron va kapkeyklar oldik. Mehmonlar qayerdan olganimizni so'rashdi. Rahmat, YUMMA!",
      ru: 'Заказали макарон и капкейки на день рождения дочки. Гости спрашивали, где мы их купили. Спасибо, YUMMA!',
      en: 'We ordered macarons and cupcakes for my daughter’s birthday. Every guest asked where they came from. Thank you, YUMMA!',
    },
  },
];

export const chefs = [
  {
    id: 1,
    name: 'Kenji Vatanabe',
    role: { uz: 'Bosh qandolatchi', ru: 'Шеф-кондитер', en: 'Head Pastry Chef' },
    bio: {
      uz: "Yigirma yillik tajribaga ega usta. YUMMA'dagi har bir mavsumiy desert menyusini aynan u yaratadi.",
      ru: 'Мастер с двадцатилетним опытом. Именно он создаёт каждое сезонное десертное меню YUMMA.',
      en: 'Twenty years behind the pass. Kenji designs every seasonal dessert menu at YUMMA.',
    },
    specialty: { uz: 'Tortlar va muslar', ru: 'Торты и муссы', en: 'Cakes & mousses' },
    experience: { uz: '20+ yil', ru: '20+ лет', en: '20+ yrs' },
    image: img('1583394293214-28ded15ee548', 700),
  },
  {
    id: 2,
    name: 'Lukas Moro',
    role: { uz: 'Pishiriqlar ustasi', ru: 'Мастер выпечки', en: 'Pastry Master' },
    bio: {
      uz: "Lionda ta'lim olgan. Kruassan, makaron va nozik fransuz pishiriqlari — uning yo'nalishi.",
      ru: 'Учился в Лионе. Круассаны, макарон и тонкая французская выпечка — его стихия.',
      en: 'Trained in Lyon. Croissants, macarons and delicate French pastry are his craft.',
    },
    specialty: { uz: 'Fransuz pishiriqlari', ru: 'Французская выпечка', en: 'French pastry' },
    experience: { uz: '12 yil', ru: '12 лет', en: '12 yrs' },
    image: img('1577219491135-ce391730fb2c', 700),
  },
  {
    id: 3,
    name: 'Markus Bell',
    role: { uz: 'Karamel va flambe ustasi', ru: 'Мастер карамели и фламбе', en: 'Caramel & Flambé Master' },
    bio: {
      uz: 'Olov, karamel va sabr. Markus issiq desertlar hamda karamelli soslarimiz uchun javobgar.',
      ru: 'Огонь, карамель и терпение. Маркус отвечает за горячие десерты и карамельные соусы.',
      en: 'Fire, caramel and patience. Marcus runs our warm desserts and caramel sauces.',
    },
    specialty: { uz: 'Issiq desertlar', ru: 'Горячие десерты', en: 'Warm desserts' },
    experience: { uz: '15 yil', ru: '15 лет', en: '15 yrs' },
    image: img('1600565193348-f74bd3c7ccdf', 700),
  },
];

export const aboutImages = {
  main: img('1514933651103-005eec06c04b', 900),
  secondary: img('1495474472287-4d71bcdd2085', 600),
  fresh: img('1488477181946-6428a0291777', 900),
};
