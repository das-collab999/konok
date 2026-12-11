"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { KonokLogo } from "@/components/ethno";

export function AboutClient() {
  const { lang } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);

  const why = [
    { n: "01", t: tx("Гость доехал до села", "A guest reaches the village"), d: tx("Деньги приходят туда, где их меньше всего", "Money arrives where it's needed most") },
    { n: "02", t: tx("Работа рядом с домом", "Work close to home"), d: tx("Еда, трансфер, войлок, лошади — молодёжи не нужно уезжать", "Food, transfers, felt, horses — young people can stay") },
    { n: "03", t: tx("Растёт вся страна", "The whole country grows"), d: tx("Доходы сёл — это ВВП, налоги, дороги и школы", "Village income means GDP, taxes, roads and schools") },
  ];
  const app = [
    { t: tx("Турист не находит юрту", "Travellers can't find yurts"), d: tx("Номера в WhatsApp, цена «по договорённости», неясно с туалетом и связью", "WhatsApp numbers, prices «on request», no idea about toilets or signal") },
    { t: tx("Семья не находит гостей", "Families can't find guests"), d: tx("Нет сайта, английского и оплаты картой — гости идут через посредников", "No website, no English, no card payments — guests come via middlemen") },
    { t: tx("Конок соединяет их", "Konok connects them"), d: tx("Честное описание, бронь за две минуты, 88% денег — семье", "Honest listings, booking in two minutes, 88% of the money to the family") },
  ];

  return (
    <>
      <PageHead eyebrow={tx("О нас", "About us")} title={tx("Конок келсе — кут келет", "Konok kelse — kut kelet")} sub={tx("Когда приходит гость, приходит счастье. Отсюда и наше имя: «конок» — по-кыргызски «гость».", "When a guest comes, happiness comes. That's our name: «konok» means «guest» in Kyrgyz.")} />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-[1220px] items-center gap-8 px-5 sm:px-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="eyebrow">{tx("Зачем мы это делаем", "Why we do this")}</span>
            <h2 className="display m-0 mt-3 text-[clamp(26px,3vw,38px)] text-ink-2">{tx("Сильная страна начинается с дома, где ждут гостя", "A strong country starts with a home that welcomes guests")}</h2>
            <p className="m-0 mt-4 max-w-[52ch] text-[16.5px] leading-relaxed text-fg-muted">
              {tx("Туристов в Кыргызстане всё больше, но до сёл доходит малая часть денег. Мы хотим, чтобы рост страны чувствовали люди, а не только цифры в отчётах.", "Kyrgyzstan gets more visitors every year, yet little money reaches the villages. We want people to feel the country's growth, not just the statistics.")}
            </p>
          </div>
          <Photo name="kn-boz-uy-1" alt={tx("Юрта изнутри", "Inside a yurt")} sizes="(max-width: 1024px) 100vw, 560px" className="block aspect-[4/3] w-full rounded-[24px] object-cover" />
        </div>
      </section>

      <section className="border-y border-rule bg-cream-2 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
          <span className="eyebrow">{tx("Почему туризм", "Why tourism")}</span>
          <ol className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
            {why.map((w) => (
              <li key={w.n} className="surface p-6">
                <span className="font-display text-[30px] font-semibold text-[#C8102E]">{w.n}</span>
                <h3 className="display m-0 mt-2 text-[19px] text-ink-2">{w.t}</h3>
                <p className="m-0 mt-2 text-[15px] leading-relaxed text-fg-muted">{w.d}</p>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-6 max-w-[60ch] text-[16px] font-semibold text-ink-2">{tx("Туризм не нужно строить: горы, юрты и гостеприимство у нас уже есть. Не хватает только моста между гостем и хозяином.", "Tourism doesn't need building: we already have the mountains, yurts and hospitality. What's missing is a bridge between guest and host.")}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
          <span className="eyebrow">{tx("Зачем приложение", "Why an app")}</span>
          <ul className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
            {app.map((a, i) => (
              <li key={a.t} className={`rounded-[20px] p-6 ${i === 2 ? "bg-[#C8102E] text-white" : "surface"}`}>
                <h3 className={`display m-0 text-[19px] ${i === 2 ? "text-white" : "text-ink-2"}`}>{a.t}</h3>
                <p className={`m-0 mt-2 text-[15px] leading-relaxed ${i === 2 ? "text-white/85" : "text-fg-muted"}`}>{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pine-band py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-[1220px] flex-col items-start gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div className="flex items-center gap-4">
            <KonokLogo id="about-logo" size={56} spin />
            <div>
              <p className="display m-0 text-[22px] text-white">{tx("Команда из Бишкека", "A team from Bishkek")}</p>
              <p className="m-0 mt-1 text-[15px] text-white/75">{tx("Делаем Конок для гостей и для своих сёл.", "Building Konok for guests and for our villages.")}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/travel/" className="pill pill-accent">{tx("Начать путешествие", "Start travelling")}</Link>
            <Link href="/hosts/" className="pill pill-light">{tx("Я хозяин юрты", "I'm a yurt host")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
