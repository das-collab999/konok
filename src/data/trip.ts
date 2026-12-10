// Планировщик поездки: готовые маршруты, бюджет, сборы, деньги и связь.
// Всё считается на устройстве — страница работает без интернета.

import type { L } from "@/lib/i18n";

/* ------------------------------------------------------------------ *
 * Готовые маршруты
 * ------------------------------------------------------------------ */

export type RouteDay = {
  /** Номер дня или диапазон: «1», «2–3». */
  n: string;
  where: L;
  what: L;
  /** Slug места из PLACES, если в этот день там ночуют. */
  stay?: string;
  /** Сколько ехать в этот день, часов. 0 — переездов нет. */
  drive?: number;
};

export type Route = {
  id: string;
  days: number;
  title: L;
  lead: L;
  /** Примерная стоимость на человека, доллары, без авиабилетов. */
  usd: number;
  season: L;
  road: L;
  plan: RouteDay[];
};

export const ROUTES: Route[] = [
  {
    id: "short",
    days: 3,
    usd: 170,
    title: {
      ky: "Үч күн: тоо жана көл",
      ru: "Три дня: горы и озеро",
      en: "Three days: mountains and the lake",
      zh: "三天：雪山与湖",
    },
    lead: {
      ky: "Эгер колуңузда бир дем алыш гана болсо. Бишкектен чыгып, Бишкекке кайтасыз.",
      ru: "Если у вас всего одни выходные. Выезд из Бишкека и возвращение в Бишкек.",
      en: "If all you have is one weekend. Out of Bishkek and back to Bishkek.",
      zh: "只有一个周末时的安排。从比什凯克出发，回到比什凯克。",
    },
    season: { ru: "Май — октябрь", en: "May to October", zh: "5月至10月", ky: "Май — октябрь" },
    road: { ru: "Обычная машина", en: "A normal car is enough", zh: "普通轿车即可", ky: "Кадимки машина жетет" },
    plan: [
      {
        n: "1",
        drive: 2,
        stay: "chon-kemin",
        where: { ru: "Бишкек → Чон-Кемин", en: "Bishkek → Chon-Kemin", zh: "比什凯克 → 琼克明", ky: "Бишкек → Чоң-Кемин" },
        what: {
          ru: "Выезд после завтрака, по дороге Бурана. Вечером — ужин в гостевом доме и баня.",
          en: "Leave after breakfast, Burana tower on the way. Dinner at the guesthouse and a banya in the evening.",
          zh: "早餐后出发，途中参观布拉纳塔。晚上在民宿吃饭、洗蒸浴。",
          ky: "Эртең мененки тамактан кийин жолго чыгуу, жолдо Бурана. Кечинде конок үйдө тамак жана мончо.",
        },
      },
      {
        n: "2",
        drive: 3,
        stay: "tamga",
        where: { ru: "Чон-Кемин → южный берег Иссык-Куля", en: "Chon-Kemin → south shore of Issyk-Kul", zh: "琼克明 → 伊塞克湖南岸", ky: "Чоң-Кемин → Ысык-Көлдүн түштүк жээги" },
        what: {
          ru: "Дорога вдоль озера, остановка на петроглифы в Чолпон-Ате. Ночь в Тамге, купание на закате.",
          en: "The road along the lake, a stop at the Cholpon-Ata petroglyphs. Night in Tamga, a swim at sunset.",
          zh: "沿湖而行，在乔尔蓬阿塔看岩画。夜宿塔姆加，日落时下水。",
          ky: "Көлдүн жээги менен жол, Чолпон-Атада петроглифтер. Тамгада түнөө, күн батканда сууга түшүү.",
        },
      },
      {
        n: "3",
        drive: 4,
        where: { ru: "Джеты-Огуз → Бишкек", en: "Jety-Oguz → Bishkek", zh: "七牛峰 → 比什凯克", ky: "Жети-Өгүз → Бишкек" },
        what: {
          ru: "Утром красные скалы Джеты-Огуз и короткая прогулка в ущелье. После обеда — обратно.",
          en: "The red rocks of Jety-Oguz in the morning and a short walk up the gorge. Back after lunch.",
          zh: "上午看七牛峰红岩，短途徒步进峡谷。午饭后返程。",
          ky: "Эртең менен Жети-Өгүздүн кызыл аскалары жана капчыгайга кыскача сейилдөө. Түштөн кийин кайтуу.",
        },
      },
    ],
  },
  {
    id: "classic",
    days: 7,
    usd: 420,
    title: {
      ky: "Жети күн: классикалык тегерек жол",
      ru: "Семь дней: классический круг",
      en: "Seven days: the classic loop",
      zh: "七天：经典环线",
    },
    lead: {
      ky: "Эң көп тандалган жол: көл, Каракол, Сон-Көл жана Нарын. Ар түнү башка жерде.",
      ru: "Самый популярный маршрут: озеро, Каракол, Сон-Куль и Нарын. Каждую ночь — новое место.",
      en: "The most popular route: the lake, Karakol, Son-Kul and Naryn. A different place every night.",
      zh: "最受欢迎的路线：湖、卡拉科尔、松湖与纳伦。每晚换一个地方。",
    },
    season: { ru: "Июнь — сентябрь", en: "June to September", zh: "6月至9月", ky: "Июнь — сентябрь" },
    road: { ru: "До Сон-Куля нужен внедорожник", en: "A 4x4 is needed for Son-Kul", zh: "去松湖需要四驱车", ky: "Сон-Көлгө жол тартуучу машина керек" },
    plan: [
      {
        n: "1",
        drive: 2,
        stay: "chon-kemin",
        where: { ru: "Бишкек → Чон-Кемин", en: "Bishkek → Chon-Kemin", zh: "比什凯克 → 琼克明", ky: "Бишкек → Чоң-Кемин" },
        what: {
          ru: "Разгон перед горами: башня Бурана, ущелье, первая ночь в селе.",
          en: "A gentle start before the mountains: Burana tower, the gorge, a first night in a village.",
          zh: "进山前的热身：布拉纳塔、峡谷，第一晚住村里。",
          ky: "Тоого чыгаардын алдында: Бурана мунарасы, капчыгай, айылда биринчи түн.",
        },
      },
      {
        n: "2",
        drive: 4,
        stay: "karakol-archa",
        where: { ru: "Северный берег → Каракол", en: "North shore → Karakol", zh: "北岸 → 卡拉科尔", ky: "Түндүк жээк → Каракол" },
        what: {
          ru: "Петроглифы в Чолпон-Ате, обед у воды. Вечером — дунганская мечеть и базар Каракола.",
          en: "Petroglyphs at Cholpon-Ata, lunch by the water. In the evening the Dungan mosque and Karakol bazaar.",
          zh: "乔尔蓬阿塔岩画，湖边午餐。傍晚看东干清真寺和卡拉科尔巴扎。",
          ky: "Чолпон-Атада петроглифтер, суу боюнда түшкү тамак. Кечинде дунган мечити жана Каракол базары.",
        },
      },
      {
        n: "3",
        drive: 1,
        stay: "karakol-archa",
        where: { ru: "Каракол: Алтын-Арашан", en: "Karakol: Altyn-Arashan", zh: "卡拉科尔：阿尔丁阿拉善", ky: "Каракол: Алтын-Арашан" },
        what: {
          ru: "День в горах: горячие источники, ели, река. Возвращение в тот же дом — вещи остаются.",
          en: "A day in the mountains: hot springs, spruce forest, the river. Back to the same house — your bags stay there.",
          zh: "进山一日：温泉、云杉林、河。回同一家住，行李不用搬。",
          ky: "Тоодо бир күн: ысык булактар, карагай, дарыя. Ошол эле үйгө кайтуу — буюмдар ошол жерде калат.",
        },
      },
      {
        n: "4",
        drive: 2,
        stay: "jety-oguz",
        where: { ru: "Джеты-Огуз", en: "Jety-Oguz", zh: "七牛峰", ky: "Жети-Өгүз" },
        what: {
          ru: "Красные скалы, долина цветов, юрта на поляне. Вечером — кумыс и тишина.",
          en: "Red rocks, the valley of flowers, a yurt on the meadow. Kumys and silence in the evening.",
          zh: "红岩、花谷、草地上的毡房。晚上喝马奶酒，安静。",
          ky: "Кызыл аскалар, гүлдүү өрөөн, шалбаадагы боз үй. Кечинде кымыз жана тынчтык.",
        },
      },
      {
        n: "5",
        drive: 5,
        stay: "sonkul-aseke",
        where: { ru: "Перевал → Сон-Куль", en: "Over the pass → Son-Kul", zh: "翻山 → 松湖", ky: "Ашуу аркылуу → Сон-Көл" },
        what: {
          ru: "Самый красивый день: серпантин на 3000 м, джайлоо, табуны. Ночь в юрте на берегу.",
          en: "The most beautiful day: switchbacks up to 3000 m, summer pastures, herds. A night in a yurt by the water.",
          zh: "最美的一天：盘山路上到 3000 米、夏牧场、马群。夜宿湖边毡房。",
          ky: "Эң кооз күн: 3000 метрге чейинки серпантин, жайлоо, жылкы үйүрлөрү. Жээктеги боз үйдө түн.",
        },
      },
      {
        n: "6",
        drive: 4,
        stay: "tash-rabat",
        where: { ru: "Сон-Куль → Таш-Рабат", en: "Son-Kul → Tash-Rabat", zh: "松湖 → 塔什拉巴特", ky: "Сон-Көл → Таш-Рабат" },
        what: {
          ru: "Караван-сарай XV века в ущелье. Прогулка к перевалу, ужин у печки.",
          en: "A 15th-century caravanserai in the gorge. A walk towards the pass, dinner by the stove.",
          zh: "峡谷中的 15 世纪商旅驿站。走到山口，炉边晚餐。",
          ky: "Капчыгайдагы XV кылымдагы кербен сарай. Ашууга чейин сейилдөө, мештин жанында кечки тамак.",
        },
      },
      {
        n: "7",
        drive: 6,
        where: { ru: "Нарын → Бишкек", en: "Naryn → Bishkek", zh: "纳伦 → 比什凯克", ky: "Нарын → Бишкек" },
        what: {
          ru: "Длинная дорога вдоль реки Нарын через Кочкор. Остановка на шырдаки у мастериц.",
          en: "The long road along the Naryn river through Kochkor. A stop for shyrdak felt carpets at the workshops.",
          zh: "沿纳伦河经科奇科尔的长途公路。中途停下看手工毡毯。",
          ky: "Нарын дарыясынын боюнда Кочкор аркылуу узун жол. Чеберлерден шырдак көрүүгө токтоо.",
        },
      },
    ],
  },
  {
    id: "south",
    days: 10,
    usd: 620,
    title: {
      ky: "Он күн: түштүккө — Ош жана Арстанбап",
      ru: "Десять дней: на юг, в Ош и Арсланбоб",
      en: "Ten days: south to Osh and Arslanbob",
      zh: "十天：南下奥什与阿尔斯兰博布",
    },
    lead: {
      ky: "Өлкөнүн башка жүзү: ореховый токой, Ош базары жана Сулайман-Тоо. Көбүнчө Ошко учуп кайтышат.",
      ru: "Другая страна: ореховый лес, базар Оша и Сулайман-Тоо. Обратно обычно летят из Оша.",
      en: "A different country: the walnut forest, the Osh bazaar and Sulaiman-Too. Most people fly back from Osh.",
      zh: "另一个吉尔吉斯：核桃林、奥什巴扎和苏莱曼山。多数人从奥什飞回。",
    },
    season: { ru: "Май — октябрь", en: "May to October", zh: "5月至10月", ky: "Май — октябрь" },
    road: { ru: "Внедорожник на 4 дня из 10", en: "A 4x4 for 4 of the 10 days", zh: "其中 4 天需四驱", ky: "10 күндүн 4ү жол тартуучу машина" },
    plan: [
      {
        n: "1–4",
        where: { ru: "Классический круг до Нарына", en: "The classic loop as far as Naryn", zh: "先走经典环线到纳伦", ky: "Нарынга чейин классикалык тегерек жол" },
        what: {
          ru: "Первые четыре дня повторяют недельный маршрут: Чон-Кемин, Каракол, Джеты-Огуз, Сон-Куль.",
          en: "The first four days repeat the week-long route: Chon-Kemin, Karakol, Jety-Oguz, Son-Kul.",
          zh: "前四天与七天线相同：琼克明、卡拉科尔、七牛峰、松湖。",
          ky: "Алгачкы төрт күн жумалык жолду кайталайт: Чоң-Кемин, Каракол, Жети-Өгүз, Сон-Көл.",
        },
        stay: "sonkul-aseke",
      },
      {
        n: "5",
        drive: 5,
        stay: "tash-rabat",
        where: { ru: "Таш-Рабат", en: "Tash-Rabat", zh: "塔什拉巴特", ky: "Таш-Рабат" },
        what: {
          ru: "Караван-сарай и ночь в юрте на 3200 м. Отсюда начинается дорога на юг.",
          en: "The caravanserai and a night in a yurt at 3200 m. The road south starts here.",
          zh: "商旅驿站，夜宿 3200 米的毡房。南下的路从这里开始。",
          ky: "Кербен сарай жана 3200 метрде боз үйдө түн. Түштүккө жол ушул жерден башталат.",
        },
      },
      {
        n: "6",
        drive: 7,
        where: { ru: "Нарын → Казарман", en: "Naryn → Kazarman", zh: "纳伦 → 卡扎尔曼", ky: "Нарын → Казарман" },
        what: {
          ru: "Два перевала за 3000 м и наскальные рисунки Саймалуу-Таш поблизости. Самый тяжёлый переезд.",
          en: "Two passes above 3000 m, with the Saimaluu-Tash rock carvings nearby. The hardest drive of the trip.",
          zh: "两个 3000 米以上的山口，附近有赛马鲁塔什岩画。全程最辛苦的一段。",
          ky: "3000 метрден бийик эки ашуу жана жакын жерде Саймалуу-Таш. Эң оор өтүү.",
        },
      },
      {
        n: "7–8",
        drive: 5,
        stay: "arslanbob",
        where: { ru: "Арсланбоб", en: "Arslanbob", zh: "阿尔斯兰博布", ky: "Арстанбап" },
        what: {
          ru: "Самый большой ореховый лес мира и два водопада. Два дня пешком, без машины.",
          en: "The largest walnut forest in the world and two waterfalls. Two days on foot, no car needed.",
          zh: "世界最大的核桃林和两处瀑布。两天步行，不用车。",
          ky: "Дүйнөдөгү эң чоң жаңгак токою жана эки шаркыратма. Эки күн жөө, машинасыз.",
        },
      },
      {
        n: "9",
        drive: 4,
        where: { ru: "Арсланбоб → Ош", en: "Arslanbob → Osh", zh: "阿尔斯兰博布 → 奥什", ky: "Арстанбап → Ош" },
        what: {
          ru: "Базар Оша — один из старейших в Азии. Вечером подъём на Сулайман-Тоо, объект ЮНЕСКО.",
          en: "The Osh bazaar, one of the oldest in Asia. In the evening a climb up Sulaiman-Too, a UNESCO site.",
          zh: "奥什巴扎，亚洲最古老的集市之一。傍晚登联合国教科文组织遗产苏莱曼山。",
          ky: "Ош базары — Азиядагы эң байыркылардын бири. Кечинде ЮНЕСКО объектиси Сулайман-Тоого чыгуу.",
        },
      },
      {
        n: "10",
        where: { ru: "Ош: музей и вылет", en: "Osh: the museum and the flight home", zh: "奥什：博物馆与返程", ky: "Ош: музей жана учуу" },
        what: {
          ru: "Музей в пещере Сулайман-Тоо, обед в чайхане и самолёт. До Бишкека лететь 40 минут.",
          en: "The museum inside the Sulaiman-Too cave, lunch in a chaikhana and the plane. Bishkek is a 40-minute flight.",
          zh: "苏莱曼山洞内的博物馆、茶馆午餐，然后登机。飞比什凯克 40 分钟。",
          ky: "Сулайман-Тоо үңкүрүндөгү музей, чайканада түшкү тамак жана учак. Бишкекке 40 мүнөт.",
        },
      },
    ],
  },
];

/* ------------------------------------------------------------------ *
 * Бюджет: сколько стоит день на человека, доллары
 * ------------------------------------------------------------------ */

export type Comfort = "simple" | "middle" | "easy";

export type BudgetLine = {
  id: "stay" | "food" | "road" | "extra";
  title: L;
  note: L;
  /** Доллары на человека в день для каждого уровня. */
  usd: Record<Comfort, number>;
};

export const COMFORT: { id: Comfort; title: L; note: L }[] = [
  {
    id: "simple",
    title: { ru: "Как есть", en: "As it comes", zh: "简朴", ky: "Жөнөкөй" },
    note: {
      ru: "Юрты и гостевые дома, маршрутки, еда в столовых.",
      en: "Yurts and guesthouses, shared minibuses, canteen food.",
      zh: "毡房民宿、小巴、食堂吃饭。",
      ky: "Боз үйлөр жана конок үйлөр, маршрутка, ашканада тамак.",
    },
  },
  {
    id: "middle",
    title: { ru: "Спокойно", en: "Comfortable", zh: "舒适", ky: "Ыңгайлуу" },
    note: {
      ru: "Дом с душем, машина с водителем на переезды, кафе.",
      en: "A house with a shower, a car with a driver for the long legs, cafés.",
      zh: "带淋浴的住处、长途包车带司机、咖啡馆。",
      ky: "Душу бар үй, узак жолдорго айдоочусу менен машина, кафе.",
    },
  },
  {
    id: "easy",
    title: { ru: "Без хлопот", en: "No hassle", zh: "省心", ky: "Түйшүксүз" },
    note: {
      ru: "Лучшие дома, личный водитель весь маршрут, рестораны и гид.",
      en: "The best houses, your own driver the whole way, restaurants and a guide.",
      zh: "最好的住处、全程专属司机、餐厅和向导。",
      ky: "Эң жакшы үйлөр, бүт жол бою жеке айдоочу, ресторандар жана гид.",
    },
  },
];

export const BUDGET: BudgetLine[] = [
  {
    id: "stay",
    title: { ru: "Ночлег", en: "A bed", zh: "住宿", ky: "Түнөө" },
    note: {
      ru: "Юрта — 20–30 $, гостевой дом с душем — 25–45 $.",
      en: "A yurt is $20–30, a guesthouse with a shower $25–45.",
      zh: "毡房 20–30 美元，带淋浴的民宿 25–45 美元。",
      ky: "Боз үй — 20–30 $, душу бар конок үй — 25–45 $.",
    },
    usd: { simple: 22, middle: 35, easy: 60 },
  },
  {
    id: "food",
    title: { ru: "Еда", en: "Food", zh: "吃饭", ky: "Тамак" },
    note: {
      ru: "Завтрак и ужин почти всегда входят в цену ночлега в юрте.",
      en: "Breakfast and dinner are nearly always included in the price of a yurt.",
      zh: "住毡房通常已含早晚餐。",
      ky: "Боз үйдүн баасына эртең мененки жана кечки тамак дээрлик ар дайым кирет.",
    },
    usd: { simple: 10, middle: 18, easy: 35 },
  },
  {
    id: "road",
    title: { ru: "Дорога", en: "Getting around", zh: "交通", ky: "Жол" },
    note: {
      ru: "Маршрутка между городами — 3–8 $. Внедорожник с водителем — 90–130 $ в день на всю машину.",
      en: "A shared minibus between towns is $3–8. A 4x4 with a driver is $90–130 a day for the whole car.",
      zh: "城际小巴 3–8 美元。四驱车带司机每天 90–130 美元（整车）。",
      ky: "Шаар аралык маршрутка — 3–8 $. Айдоочусу менен жол тартуучу машина — күнүнө 90–130 $ бүт машинага.",
    },
    usd: { simple: 9, middle: 28, easy: 55 },
  },
  {
    id: "extra",
    title: { ru: "Всё остальное", en: "Everything else", zh: "其他", ky: "Калганынын баары" },
    note: {
      ru: "Лошадь на день — 15 $, вход в заповедник — 2 $, баня — 5 $, сим-карта — 4 $.",
      en: "A horse for a day is $15, a nature-reserve ticket $2, a banya $5, a SIM card $4.",
      zh: "骑马一天 15 美元，自然保护区门票 2 美元，蒸浴 5 美元，电话卡 4 美元。",
      ky: "Бир күндүк ат — 15 $, коруктун кирүүсү — 2 $, мончо — 5 $, сим карта — 4 $.",
    },
    usd: { simple: 6, middle: 12, easy: 25 },
  },
];

/* ------------------------------------------------------------------ *
 * Сборы: чек-лист, который запоминается в браузере
 * ------------------------------------------------------------------ */

export type PackGroup = { id: string; title: L; items: { id: string; text: L; why?: L }[] };

export const PACK_GROUPS: PackGroup[] = [
  {
    id: "warm",
    title: { ru: "Тепло", en: "Warmth", zh: "保暖", ky: "Жылуулук" },
    items: [
      {
        id: "down",
        text: { ru: "Тёплая куртка", en: "A warm jacket", zh: "厚外套", ky: "Жылуу куртка" },
        why: {
          ru: "На Сон-Куле ночью около нуля даже в июле.",
          en: "At Son-Kul it drops to around zero at night even in July.",
          zh: "松湖即使 7 月夜里也接近 0 度。",
          ky: "Сон-Көлдө июлда да түнкүсүн нөлгө жакын.",
        },
      },
      { id: "fleece", text: { ru: "Флис или свитер", en: "A fleece or jumper", zh: "抓绒或毛衣", ky: "Флис же жүн кофта" } },
      { id: "hat", text: { ru: "Шапка и перчатки", en: "A hat and gloves", zh: "帽子和手套", ky: "Калпак жана мээлей" } },
      { id: "socks", text: { ru: "Шерстяные носки", en: "Wool socks", zh: "羊毛袜", ky: "Жүн байпак" } },
      {
        id: "thermal",
        text: { ru: "Термобельё", en: "Thermal base layer", zh: "保暖内衣", ky: "Термо кийим" },
        why: {
          ru: "Если ночуете в юрте больше двух ночей — возьмите.",
          en: "Worth it if you are staying in yurts more than two nights.",
          zh: "住毡房超过两晚就值得带。",
          ky: "Эки түндөн ашык боз үйдө болсоңуз — алыңыз.",
        },
      },
    ],
  },
  {
    id: "sun",
    title: { ru: "Солнце и высота", en: "Sun and altitude", zh: "日晒与高原", ky: "Күн жана бийиктик" },
    items: [
      {
        id: "spf",
        text: { ru: "Крем SPF 50", en: "SPF 50 sunscreen", zh: "SPF 50 防晒", ky: "SPF 50 крем" },
        why: {
          ru: "На 3000 м обгорают за полчаса, даже в облачный день.",
          en: "At 3000 m you burn in half an hour, even under cloud.",
          zh: "3000 米处半小时就晒伤，阴天也一样。",
          ky: "3000 метрде жарым сааттын ичинде күйүп калышат, булуттуу күнү да.",
        },
      },
      { id: "glasses", text: { ru: "Тёмные очки", en: "Sunglasses", zh: "墨镜", ky: "Кара көз айнек" } },
      { id: "cap", text: { ru: "Кепка или панама", en: "A cap or sun hat", zh: "遮阳帽", ky: "Кепка же калпак" } },
      { id: "balm", text: { ru: "Гигиеническая помада", en: "Lip balm", zh: "润唇膏", ky: "Эрин майы" } },
    ],
  },
  {
    id: "body",
    title: { ru: "Для себя", en: "For yourself", zh: "个人用品", ky: "Өзүңүз үчүн" },
    items: [
      { id: "boots", text: { ru: "Обувь, в которой не жалко по камням", en: "Shoes you do not mind on stones", zh: "不怕磨的鞋", ky: "Ташта жүргөнгө аябай турган бут кийим" } },
      { id: "towel", text: { ru: "Быстросохнущее полотенце", en: "A quick-dry towel", zh: "速干毛巾", ky: "Тез кургаган сүлгү" } },
      {
        id: "meds",
        text: { ru: "Свои лекарства", en: "Your own medicines", zh: "常用药", ky: "Өз дарыларыңыз" },
        why: {
          ru: "В сёлах аптек нет, ближайшая может быть в двух часах езды.",
          en: "Villages have no pharmacy; the nearest may be a two-hour drive away.",
          zh: "村里没有药房，最近的可能要开两小时。",
          ky: "Айылдарда дарыкана жок, эң жакыны эки саат жолдо болушу мүмкүн.",
        },
      },
      { id: "wipes", text: { ru: "Влажные салфетки", en: "Wet wipes", zh: "湿巾", ky: "Нымдуу салфетка" } },
      { id: "paper", text: { ru: "Туалетная бумага", en: "Toilet paper", zh: "卫生纸", ky: "Даарат кагаз" } },
    ],
  },
  {
    id: "tech",
    title: { ru: "Техника и деньги", en: "Gear and money", zh: "装备与钱", ky: "Техника жана акча" },
    items: [
      {
        id: "power",
        text: { ru: "Повербанк", en: "A power bank", zh: "充电宝", ky: "Повербанк" },
        why: {
          ru: "В юртах электричество часто от солнечной панели: хватает на свет, не на зарядку.",
          en: "Yurts often run on a solar panel: enough for light, not for charging.",
          zh: "毡房多靠太阳能板供电：够照明，不够充电。",
          ky: "Боз үйлөрдө ток көбүнчө күн панелинен: жарыкка жетет, кубаттоого жетпейт.",
        },
      },
      { id: "cash", text: { ru: "Наличные сомы", en: "Cash in som", zh: "索姆现金", ky: "Накталай сом" }, why: { ru: "В горах карты не принимают нигде.", en: "Cards are taken nowhere in the mountains.", zh: "山里任何地方都不收卡。", ky: "Тоодо карта эч жерде кабыл алынбайт." } },
      { id: "offline", text: { ru: "Скачанные офлайн-карты", en: "Downloaded offline maps", zh: "下载好的离线地图", ky: "Жүктөлгөн офлайн карталар" } },
      { id: "copy", text: { ru: "Фото паспорта в телефоне", en: "A photo of your passport on your phone", zh: "手机里存护照照片", ky: "Телефондо паспорттун сүрөтү" } },
    ],
  },
];

/* ------------------------------------------------------------------ *
 * Деньги и связь
 * ------------------------------------------------------------------ */

/** Ориентир, не биржевой курс: обновляется вместе с сайтом. */
export const RATES: { code: string; label: string; som: number }[] = [
  { code: "USD", label: "$", som: 87.4 },
  { code: "EUR", label: "€", som: 94.8 },
  { code: "CNY", label: "¥", som: 12.1 },
  { code: "RUB", label: "₽", som: 1.05 },
  { code: "KZT", label: "₸", som: 0.17 },
];

export const RATES_ASOF: L = {
  ru: "Курс на декабрь 2025 года, для прикидки. Точный узнаете в обменнике — они на каждом углу и работают до вечера.",
  en: "Rates as of December 2025, for a rough idea. The exact one is at any exchange booth — they are on every corner and open till evening.",
  zh: "2025 年 12 月的参考汇率。准确汇率去兑换点看——街角都是，开到傍晚。",
  ky: "2025-жылдын декабрындагы курс, болжолдоо үчүн. Так курсту алмаштыруу бюросунан билесиз — алар ар бурчта, кечке чейин иштейт.",
};

export type MoneyTip = { title: L; text: L };

export const MONEY: MoneyTip[] = [
  {
    title: { ru: "Наличные решают всё", en: "Cash decides everything", zh: "现金最管用", ky: "Накталай акча баарын чечет" },
    text: {
      ru: "В Бишкеке и Караколе карта работает почти везде. За городом — нет. Снимите сомы в городе и везите их с собой: в юрте, на базаре и у водителя принимают только наличные.",
      en: "In Bishkek and Karakol a card works almost everywhere. Outside town it does not. Withdraw som in the city and carry it: a yurt, a bazaar and a driver all take cash only.",
      zh: "在比什凯克和卡拉科尔刷卡几乎处处可用，出了城就不行。在城里取好索姆带着：毡房、巴扎和司机都只收现金。",
      ky: "Бишкекте жана Каракол шаарында карта дээрлик бардык жерде иштейт. Шаардан тышкары — жок. Шаарда сом алып, өзүңүз менен алып жүрүңүз: боз үйдө, базарда жана айдоочуда накталай гана.",
    },
  },
  {
    title: { ru: "Сим-карта за 4 доллара", en: "A SIM card for four dollars", zh: "4 美元一张电话卡", ky: "4 долларга сим карта" },
    text: {
      ru: "В аэропорту и в любом торговом центре: Beeline, O! или MegaCom, нужен только паспорт. 20–30 ГБ стоят около 350 сомов. В горах связь ловит у O! чуть лучше.",
      en: "At the airport or in any shopping centre: Beeline, O! or MegaCom, you only need your passport. 20–30 GB costs about 350 som. In the mountains O! reaches a little further.",
      zh: "机场或任何商场都能买：Beeline、O! 或 MegaCom，只需护照。20–30 GB 约 350 索姆。山里 O! 的信号稍好一点。",
      ky: "Аэропортто жана каалаган соода борборунда: Beeline, O! же MegaCom, паспорт гана керек. 20–30 ГБ болжол менен 350 сом. Тоодо O! бир аз жакшыраак кармайт.",
    },
  },
  {
    title: { ru: "Чаевые не обязательны", en: "Tipping is not expected", zh: "不必给小费", ky: "Чайпул милдеттүү эмес" },
    text: {
      ru: "В семье за ночлег чаевых не ждут — это дом, а не отель. В городском кафе округлите счёт вверх, в ресторане оставьте 10 %. Водителю на многодневном маршруте принято дать 10–15 долларов в конце.",
      en: "A family hosting you expects no tip — it is a home, not a hotel. In a city café round the bill up, in a restaurant leave 10%. A driver on a multi-day route is usually given $10–15 at the end.",
      zh: "住在人家里不用给小费——那是家，不是酒店。城里咖啡馆凑整，餐厅给 10%。多日包车的司机通常在结束时给 10–15 美元。",
      ky: "Үй-бүлөдө түнөгөнүңүз үчүн чайпул күтүшпөйт — бул үй, мейманкана эмес. Шаардагы кафеде эсепти жогору тегеректеңиз, ресторанда 10 % калтырыңыз. Көп күндүк жолдо айдоочуга аягында 10–15 доллар берүү салт.",
    },
  },
  {
    title: { ru: "Виза чаще всего не нужна", en: "Most people need no visa", zh: "多数国家免签", ky: "Виза көбүнчө керек эмес" },
    text: {
      ru: "Гражданам более 60 стран — ЕС, Великобритании, США, Японии, Китая и всего СНГ — въезд без визы на 60 дней. Остальным оформляют электронную визу за несколько дней. Проверьте список на сайте МИД перед покупкой билета.",
      en: "Citizens of more than 60 countries — the EU, the UK, the US, Japan, China and all of the CIS — enter visa-free for 60 days. Others get an e-visa in a few days. Check the list on the foreign-ministry site before buying a ticket.",
      zh: "60 多个国家的公民——欧盟、英国、美国、日本、中国及独联体各国——可免签停留 60 天。其余可几天内办好电子签。买票前请在外交部网站核对名单。",
      ky: "60тан ашык өлкөнүн — ЕС, Улуу Британия, АКШ, Япония, Кытай жана бүт КМШнын — жарандары 60 күнгө визасыз кирет. Калгандарга бир нече күндө электрондук виза берилет. Билет алардан мурун ТИМдин сайтынан тизмени текшериңиз.",
    },
  },
  {
    title: { ru: "Вода и высота", en: "Water and altitude", zh: "水与高原", ky: "Суу жана бийиктик" },
    text: {
      ru: "Воду из-под крана в городе не пьют — берите бутилированную или кипятите. На 3000 м первый день голова может побаливать: пейте больше воды, не пейте алкоголь и не бегите в гору в первый же вечер.",
      en: "Tap water in town is not drunk — buy bottled or boil it. At 3000 m your head may ache on the first day: drink more water, skip the alcohol and do not run uphill the first evening.",
      zh: "城市自来水不直接喝——买瓶装水或煮沸。到 3000 米第一天可能头痛：多喝水、别喝酒、第一晚别急着爬山。",
      ky: "Шаарда крандын суусун ичишпейт — бөтөлкөдөгүнү алыңыз же кайнатыңыз. 3000 метрде биринчи күнү баш ооруш мүмкүн: суу көп ичиңиз, спирт ичпеңиз жана биринчи кечте тоого чуркабаңыз.",
    },
  },
];
