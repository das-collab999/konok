"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { toSom, type Place } from "@/data/places";
import { useFavourites } from "@/lib/favourites";
import { EMERGENCY, MEALS, PACKING, TRANSPORT } from "@/data/guide";
import { pick, useLang } from "@/lib/i18n";
import { Cover, hasPlacePhoto, Icon, type IconName } from "@/components/ui";

import { PhotoSlot } from "@/components/PhotoSlot";
import { MEAL_PHOTO, STORY_PHOTO } from "@/data/photos";
import { getStory } from "@/data/stories";
import { Reveal } from "@/components/motion";
import { BookingCard } from "./BookingCard";
import { Reviews, Stars } from "@/components/Reviews";
import { ratingFor, reviewsFor } from "@/data/reviews";
import { useLivePlace } from "@/lib/demoStore";
import { Gallery } from "@/components/Gallery";
import { ChatWithHost } from "@/components/Chat";

export function PlaceView({ place: base }: { place: Place }) {
  const place = useLivePlace(base);
  const { lang, t } = useLang();
  const fav = useFavourites();
  const [copied, setCopied] = useState(false);
  const months = t.common.months.split(" ");

  const share = async () => {
    const url = window.location.href;
    const title = pick(place.title, lang);
    try {
      if (navigator.share) { await navigator.share({ title, url }); return; }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const facts: { k: string; v: string; icon: IconName }[] = [
    { k: t.place.fact.altitude, v: `${place.altitudeM} ${t.common.altitude}`, icon: "mount" },
    { k: t.place.fact.toilet, v: pick(place.toilet, lang), icon: "toilet" },
    { k: t.place.fact.wash, v: pick(place.wash, lang), icon: "shower" },
    { k: t.place.fact.signal, v: pick(place.net, lang), icon: place.hasSignal ? "signal" : "nosignal" },
    { k: t.place.fact.road, v: pick(place.roadType, lang), icon: place.carAccess === "car" ? "car" : "jeep" },
    { k: t.place.fact.heating, v: place.hasStove ? t.place.heatingYes : t.place.heatingNo, icon: "fire" },
    { k: t.place.fact.food, v: t.place.foodIncluded, icon: "food" },
    { k: t.place.fact.beds, v: place.type === "yurt" ? t.place.bedsYurt : t.place.bedsHouse, icon: "bed" },
  ];

  // Что подают именно здесь: горячее, завтрак и напиток.
  const table = [
    MEALS.find((m) => m.title.ru === (place.region === "jalal" ? "Плов" : "Бешбармак")),
    MEALS.find((m) => m.title.ru === "Шорпо"),
    MEALS.find((m) => m.title.ru === "Боорсок"),
    MEALS.find((m) => m.title.ru === (place.altitudeM > 2500 ? "Кумыс" : "Чай с горными травами")),
  ].filter(Boolean) as (typeof MEALS)[number][];

  // рассказ о месте, если он есть
  const STORY_BY_PLACE: Record<string, string> = {
    "sonkul-aseke": "son-kul",
    "tash-rabat": "tash-rabat",
    "jety-oguz": "jety-oguz",
    "arslanbob": "arslanbob",
    "tamga": "issyk-kul",
    "karakol-archa": "issyk-kul",
    "chon-kemin": "ala-archa",
  };
  const story = getStory(STORY_BY_PLACE[place.slug] ?? "");

  const ways = TRANSPORT.filter((w) =>
    place.carAccess === "4x4"
      ? ["Трансфер от Конок", "Аренда машины", "Верхом"].includes(w.title.ru)
      : ["Трансфер от Конок", "Маршрутка", "Общее такси", "Аренда машины"].includes(w.title.ru),
  );

  return (
    <div className="mx-auto max-w-[1220px] px-5 pb-10 pt-6 sm:px-10">
      <nav aria-label="breadcrumbs" className="flex items-center gap-2 text-[13px] text-fg-subtle">
        <Link href="/" className="inline-flex h-11 items-center text-fg-muted no-underline hover:text-fg">{t.nav.home}</Link>
        <span>·</span>
        <Link href="/stays/" className="inline-flex h-11 items-center text-fg-muted no-underline hover:text-fg">{t.nav.stays}</Link>
        <span>·</span>
        <span className="truncate">{pick(place.place, lang)}</span>
      </nav>

      {/* обложка места: фото во всю ширину, заголовок поверх, как главный экран NOMAD */}
      <div className="relative mt-2 overflow-hidden rounded-[24px] bg-ink-2 shadow-[0_24px_60px_rgba(46,5,10,.24)]">
        <Cover place={place} wide priority className="block aspect-[4/5] w-full object-cover object-[center_65%] sm:aspect-[2/1]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,.15)_45%,rgba(0,0,0,.72)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-9">
          <span className="eyebrow eyebrow-line m-0 !text-[#F8D98A]">{pick(place.place, lang)}</span>
          <h1 className="display m-0 mt-2.5 max-w-[18ch] text-[clamp(29px,3.9vw,50px)] leading-[1.04] text-white">{pick(place.title, lang)}</h1>
          <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/[.94] px-3 py-1.5 text-[12.5px] font-semibold text-ink-2">
            <Icon name="check" size={13} strokeWidth={2.6} className="text-teal" />{t.common.verifiedFull}
          </span>
        </div>
        {!hasPlacePhoto(place, true) && (
          <span className="absolute right-4 top-4 rounded-full bg-[rgba(58,6,11,.74)] px-4 py-2 text-[12px] font-semibold text-white">{t.place.photoSoon}</span>
        )}
      </div>

      {/* главные цифры */}
      <dl className="m-0 mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { icon: "pin" as const, k: t.home.where, v: pick(place.place, lang) },
          { icon: "mount" as const, k: t.place.fact.altitude, v: `${place.altitudeM} ${t.common.altitude}` },
          { icon: "coin" as const, k: t.common.perNight, v: `$${place.pricePerPersonUsd} ≈ ${toSom(place.pricePerPersonUsd)} ${t.common.som}` },
          { icon: "car" as const, k: t.common.fromBishkek, v: `${place.hoursFromBishkek} ${t.common.hours}` },
        ].map((x) => (
          <div key={x.k} className="rounded-[10px] surface p-3.5">
            <dt className="flex items-center gap-1.5 text-[12px] text-fg-muted"><Icon name={x.icon} size={13} strokeWidth={1.7} className="text-teal" />{x.k}</dt>
            <dd className="m-0 mt-1 text-[14.5px] font-semibold text-ink-2">{x.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button" onClick={() => fav.toggle(place.slug)} aria-pressed={fav.has(place.slug)}
          className="chip h-11 bg-paper px-5 text-[14px]"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill={fav.has(place.slug) ? "#C8102E" : "none"} stroke="#C8102E" strokeWidth="1.8">
            <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
          </svg>
          {t.common.favourite}
        </button>
        <button
          type="button" onClick={share}
          className="chip h-11 bg-paper px-5 text-[14px]"
        >
          <Icon name="arrow" size={15} strokeWidth={1.8} />
          {copied ? t.common.copied : t.common.share}
        </button>
        <ChatWithHost slug={place.slug} hostName={pick(place.host, lang)} />
      </div>

      {/* сезон: когда здесь принимают */}
      <div className="surface mt-7 p-5 sm:p-6">
        <span className="eyebrow">{t.common.season}</span>
        <ul className="m-0 mt-4 grid list-none grid-cols-6 gap-2 p-0 sm:grid-cols-12">
          {months.map((mo, i) => {
            const n = i + 1;
            const on = place.seasonFrom <= place.seasonTo
              ? n >= place.seasonFrom && n <= place.seasonTo
              : n >= place.seasonFrom || n <= place.seasonTo;
            return (
              <li key={mo} className={`rounded-[10px] py-2.5 text-center text-[12.5px] font-semibold ${on ? "bg-ink text-white" : "bg-cream-2 text-fg-subtle"}`}>
                {mo}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <Gallery id={place.slug} alt={pick(place.title, lang)} />
          <section className="surface p-6 sm:p-8">
            <span className="eyebrow">{t.place.story}</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(24px,2.5vw,30px)] text-ink-2">{pick(place.host, lang)}</h2>
            <p className="m-0 mt-3 max-w-[62ch] text-[16px] leading-relaxed text-fg-muted">{pick(place.story, lang)}</p>
          </section>

          <section className="surface p-6 sm:p-8">
            <span className="eyebrow">{t.place.facts}</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(24px,2.5vw,30px)] text-ink-2">{t.place.factsTitle}</h2>
            <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
              {facts.map((f) => (
                <li key={f.k} className="flex items-center gap-3.5 rounded-[10px] border-l-[3px] border-teal bg-cream px-4 py-3">
                  <Icon name={f.icon} size={20} strokeWidth={1.6} className="flex-none text-ink" />
                  <span className="min-w-0">
                    <span className="block text-[12px] font-bold uppercase tracking-[0.05em] text-teal">{f.k}</span>
                    <span className="block text-[15px] text-fg">{f.v}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface p-6 sm:p-8">
            <span className="eyebrow">{t.place.table}</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(24px,2.5vw,30px)] text-ink-2">{t.place.tableTitle}</h2>
            <p className="m-0 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-fg-muted">{t.place.tableSub}</p>
            <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
              {table.map((m) => (
                <li key={m.title.ru} className="flex flex-col gap-3 rounded-2xl border border-rule bg-cream p-4 min-[420px]:flex-row min-[420px]:gap-4">
                  {MEAL_PHOTO[m.title.ru] ? (
                    <PhotoSlot name={MEAL_PHOTO[m.title.ru]} alt={pick(m.title, lang)} sizes="120px" className="aspect-[3/2] w-[120px] flex-none overflow-hidden rounded-xl" />
                  ) : (
                    <span className="flex h-[80px] w-[120px] flex-none items-center justify-center rounded-xl bg-teal-soft text-ink"><Icon name="food" size={28} strokeWidth={1.5} /></span>
                  )}
                  <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="display m-0 text-[18px]">{pick(m.title, lang)}</h3>
                    {m.vegetarian && (
                      <span className="rounded-full border border-moss px-2.5 py-0.5 text-[12px] text-moss">
                        {m.note ? pick(m.note, lang) : t.guide.noMeat}
                      </span>
                    )}
                  </div>
                  <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-fg-muted">{pick(m.text, lang)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/guide/#food" className="mt-5 inline-flex h-11 items-center gap-2 text-[14px] font-semibold text-teal no-underline">
              {t.place.allFood} <Icon name="arrow" size={14} strokeWidth={1.8} />
            </Link>
          </section>

          <section className="surface p-6 sm:p-8">
            <span className="eyebrow">{t.place.road}</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(24px,2.5vw,30px)] text-ink-2">{t.place.roadTitle}</h2>
            <p className="m-0 mt-3 max-w-[62ch] text-[16px] leading-relaxed text-fg-muted">{pick(place.road, lang)}</p>

            <ul className="m-0 mt-6 grid list-none gap-3 p-0">
              {ways.map((w) => (
                <li key={w.title.ru} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-2xl border border-rule bg-cream p-4">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal-soft text-ink"><Icon name={w.title.ru === "Верхом" ? "horse" : w.title.ru === "Маршрутка" ? "jeep" : "car"} size={22} strokeWidth={1.6} /></span>
                  <div className="min-w-0 flex-1 basis-[220px]">
                    <div className="text-[16px] font-bold text-ink-2">{pick(w.title, lang)}</div>
                    <div className="mt-1 max-w-[52ch] text-[14px] leading-relaxed text-fg-muted">{pick(w.text, lang)}</div>
                  </div>
                  <div className="whitespace-nowrap text-[15px] font-bold text-accent">{pick(w.price, lang)}</div>
                </li>
              ))}
            </ul>
          </section>

          <section className="surface p-6 sm:p-8">
            <span className="eyebrow">{t.place.packing}</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(24px,2.5vw,30px)] text-ink-2">{t.place.packingTitle}</h2>
            <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-x-10 gap-y-0 p-0 sm:grid-cols-2">
              {PACKING.slice(0, 6).map((item) => (
                <li key={item.ru} className="flex items-start gap-3 border-b border-cream-2 py-3 text-[15px]">
                  <Icon name="check" size={16} strokeWidth={2} className="mt-1 flex-none text-teal" />
                  {pick(item, lang)}
                </li>
              ))}
            </ul>
          </section>

          {story && (
            <Reveal>
              <Link href={`/stories/${story.slug}/`} className="surface surface-hover flex flex-wrap items-center gap-6 p-5 text-fg no-underline">
                <PhotoSlot name={STORY_PHOTO[story.slug]} alt={pick(story.title, lang)} sizes="200px" className="aspect-[3/2] w-[140px] flex-none overflow-hidden rounded-2xl sm:w-[200px]" />
                <span className="min-w-0 flex-1 basis-[240px]">
                  <span className="eyebrow block">{t.common.aboutPlace}</span>
                  <span className="display mt-1.5 block text-[24px] text-ink-2">{pick(story.title, lang)}</span>
                  <span className="mt-2 block max-w-[52ch] text-[15px] leading-relaxed text-fg-muted">{pick(story.lead, lang)}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-[14px] font-semibold text-teal">
                    {t.common.readMore} →
                  </span>
                </span>
              </Link>
            </Reveal>
          )}

          {reviewsFor(place.slug).length > 0 && (
            <section className="surface p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="eyebrow">{t.common.reviews}</span>
                  <h2 className="display m-0 mt-2.5 text-[clamp(24px,2.5vw,30px)] text-ink-2">{t.common.reviewsTitle}</h2>
                </div>
                <span className="flex items-center gap-2 text-[15px] font-semibold text-ink-2">
                  <Stars value={ratingFor(place.slug) ?? 0} /> {ratingFor(place.slug)} · {reviewsFor(place.slug).length} {t.common.reviewsCount}
                </span>
              </div>
              <div className="mt-5 [&_ul]:lg:grid-cols-2"><Reviews items={reviewsFor(place.slug)} /></div>
            </section>
          )}

          <Reveal>
            <section className="pine-card p-6 sm:p-8">
              <span className="eyebrow eyebrow-light">{t.place.safety}</span>
              <h2 className="display m-0 mt-2.5 text-[27px] text-white">{t.place.safetyTitle}</h2>
              <p className="m-0 mt-3 max-w-[58ch] text-[15px] leading-relaxed text-white/80">
                {t.place.safetyText} {place.hasSignal ? "" : t.place.noSignal}
              </p>
              <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0">
                {EMERGENCY.slice(0, 4).map((c) => (
                  <li key={c.phone} className="rounded-[10px] border border-white/10 bg-[rgba(58,6,11,.55)] px-4 py-3">
                    <a href={`tel:${c.phone}`} className="display block text-[25px] leading-none text-mint no-underline">{c.phone}</a>
                    <span className="mt-1 block text-[12.5px] text-white/70">{pick(c.title, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <Suspense fallback={<div className="h-[560px] w-full bg-paper lg:w-[380px] lg:flex-none" />}>
          <BookingCard place={place} />
        </Suspense>
      </div>
    </div>
  );
}
