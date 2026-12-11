// Новые места: в городах и в горах, присланные командой.

import type { Story } from "./stories";

export const CITY_PLACES: Story[] = [
  {
    slug: "opera", kind: "place", art: "house",
    title: { ru: "Театр оперы и балета", en: "Opera and Ballet Theatre", zh: "歌剧芭蕾舞剧院" },
    lead: {
      ru: "Кыргызский национальный театр оперы и балета имени Абдыласа Малдыбаева — белое здание с колоннами и скульптурами на крыше в самом центре Бишкека. Внутри — красный бархат, золото и расписной потолок.",
      en: "The Abdylas Maldybaev Kyrgyz National Opera and Ballet Theatre — a white building with columns and rooftop sculptures in the very centre of Bishkek. Inside: red velvet, gold and a painted ceiling.",
      zh: "阿卜迪拉斯·马尔德巴耶夫吉尔吉斯国家歌剧芭蕾舞剧院——位于比什凯克市中心的白色柱廊建筑，屋顶立有雕塑。内部是红丝绒、金饰与彩绘穹顶。",
    },
    facts: [
      { k: { ru: "Где", en: "Where", zh: "位置" }, v: { ru: "Центр Бишкека", en: "Central Bishkek", zh: "比什凯克市中心" } },
      { k: { ru: "Здание", en: "Building", zh: "建筑" }, v: { ru: "1955 год", en: "1955", zh: "1955 年" } },
      { k: { ru: "Когда идти", en: "When to go", zh: "何时去" }, v: { ru: "Вечер перед дорогой в горы", en: "The evening before the mountains", zh: "进山前一晚" } },
    ],
    blocks: [
      {
        h: { ru: "Что смотреть", en: "What to see", zh: "看什么" },
        p: {
          ru: "В репертуаре классика мировой оперы и балета и кыргызские постановки — например, опера «Айчурек» по мотивам эпоса «Манас». Даже если не попадёте на спектакль, зайдите посмотреть на фасад и вечернюю подсветку.",
          en: "The repertoire mixes world classics of opera and ballet with Kyrgyz productions — such as the opera «Aichurek», based on the Manas epic. Even without a ticket, come for the façade and the evening lights.",
          zh: "剧目既有世界经典歌剧芭蕾，也有吉尔吉斯本土作品——如取材于《玛纳斯》史诗的歌剧《艾丘雷克》。即使不看演出，也值得来看看立面与夜间灯光。",
        },
      },
      {
        h: { ru: "Как совместить с поездкой", en: "How to fit it into a trip", zh: "如何安排进行程" },
        p: {
          ru: "Большинство гостей прилетают в Бишкек вечером или ночуют здесь перед дорогой на Иссык-Куль, Сон-Куль или в Нарын. Спектакль — хороший способ провести этот вечер. Билеты продают в кассе театра; цены заметно ниже европейских.",
          en: "Most guests land in Bishkek in the evening or stay a night before heading to Issyk-Kul, Son-Kul or Naryn. A performance is a fine way to spend that evening. Tickets are sold at the theatre box office, well below European prices.",
          zh: "多数客人傍晚抵达比什凯克，或在前往伊塞克湖、松湖、纳伦前在此住一晚。看一场演出是度过这个夜晚的好方式。票在剧院售票处购买，价格远低于欧洲。",
        },
      },
      {
        h: { ru: "Рядом", en: "Nearby", zh: "附近" },
        p: {
          ru: "В нескольких минутах пешком — площадь Ала-Тоо, Дубовый парк и Музей изобразительных искусств, где хранятся работы кыргызских мастеров по войлоку.",
          en: "A few minutes' walk away: Ala-Too Square, Oak Park and the Museum of Fine Arts, home to works by Kyrgyz felt masters.",
          zh: "步行几分钟即可到达阿拉套广场、橡树公园和造型艺术博物馆，后者收藏有吉尔吉斯毡艺大师的作品。",
        },
      },
    ],
  },
  {
    slug: "kel-suu", kind: "place", art: "lake",
    title: { ru: "Озеро Кёль-Суу", en: "Kel-Suu Lake", zh: "克尔苏湖" },
    lead: {
      ru: "Бирюзовое озеро на высоте около 3500 метров в долине Ак-Сай, зажатое между отвесными скалами. Одно из самых труднодоступных и красивых мест страны — и это не Сон-Куль, а совсем другое озеро.",
      en: "A turquoise lake at about 3,500 metres in the Ak-Sai valley, squeezed between sheer cliffs. One of the most remote and beautiful places in the country — and not Son-Kul, but a completely different lake.",
      zh: "位于阿克赛河谷、海拔约 3500 米的碧绿湖泊，夹在陡峭岩壁之间。全国最难抵达也最美的地方之一——它不是松湖，而是另一座湖。",
    },
    facts: [
      { k: { ru: "Высота", en: "Altitude", zh: "海拔" }, v: { ru: "около 3500 м", en: "about 3,500 m", zh: "约 3500 米" } },
      { k: { ru: "Длина", en: "Length", zh: "长度" }, v: { ru: "около 9 км", en: "about 9 km", zh: "约 9 公里" } },
      { k: { ru: "Нужен", en: "You need", zh: "需要" }, v: { ru: "Пограничный пропуск", en: "A border-zone permit", zh: "边境通行证" } },
    ],
    blocks: [
      {
        h: { ru: "Озеро, которое уходит", en: "A lake that comes and goes", zh: "会消失的湖" },
        p: {
          ru: "Кёль-Суу перегорожено оползнем и лежит в узкой расщелине между скалами, поэтому всё озеро с одного берега не увидеть. Уровень воды меняется: иногда озеро частично уходит под землю. Перед поездкой спросите у гида или хозяев лагеря, есть ли сейчас вода.",
          en: "Kel-Suu is dammed by a landslide and lies in a narrow cleft between cliffs, so you can't see all of it from one shore. The water level changes, and at times part of the lake drains underground. Before you go, ask your guide or camp hosts whether there is water right now.",
          zh: "克尔苏湖由山体滑坡堵塞而成，躺在岩壁间狭窄的裂谷中，从一处岸边无法看到全貌。水位会变化，有时部分湖水会渗入地下。出发前请向向导或营地主人确认湖里现在是否有水。",
        },
      },
      {
        h: { ru: "Как добраться", en: "How to get there", zh: "怎么去" },
        p: {
          ru: "Озеро в пограничной зоне, примерно в 20 км от границы с Китаем, — пропуск оформляют заранее. Путь идёт через Нарын в долину Ак-Сай; последние километры от юртового лагеря проходят пешком или верхом. Сотовой связи на подходе нет.",
          en: "The lake is in the border zone, about 20 km from China, so arrange a permit in advance. The way runs through Naryn into the Ak-Sai valley; the last kilometres from the yurt camp are on foot or on horseback. There is no mobile signal on the approach.",
          zh: "湖位于边境区，距中国边境约 20 公里，需提前办理通行证。路线经纳伦进入阿克赛河谷；从毡房营地出发的最后几公里需步行或骑马。沿途没有手机信号。",
        },
      },
      {
        h: { ru: "Когда ехать", en: "When to go", zh: "何时去" },
        p: {
          ru: "Лучшее время — середина лета и начало осени, когда дорогу не заметает снегом. Ночью на такой высоте холодно даже в июле: берите тёплые вещи и закладывайте на поездку минимум три дня.",
          en: "The best time is midsummer to early autumn, when snow doesn't block the road. At this altitude nights are cold even in July: bring warm clothes and allow at least three days for the trip.",
          zh: "最佳时间是盛夏至初秋，此时道路不会被雪封。在这个海拔，即使七月夜里也很冷：请带保暖衣物，行程至少留三天。",
        },
      },
    ],
  },
];
