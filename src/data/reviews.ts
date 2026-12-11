// Отзывы гостей. ВНИМАНИЕ: в демо-версии это примеры, они помечены на сайте.
// После первых поездок их заменят настоящие отзывы.

import type { L } from "@/lib/i18n";

export type Review = { place: string; name: string; from: L; when: L; rating: number; text: L };

const m = (ru: string, en: string, zh: string): L => ({ ru, en, zh });

export const REVIEWS: Review[] = [
  { place: "sonkul-aseke", name: "Лена", from: m("Алматы", "Almaty", "阿拉木图"), when: m("июль", "July", "7月"), rating: 5,
    text: m("Проснулись от ржания лошадей, а за юртой — озеро. Апа накормила бешбармаком и научила делать боорсок.", "We woke to horses neighing and the lake right outside the yurt. Apa fed us beshbarmak and taught us to make boorsok.", "被马嘶声叫醒，毡房外就是湖。阿帕给我们做了别什巴尔马克，还教我们炸油馃子。") },
  { place: "sonkul-aseke", name: "Tom", from: m("Лондон", "London", "伦敦"), when: m("август", "August", "8月"), rating: 5,
    text: m("Честное описание помогло: знали, что связи нет и туалет на улице. Звёзды — лучшие в моей жизни.", "The honest description helped: we knew there was no signal and the toilet was outside. Best stars of my life.", "描述很诚实：我们事先知道没信号、厕所在外面。那是我这辈子见过最美的星空。") },
  { place: "tash-rabat", name: "Ming", from: m("Шанхай", "Shanghai", "上海"), when: m("июнь", "June", "6月"), rating: 5,
    text: m("Караван-сарай в двух шагах от юрты. Хозяин рассказал историю Шёлкового пути лучше любого гида.", "The caravanserai is steps from the yurt. Our host told the Silk Road story better than any guide.", "商队驿站就在毡房几步之外。主人讲丝绸之路的故事比任何导游都好。") },
  { place: "tash-rabat", name: "Айгерим", from: m("Бишкек", "Bishkek", "比什凯克"), when: m("сентябрь", "September", "9月"), rating: 4,
    text: m("Ночью холодно даже летом, но печку топили до утра. Возьмите тёплые носки.", "Cold at night even in summer, but the stove burned till morning. Bring warm socks.", "即使夏天夜里也冷，但炉子一直烧到天亮。记得带厚袜子。") },
  { place: "jety-oguz", name: "Anna", from: m("Мюнхен", "Munich", "慕尼黑"), when: m("июль", "July", "7月"), rating: 5,
    text: m("Красные скалы на закате и конная прогулка к водопаду. Бронь подтвердили за десять минут.", "Red cliffs at sunset and a horse ride to the waterfall. The booking was confirmed in ten minutes.", "日落时的红色岩壁，骑马去瀑布。十分钟就确认了预订。") },
  { place: "jety-oguz", name: "Даниил", from: m("Москва", "Moscow", "莫斯科"), when: m("август", "August", "8月"), rating: 5,
    text: m("Баня после трекинга — отдельная радость. Хозяева встретили в Караколе.", "The banya after trekking was a joy of its own. The hosts picked us up in Karakol.", "徒步后的桑拿是另一种享受。主人到卡拉科尔接了我们。") },
  { place: "karakol-archa", name: "Sophie", from: m("Париж", "Paris", "巴黎"), when: m("февраль", "February", "2月"), rating: 5,
    text: m("Зимой катались на лыжах, а вечером ели ашлян-фу. Уютно, как у бабушки.", "Skiing by day, ashlyan-fu in the evening. Cosy, like staying at grandma's.", "白天滑雪，晚上吃凉粉汤。温馨得像在外婆家。") },
  { place: "tamga", name: "Олжас", from: m("Астана", "Astana", "阿斯塔纳"), when: m("июль", "July", "7月"), rating: 4,
    text: m("Тихий пляж без толп, рядом горы. Дорога долгая, но трансфер от Конока выручил.", "A quiet beach without crowds, mountains close by. Long drive, but the Konok transfer saved us.", "安静的海滩，没有人群，山就在旁边。路程远，但康诺克的接送帮了大忙。") },
  { place: "chon-kemin", name: "Kenji", from: m("Токио", "Tokyo", "东京"), when: m("май", "May", "5月"), rating: 5,
    text: m("Всего два с половиной часа от Бишкека — и полная тишина. Рафтинг и кумыс от соседей.", "Only two and a half hours from Bishkek and complete silence. Rafting and kumys from the neighbours.", "离比什凯克只有两个半小时，却一片宁静。漂流，还喝到了邻居家的马奶酒。") },
  { place: "arslanbob", name: "Мадина", from: m("Ош", "Osh", "奥什"), when: m("октябрь", "October", "10月"), rating: 5,
    text: m("Приехали на сбор орехов — вся семья вышла в лес. Плов с грецким орехом не забуду.", "We came for the walnut harvest and the whole family went into the forest. I won't forget the walnut plov.", "我们赶上了采核桃，全家都进了林子。核桃抓饭让我难忘。") },
];

export const reviewsFor = (slug: string) => REVIEWS.filter((r) => r.place === slug);
export const ratingFor = (slug: string) => {
  const r = reviewsFor(slug);
  return r.length ? Math.round((r.reduce((a, x) => a + x.rating, 0) / r.length) * 10) / 10 : null;
};
