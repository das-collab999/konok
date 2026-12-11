// Посольства в Бишкеке для туристов. Данные — только с официальных сайтов
// МИД и самих посольств (проверено в декабре 2026). Страны без проверенного
// источника не добавляем: неверный номер в беде хуже, чем никакого.

import type { L } from "@/lib/i18n";

export type Embassy = {
  code: string;
  country: L;
  address: string;
  phone: string;
  /** Номер для экстренной связи в нерабочее время, если посольство его даёт. */
  emergency?: string;
  /** Если экстренная связь только через онлайн-форму. */
  form?: string;
  web: string;
};

const m = (ru: string, en: string, zh: string): L => ({ ru, en, zh });

export const EMBASSIES: Embassy[] = [
  { code: "ru", country: m("Россия", "Russia", "俄罗斯"), address: "пр. Манаса, 55", phone: "+996 312 61 09 05", emergency: "+996 312 61 08 91", web: "https://kyrgyz.mid.ru" },
  { code: "kz", country: m("Казахстан", "Kazakhstan", "哈萨克斯坦"), address: "ул. Ч. Айтматова (Мира), 95А", phone: "+996 312 56 54 01", web: "https://www.gov.kz/memleket/entities/mfa-bishkek" },
  { code: "cn", country: m("Китай", "China", "中国"), address: "пр. Ч. Айтматова, 299/7", phone: "+996 312 59 74 81", emergency: "+996 312 59 74 83", web: "http://kg.china-embassy.gov.cn" },
  { code: "us", country: m("США", "USA", "美国"), address: "пр. Мира (Ч. Айтматова), 171", phone: "+996 312 59 70 00", emergency: "+996 312 59 77 33", web: "https://kg.usembassy.gov" },
  { code: "de", country: m("Германия", "Germany", "德国"), address: "бул. Эркиндик, 21, БЦ «Орион», 8 этаж", phone: "+996 312 62 71 00", web: "https://bischkek.diplo.de" },
  { code: "gb", country: m("Великобритания", "United Kingdom", "英国"), address: "бул. Эркиндик, 21, офис 404", phone: "", form: "https://www.contact.service.csd.fcdo.gov.uk/posts/kyrgyzstan/british-embassy-bishkek", web: "https://www.gov.uk/world/kyrgyzstan" },
  { code: "ch", country: m("Швейцария", "Switzerland", "瑞士"), address: "бул. Эркиндик, 21", phone: "+996 312 30 10 36", web: "https://www.eda.admin.ch/bishkek" },
  { code: "jp", country: m("Япония", "Japan", "日本"), address: "ул. Ташкентская, 35/1", phone: "+996 312 37 55 15", web: "https://www.kg.emb-japan.go.jp" },
  { code: "in", country: m("Индия", "India", "印度"), address: "ул. Махатмы Ганди, 100-А", phone: "+996 312 97 92 56", emergency: "+996 555 71 00 41", web: "https://www.indembbishkek.gov.in" },
];

export const embassyOf = (code?: string | null) => EMBASSIES.find((e) => e.code === code);
