"use client";

import { go } from "@/lib/nav";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EXTRAS, calcTotal, toSom, type Place } from "@/data/places";
import { formatDate } from "@/lib/useBooking";
import { pick, useLang } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import { hitsBlocked, useAvailability, useLivePlace } from "@/lib/demoStore";
import { AvailBadge, availText } from "@/components/Availability";

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  const btn =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-rule bg-cream text-[17px] leading-none text-fg transition-colors hover:border-teal disabled:cursor-not-allowed disabled:opacity-35";
  return (
    <div className="flex items-center justify-between gap-3 border-b border-cream-2 py-3.5">
      <span className="text-[14px] text-fg-muted">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`${label} −`} className={btn} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <span className="min-w-7 text-center text-[18px] font-bold text-ink-2" aria-live="polite">{value}</span>
        <button type="button" aria-label={`${label} +`} className={btn} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

export function BookingCard({ place: base }: { place: Place }) {
  const place = useLivePlace(base);
  const sp = useSearchParams();
  const { lang, t } = useLang();

  const initGuests = Math.min(12, Math.max(1, parseInt(sp.get("g") ?? "", 10) || 2));
  const initDate = /^\d{4}-\d{2}-\d{2}$/.test(sp.get("d") ?? "") ? (sp.get("d") as string) : "";

  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(initGuests);
  const [date, setDate] = useState(initDate);
  const [today, setToday] = useState("");
  const [extras, setExtras] = useState<string[]>(place.carAccess === "4x4" ? ["transfer"] : []);

  useEffect(() => {
    const now = new Date();
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    setToday(iso(now));
    setDate((cur) => {
      if (cur) return cur;
      const soon = new Date(now);
      soon.setMonth(soon.getMonth() + 1);
      return iso(soon);
    });
  }, []);

  const { lines, total } = calcTotal(place, nights, guests, extras);
  const toggle = (id: string) => setExtras((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const lineLabel = (id: string) => {
    if (id === "base") return `$${place.pricePerPersonUsd} × ${nights} ${t.common.nights} × ${guests} ${t.common.guests}`;
    const e = EXTRAS.find((x) => x.id === id);
    return e ? pick(e.label, lang) : id;
  };

  const avail = useAvailability(base, date || undefined);
  const noRoom = !!avail && (avail.state === "full" || avail.state === "offseason" || avail.state === "closed");
  const tooMany = !!avail && !noRoom && guests > avail.left;
  const busy = !place.open || hitsBlocked(place.blocked, date, nights) || noRoom || tooMany;
  const en = lang === "en" || lang === "zh";
  const busyText = !place.open
    ? (en ? "The host isn't taking guests right now" : "Хозяин сейчас не принимает гостей")
    : noRoom && avail
      ? availText(avail, lang, false)
      : tooMany && avail
        ? (en ? `Only ${avail.left} places left — reduce guests` : `Осталось ${avail.left} мест — уменьшите число гостей`)
        : (en ? "These dates are taken — choose others" : "Эти даты заняты — выберите другие");

  const book = () => {
    if (busy) return;
    const q = new URLSearchParams({ n: String(nights), g: String(guests), d: date, x: extras.join(",") });
    go(`/place/${place.slug}/pay/?${q}`);
  };

  return (
    <aside id="book" className="w-full scroll-mt-20 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:w-[380px] lg:flex-none lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:thin]">
      <div className="panel p-6 sm:p-7">
        <div className="flex items-baseline gap-2 border-b border-rule pb-5">
          <span className="display text-[34px] leading-none text-ink-2">${place.pricePerPersonUsd}</span>
          <span className="text-[13px] text-fg-subtle">{t.place.withMeals}</span>
        </div>
        <div className="flex flex-col gap-1.5 border-b border-cream-2 py-3.5">
          <AvailBadge place={base} />
          {date && <AvailBadge place={base} date={date} />}
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-cream-2 py-3.5">
            <label htmlFor="b-date" className="text-[14px] text-fg-muted">{t.place.checkIn}</label>
            <input
              id="b-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)}
              className="h-11 border-0 bg-transparent p-0 text-right text-[15px] text-fg outline-none"
            />
          </div>
          <Stepper label={t.place.nightsLabel} value={nights} min={1} max={14} onChange={setNights} />
          <Stepper label={t.place.guestsLabel} value={guests} min={1} max={12} onChange={setGuests} />
        </div>

        <fieldset className="m-0 mt-6 border-0 p-0">
          <legend className="eyebrow mb-3">{t.place.extras}</legend>
          <div className="flex flex-col">
            {EXTRAS.map((x) => (
              <label key={x.id} className="flex cursor-pointer items-center gap-3 border-b border-cream-2 py-3">
                <input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggle(x.id)} className="h-5 w-5 accent-[#B0141F]" />
                <span className="flex-1 text-[14px]">{pick(x.label, lang)}</span>
                <span className="text-[13px] text-fg-muted">{x.per === "trip" ? `$${x.priceUsd}` : `$${x.priceUsd}/${t.common.guests}`}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-col gap-2 text-[14px] text-fg-muted">
          {lines.map((l) => (
            <div key={l.id} className="flex justify-between gap-3"><span>{lineLabel(l.id)}</span><span>${l.usd}</span></div>
          ))}
          <div className="mt-3 flex items-baseline justify-between border-t border-rule-strong pt-4 text-fg">
            <span className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-teal">{t.common.total}</span>
            <span className="text-right">
              <span className="display block text-[29px] leading-none text-ink-2">${total}</span>
              <span className="block text-[12px] text-fg-subtle">≈ {toSom(total)} {t.common.som}</span>
            </span>
          </div>
        </div>

        {busy && <p className="m-0 mt-5 rounded-[12px] bg-[#FCEFD2] px-4 py-3 text-[14px] font-semibold text-ink-2">{busyText}</p>}
        <button type="button" onClick={book} disabled={busy} className="pill pill-accent mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50">
          {t.place.book}
          <Icon name="arrow" size={15} strokeWidth={1.8} />
        </button>

        <p className="m-0 mt-4 text-center text-[13px] leading-relaxed text-fg-subtle">
          {date ? `${t.place.arrival}: ${formatDate(date, lang)}. ` : ""}{t.place.bookNote}
        </p>
      </div>

      {/* На телефоне кнопка брони всегда под рукой: страница длинная,
          и искать карточку внизу неудобно. */}
      <div className="fixed inset-x-0 bottom-[86px] z-40 flex items-center justify-between gap-4 border-t border-rule bg-cream/97 px-5 py-2.5 backdrop-blur lg:hidden">
        <span className="min-w-0">
          <span className="block text-[20px] font-bold leading-tight text-ink-2">${total}</span>
          <span className="block text-[12px] text-fg-subtle">
            {nights} {t.common.nights} · {guests} {t.common.guests}
          </span>
        </span>
        <button type="button" onClick={book} disabled={busy} className="pill pill-accent h-11 flex-none px-6 disabled:opacity-50">
          {t.place.book}
          <Icon name="arrow" size={15} strokeWidth={1.8} />
        </button>
      </div>
      <div className="h-28 lg:hidden" aria-hidden="true" />
    </aside>
  );
}
