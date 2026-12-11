"use client";

import Link from "next/link";
import { toSom, type Place } from "@/data/places";
import { useFavourites } from "@/lib/favourites";
import { pick, useLang, type L } from "@/lib/i18n";
import { Cover, Icon, type IconName } from "./ui";
import { ratingFor } from "@/data/reviews";
import { useLivePlace } from "@/lib/demoStore";

export function placeChips(p: Place): { key: string; label: L; icon: IconName }[] {
  const chips: { key: string; label: L; icon: IconName }[] = [];
  if (p.hasStove) chips.push({ key: "stove", label: { ru: "Печка", en: "Stove", zh: "炉子" }, icon: "fire" });
  if (p.hasBath) chips.push({ key: "bath", label: { ru: "Баня", en: "Banya", zh: "蒸浴" }, icon: "bath" });
  chips.push(
    p.hasSignal
      ? { key: "signal", label: { ru: "Связь", en: "Signal", zh: "有信号" }, icon: "signal" }
      : { key: "nosignal", label: { ru: "Без связи", en: "No signal", zh: "无信号" }, icon: "nosignal" },
  );
  chips.push(
    p.carAccess === "car"
      ? { key: "car", label: { ru: "Легковая", en: "Any car", zh: "轿车可达" }, icon: "car" }
      : { key: "jeep", label: { ru: "4×4", en: "4×4", zh: "需越野车" }, icon: "jeep" },
  );
  return chips;
}

export function PlaceCard({ place: base, query = "" }: { place: Place; query?: string }) {
  const place = useLivePlace(base);
  const { lang, t } = useLang();
  const fav = useFavourites();
  const href = `/place/${place.slug}/${query ? `?${query}` : ""}`;

  if (place.hidden) return null;

  return (
    <article className="card surface surface-hover group relative flex h-full flex-col overflow-hidden">
      <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-cream-2 no-underline">
        <Cover place={place} className="zoom block h-full w-full object-cover" />
        <span className="pointer-events-none absolute left-3 right-14 top-3 flex justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[.94] px-[11px] py-[5px] text-[12px] font-semibold text-ink-2">
            <Icon name="check" size={12} strokeWidth={2.6} className="text-teal" />
            {t.common.verified}
          </span>
        </span>
        {ratingFor(place.slug) && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/[.94] px-[10px] py-[5px] text-[12px] font-bold text-ink-2">
            <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="#E3A010" /></svg>
            {ratingFor(place.slug)}
          </span>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-[rgba(58,6,11,.74)] px-[11px] py-[5px] text-[12px] font-semibold text-white backdrop-blur-[8px]">
          {place.altitudeM} {t.common.altitude}
        </span>
      </Link>

      <button
        type="button"
        onClick={() => fav.toggle(place.slug)}
        aria-pressed={fav.has(place.slug)}
        aria-label={t.common.favourite}
        title={t.common.favourite}
        className="absolute right-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/[.94] shadow-[0_4px_16px_rgba(94,10,18,.12)] transition-transform hover:scale-105"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"
          fill={fav.has(place.slug) ? "#C8102E" : "none"} stroke="#C8102E" strokeWidth="1.9">
          <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
        </svg>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-teal">{pick(place.place, lang)}</span>

        <h3 className="display m-0 mt-1 text-[21px] leading-[1.15]">
          <Link href={href} className="text-fg no-underline transition-colors hover:text-teal">
            {pick(place.title, lang)}
          </Link>
        </h3>

        <p className="m-0 mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-fg-muted">{pick(place.short, lang)}</p>

        <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-4 gap-y-2 border-y border-rule p-0 py-3 text-[13px]">
          {placeChips(place).map((c) => (
            <li key={c.key} className="flex items-center gap-1.5 text-fg-muted">
              <Icon name={c.icon} size={14} strokeWidth={1.7} className="text-ink" />
              {pick(c.label, lang)}
            </li>
          ))}
          <li className="flex items-center gap-1.5 text-fg-muted">
            <Icon name="car" size={14} strokeWidth={1.7} className="text-ink" />
            <strong className="text-ink">{place.hoursFromBishkek}</strong> {t.common.hours}
          </li>
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <div className="leading-none">
            <span className="text-[20px] font-bold text-ink-2">${place.pricePerPersonUsd}</span>
            <span className="ml-1.5 text-[13px] text-fg-muted">{t.common.perNight}</span>
            <span className="mt-1.5 block text-[12px] text-fg-subtle">≈ {toSom(place.pricePerPersonUsd)} {t.common.som}</span>
          </div>
          <Link href={href} className="pill pill-solid h-10 px-5 text-[14px]">
            {t.common.view}
            <Icon name="arrow" size={14} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </article>
  );
}
