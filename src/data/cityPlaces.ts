// Места в городах, которые стоит увидеть до или после поездки в горы.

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
];
