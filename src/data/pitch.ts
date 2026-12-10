// Цифры для питч-дека. Каждая — из открытого источника, ссылка рядом.
// Прогноз помечен как сценарий с названными допущениями, а не как факт.

export type Source = { label: string; url: string };

/** Число посетителей организаций туризма, млн человек (Нацстатком КР). */
export const VISITORS: { year: number; value: number | null }[] = [
  { year: 2017, value: 1.38 },
  { year: 2018, value: 1.40 },
  { year: 2019, value: null },   // в открытых публикациях не нашли
  { year: 2020, value: 0.46 },
  { year: 2021, value: 1.34 },
  { year: 2022, value: 1.97 },
  { year: 2023, value: 2.86 },
  { year: 2024, value: 3.66 },
  { year: 2025, value: 5.31 },
];

export const FACTS = {
  /** Рост турпотока за 2025 год к 2024-му. */
  growth2025: 45.2,
  /** Доход от иностранных посетителей, млрд долларов. */
  revenue2025: 1.098,
  revenue2024: 1.016,
  /** Доля туризма в ВВП, проценты (предварительная оценка Нацстаткома). */
  gdpShare2025: 3.8,
  gdpShare2024: 3.6,
  /** Цель правительства к 2030 году. */
  gdpTarget2030: 7,
  /** Сколько туристов 2025 года пришлось на Иссык-Куль, проценты. */
  issykShare: 49,
  /** Организованный сектор: гостиницы, санатории, турфирмы, млн человек. */
  organized2025: 3.57,
  /** Неорганизованный: гостевые дома, юрты, частное жильё, млн человек. */
  unorganized2025: 1.73,
  /** Пересечений границы иностранцами в 2025 году, млн. */
  borderCrossings2025: 10,
};

export const SOURCES: Record<string, Source> = {
  stat: { label: "Нацстатком КР", url: "https://stat.gov.kg/ru/opendata/category/2601/" },
  kabar: { label: "Кабар, по данным Нацстаткома", url: "https://en.kabar.kg/news/kyrgyzstans-tourist-flow-increases-by-45-in-2025/" },
  revenue: { label: "24.kg: доходы туризма за 2025 год", url: "https://24.kg/english/367618_Kyrgyzstans_tourism_sector_revenue_exceeds_1_billion_at_year-end_2025/" },
  share: { label: "Economist.kg: 5,3 млн и 3,8 % ВВП", url: "https://economist.kg/ekonomika/2026/10/19/turizm-5-3-mln-2025/" },
  target: { label: "Caspian Post: цель 7 % ВВП к 2030", url: "https://caspianpost.com/kyrgyzstan/kyrgyzstan-sets-ambitious-goal-to-raise-tourism-s-gdp-share-to-7-by-2030" },
  stat2018: { label: "Нацстатком: туризм в 2018 году", url: "https://stat.gov.kg/ru/news/turizm-v-2018-godu/" },
};

/**
 * Сценарий, а не прогноз.
 *
 * Считаем только то, что можно объяснить жюри вслух:
 * 1,73 млн человек уже ночуют в гостевых домах и юртах. Если удобная
 * витрина добавляет каждому одну ночь (поездку проще спланировать —
 * люди едут дальше Иссык-Куля), по среднему чеку ночёвки это даёт
 * деньги, которые остаются в сёлах.
 */
export const SCENARIO = {
  guests: 1.73,          // млн человек в неорганизованном секторе
  extraNights: 1,        // одна дополнительная ночь
  pricePerNight: 25,     // доллары, средняя цена ночи на нашем сайте
  get addedMillions() {
    return Math.round(this.guests * this.extraNights * this.pricePerNight);
  },
};
