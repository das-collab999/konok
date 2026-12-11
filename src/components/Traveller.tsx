"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { pick, useLang } from "@/lib/i18n";
import { EMBASSIES, embassyOf } from "@/data/embassies";
import { applyTravellerClass, readTraveller, saveTraveller, useTraveller } from "@/lib/traveller";

const tr = (lang: string, ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);

/** Выбор страны: посольства из списка + Кыргызстан + «другая страна». */
export function CountrySelect({ value, onChange, className = "" }: { value?: string; onChange: (v: string) => void; className?: string }) {
  const { lang } = useLang();
  return (
    <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={`field ${className}`}>
      <option value="" disabled>{tr(lang, "Выберите страну", "Choose a country")}</option>
      <option value="kg">{tr(lang, "Кыргызстан", "Kyrgyzstan")}</option>
      {EMBASSIES.map((e) => <option key={e.code} value={e.code}>{pick(e.country, lang)}</option>)}
      <option value="other">{tr(lang, "Другая страна", "Another country")}</option>
    </select>
  );
}

/** Один раз спрашиваем: откуда гость и впервые ли он в Кыргызстане. */
export function TravellerPrompt() {
  const { lang } = useLang();
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState<string | undefined>();
  const [first, setFirst] = useState<boolean | undefined>();

  useEffect(() => {
    applyTravellerClass();
    if (readTraveller().answered) return;
    if (path.startsWith("/login") || path.startsWith("/account") || path.startsWith("/place/")) return;
    const id = setTimeout(() => setOpen(true), 8000);
    return () => clearTimeout(id);
  }, [path]);

  if (!open) return null;
  const done = (skip = false) => {
    saveTraveller(skip ? { answered: true } : { answered: true, country, firstTime: first });
    setOpen(false);
  };
  const choice = (v: boolean, label: string) => (
    <button
      type="button"
      onClick={() => setFirst(v)}
      aria-pressed={first === v}
      className={`h-12 flex-1 cursor-pointer rounded-[14px] border text-[15px] font-semibold transition-colors ${first === v ? "border-[#C8102E] bg-[#C8102E] text-white" : "border-rule bg-paper text-fg hover:border-[#C8102E]"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] flex justify-center p-3 pb-[calc(100px+env(safe-area-inset-bottom))] lg:pb-6" role="dialog" aria-label={tr(lang, "Пара вопросов", "A couple of questions")}>
      <div className="notranslate w-full max-w-[440px] rounded-[22px] border border-rule bg-paper p-5 shadow-[0_24px_60px_rgba(46,5,10,.28)]">
        <div className="flex items-start justify-between gap-3">
          <strong className="display text-[18px] leading-tight text-ink-2">{tr(lang, "Два вопроса, чтобы помочь в дороге", "Two questions to help you on the road")}</strong>
          <button type="button" onClick={() => done(true)} aria-label={tr(lang, "Закрыть", "Close")} className="h-8 w-8 flex-none cursor-pointer rounded-full border-0 bg-cream-2 text-[18px] text-fg">×</button>
        </div>
        <label className="mt-4 grid gap-1.5 text-[14px] font-semibold">
          {tr(lang, "Откуда вы? — покажем ваше посольство в Бишкеке", "Where are you from? — we'll show your embassy in Bishkek")}
          <CountrySelect value={country} onChange={setCountry} />
        </label>
        <p className="m-0 mt-4 text-[14px] font-semibold">{tr(lang, "Вы впервые в Кыргызстане?", "Is this your first time in Kyrgyzstan?")}</p>
        <div className="mt-2 flex gap-2">
          {choice(true, tr(lang, "Да, впервые", "Yes, first time"))}
          {choice(false, tr(lang, "Уже бывал(а)", "Been before"))}
        </div>
        <button type="button" onClick={() => done()} disabled={!country && first === undefined} className="pill pill-accent mt-4 h-12 w-full cursor-pointer disabled:opacity-50">
          {tr(lang, "Готово", "Done")}
        </button>
        <p className="m-0 mt-2 text-center text-[12.5px] text-fg-subtle">{tr(lang, "Ответы хранятся только на вашем телефоне. Изменить можно в путеводителе.", "Answers stay on your phone. Change them in the guide.")}</p>
      </div>
    </div>
  );
}

/** Посольство вашей страны: адрес, звонок, экстренный номер. */
export function EmbassyCard({ dark = false }: { dark?: boolean }) {
  const { lang } = useLang();
  const t = useTraveller();
  const e = embassyOf(t.country);
  const sub = dark ? "text-white/70" : "text-fg-muted";
  const call = (n: string, label: string, gold = false) => (
    <a href={`tel:${n.replace(/\s/g, "")}`} className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold no-underline ${gold ? "bg-[#F2B01E] text-[#3A0A10]" : dark ? "bg-white/10 text-white" : "bg-cream-2 text-ink-2"}`}>
      ☎ {label} {n}
    </a>
  );
  return (
    <div className={`grid gap-3 rounded-[18px] p-4 ${dark ? "border border-white/12 bg-white/[.05]" : "border border-rule bg-paper"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className={`text-[15.5px] ${dark ? "text-white" : "text-ink-2"}`}>{tr(lang, "Посольство вашей страны", "Your country's embassy")}</strong>
        <CountrySelect value={t.country} onChange={(v) => saveTraveller({ country: v, answered: true })} className={`h-10 w-auto py-0 text-[14px] ${dark ? "!border-white/20 !bg-white/10 !text-white" : ""}`} />
      </div>
      {e ? (
        <>
          <p className={`m-0 text-[14px] ${sub}`}>{pick(e.country, lang)} · {tr(lang, "Бишкек", "Bishkek")}, {e.address}</p>
          <div className="flex flex-wrap gap-2">
            {e.phone && call(e.phone, tr(lang, "Посольство", "Embassy"))}
            {e.emergency && call(e.emergency, tr(lang, "Экстренно", "Emergency"), true)}
            {e.form && <a href={e.form} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-full bg-[#F2B01E] px-4 text-[14px] font-semibold text-[#3A0A10] no-underline">{tr(lang, "Экстренная связь — онлайн-форма", "Emergency contact form")}</a>}
            <a href={e.web} target="_blank" rel="noreferrer" className={`inline-flex h-10 items-center px-2 text-[13.5px] font-semibold ${dark ? "text-[#F9C80E]" : "text-teal"}`}>{tr(lang, "Сайт посольства", "Embassy website")} →</a>
          </div>
        </>
      ) : t.country === "kg" ? (
        <p className={`m-0 text-[14px] ${sub}`}>{tr(lang, "Вы дома — звоните 112.", "You're at home — call 112.")}</p>
      ) : t.country === "other" ? (
        <p className={`m-0 text-[14px] ${sub}`}>{tr(lang, "Контакты посольства или консульства вашей страны — на сайте вашего МИД. Граждане ЕС могут обратиться в посольство любой страны ЕС.", "Find your embassy or consulate on your foreign ministry's website. EU citizens can turn to the embassy of any EU country.")}</p>
      ) : (
        <p className={`m-0 text-[14px] ${sub}`}>{tr(lang, "Выберите страну — покажем адрес и телефоны посольства в Бишкеке.", "Pick your country to see the embassy's address and phones in Bishkek.")}</p>
      )}
    </div>
  );
}

/** Переключатель «Я уже бывал(а) в Кыргызстане» — для путеводителя. */
export function FirstTimeToggle() {
  const { lang } = useLang();
  const t = useTraveller();
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-rule bg-paper px-4 py-2.5 text-[14px] font-semibold text-ink-2">
      <input type="checkbox" checked={t.firstTime === false} onChange={(e) => saveTraveller({ firstTime: !e.target.checked, answered: true })} className="h-5 w-5 accent-[#C8102E]" />
      {tr(lang, "Я уже бывал(а) в Кыргызстане — скрыть советы для новичков", "I've been to Kyrgyzstan — hide first-timer tips")}
    </label>
  );
}
