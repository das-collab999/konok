"use client";

import { useLang } from "@/lib/i18n";
import { useAvailability, type Avail } from "@/lib/demoStore";

const MONTHS_RU = ["январе", "феврале", "марте", "апреле", "мае", "июне", "июле", "августе", "сентябре", "октябре", "ноябре", "декабре"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function availText(a: Avail, lang: string, today: boolean) {
  const en = lang === "en" || lang === "zh";
  const when = today ? (en ? "today" : "сегодня") : en ? "on these dates" : "на эти даты";
  switch (a.state) {
    case "free": return en ? `Free ${when} · ${a.left} places` : `Свободно ${when} · ${a.left} мест`;
    case "few": return en ? `Only ${a.left} left ${when}` : `Осталось ${a.left} ${a.left === 1 ? "место" : a.left < 5 ? "места" : "мест"} ${when}`;
    case "full": return en ? `Fully booked ${when}` : `Всё занято ${when}`;
    case "closed": return en ? `Host not taking guests ${when}` : `Хозяин не принимает ${when}`;
    case "offseason": return en ? `Off season · opens in ${MONTHS_EN[(a.opens ?? 1) - 1]}` : `Не сезон · откроется в ${MONTHS_RU[(a.opens ?? 1) - 1]}`;
  }
}

const DOT: Record<Avail["state"], string> = {
  free: "bg-[#2F9E57]", few: "bg-[#F2B01E]", full: "bg-[#C8102E]", closed: "bg-[#8F7C78]", offseason: "bg-[#8F7C78]",
};

/** Метка «свободно / мало мест / занято» для карточки и страницы места. */
export function AvailBadge({ place, date, className = "", onPhoto = false }: { place: { slug: string; seasonFrom: number; seasonTo: number }; date?: string; className?: string; onPhoto?: boolean }) {
  const { lang } = useLang();
  const a = useAvailability(place, date);
  if (!a) return null;
  return (
    <span className={`inline-flex items-center gap-2 rounded-full text-[12.5px] font-semibold ${onPhoto ? "bg-white/[.94] px-3 py-1.5 text-ink-2" : "text-fg"} ${className}`}>
      <span className={`h-2.5 w-2.5 flex-none rounded-full ${DOT[a.state]} ${a.state === "free" || a.state === "few" ? "animate-pulse" : ""}`} />
      {availText(a, lang, !date)}
    </span>
  );
}
