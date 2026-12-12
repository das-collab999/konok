"use client";

import { go } from "@/lib/nav";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loginDemo } from "@/lib/auth";
import { PLACES } from "@/data/places";
import { pick } from "@/lib/i18n";
import type { User } from "@/lib/auth";
import { listUsers } from "@/lib/auth";
import { COMMISSION, allBookings, edits, saveEdit, setStatus, tickets, useStore, usd } from "@/lib/demoStore";
import { REVIEWS } from "@/data/reviews";
import { Stars } from "@/components/Reviews";
import { ChatInbox } from "@/components/Chat";
import { AvailBadge } from "@/components/Availability";
import { SosStatus } from "@/components/SosStatus";
import { LastPoints } from "@/components/Track";
import { Block, BookingRow, Empty, Stat, btnDark, btnGhost, btnGold, useTx } from "./parts";

export function HostPanel({ me }: { me: User }) {
  const { lang, tx } = useTx();
  const tick = useStore();
  const mySlugs = me.places ?? [];
  const [slug, setSlug] = useState(mySlugs[0] ?? "");
  const [curator, setCurator] = useState<User | null>(null);
  const place = PLACES.find((p) => p.slug === slug);
  const e = edits()[slug] ?? {};
  const [price, setPrice] = useState<number>(0);
  const [day, setDay] = useState("");
  const [saved, setSaved] = useState(false);
  const [accepted, setAccepted] = useState("");
  // открыть место из ссылки (?place=…) или то, где есть новая бронь
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("place");
    const withNew = allBookings().find((b) => b.status === "new" && mySlugs.includes(b.slug))?.slug;
    const pick_ = [fromUrl, withNew].find((x) => x && mySlugs.includes(x));
    if (pick_) setSlug(pick_);
    if (fromUrl) setTimeout(() => document.getElementById("host-bookings")?.scrollIntoView({ behavior: "smooth", block: "start" }), 400);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const basePrice = place?.pricePerPersonUsd ?? 0;
  const editPrice = e.price;
  useEffect(() => { setPrice(editPrice ?? basePrice); }, [slug, tick, editPrice, basePrice]);
  useEffect(() => { listUsers().then((u) => setCurator(u.find((x) => x.role === "curator" && x.families?.includes(slug)) ?? null)); }, [slug, tick]);

  if (!place) {
    return (
      <Block title={tx("Ваше место", "Your place")}>
        <Empty>{tx("Ваше место ещё не добавлено. Куратор позвонит, приедет, сфотографирует юрту и добавит её на сайт.", "Your place isn't listed yet. A curator will call, visit, take photos and add it to the site.")}</Empty>
      </Block>
    );
  }

  const list = allBookings().filter((b) => b.slug === slug);
  const fresh = list.filter((b) => b.status === "new");
  const earned = list.filter((b) => b.status === "done" || b.status === "confirmed").reduce((s, b) => s + b.total * (1 - COMMISSION), 0);
  const reviews = REVIEWS.filter((r) => r.place === slug);
  const blocked = e.blocked ?? [];
  const open = e.open ?? true;

  // SOS от гостей любого из мест хозяина: хозяин ближе всех и знает местность
  const alarms = tick >= 0 ? tickets().filter((t) => t.sos && t.status !== "closed" && t.slug && mySlugs.includes(t.slug)) : [];

  return (
    <div className="grid gap-6">
      {alarms.map((a) => {
        const pl = PLACES.find((p) => p.slug === a.slug);
        const has = a.sos?.lat != null && a.sos?.lng != null;
        const lat = has ? a.sos!.lat! : pl?.lat;
        const lng = has ? a.sos!.lng! : pl?.lng;
        return (
          <section key={a.id} className="rounded-[20px] border-2 border-[#D7261E] bg-[#FBE3E1] p-4 text-[#8A1A14] sm:p-5">
            <p className="m-0 text-[17px] font-extrabold">SOS · {a.userName} · {pl ? pick(pl.title, lang) : ""}</p>
            <p className="m-0 mt-1 text-[14.5px] leading-relaxed">
              {tx("Ваш гость нажал SOS", "Your guest pressed SOS")} · {a.sos?.at}.{" "}
              {has
                ? tx("Координаты с телефона гостя:", "Coordinates from the guest's phone:")
                : tx("Телефон не передал координаты. Последнее известное место — ваше место по брони:", "No GPS from the phone. Last known place is your place from the booking:")}{" "}
              {lat != null && lng != null && (
                <a href={`https://maps.google.com/?q=${lat},${lng}`} target="_blank" rel="noreferrer" className="font-bold text-[#8A1A14] underline">
                  {tx("открыть на карте", "open on map")} ({lat.toFixed(4)}, {lng.toFixed(4)}{has && a.sos?.acc ? `, ±${a.sos.acc} м` : ""})
                </a>
              )}
            </p>
            {a.messages[0]?.text && <p className="m-0 mt-1.5 text-[14px] text-[#8A1A14]/80">«{a.messages[0].text}»</p>}
            <div className="mt-3"><SosStatus ticket={a} canAck by={`${me.name} (${tx("хозяин", "host")})`} /></div>
            <div className="mt-3 flex flex-wrap gap-2">
              {a.sos?.phone && <a href={`tel:${a.sos.phone.replace(/\s/g, "")}`} className="rounded-full bg-[#D7261E] px-5 py-2.5 text-[14.5px] font-bold text-white no-underline">{tx("Позвонить гостю", "Call the guest")} {a.sos.phone}</a>}
              <a href="tel:112" className="rounded-full border-2 border-[#D7261E] px-5 py-2 text-[14.5px] font-bold text-[#8A1A14] no-underline">{tx("Позвонить 112", "Call 112")}</a>
            </div>
            <p className="m-0 mt-2 text-[13px] text-[#8A1A14]/75">{tx("Куратор тоже получил сигнал. Если знаете, куда пошёл гость, — сообщите куратору и спасателям.", "The curator got the alert too. If you know where the guest went, tell the curator and rescuers.")}</p>
          </section>
        );
      })}
      <LastPoints slugs={mySlugs} />
      {mySlugs.length > 1 && (
        <select value={slug} onChange={(ev) => setSlug(ev.target.value)} className="field max-w-md">
          {mySlugs.map((s) => <option key={s} value={s}>{pick(PLACES.find((p) => p.slug === s)!.title, lang)}</option>)}
        </select>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label={tx("Новые брони", "New bookings")} value={fresh.length} gold />
        <Stat label={tx("Всего броней", "All bookings")} value={list.length} />
        <Stat label={tx("Ваш доход (88%)", "Your income (88%)")} value={usd(earned)} />
        <Stat label={tx("Рейтинг", "Rating")} value={reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "—"} />
      </div>

      <div className="surface flex flex-wrap items-center gap-3 px-5 py-4">
        <strong className="text-[15px] text-ink-2">{tx("Сейчас у вас:", "Right now:")}</strong>
        <AvailBadge place={place} />
      </div>

      <div id="host-bookings" className="scroll-mt-24" />
      {accepted && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#2E7D4F]/30 bg-[#E9F6EE] px-5 py-4">
          <strong className="text-[15px] text-[#1F5A38]">{tx(`Бронь ${accepted} подтверждена. Турист уже видит это у себя.`, `Booking ${accepted} confirmed. The guest already sees it.`)}</strong>
          <button type="button" onClick={async () => { await loginDemo("guest"); go("/bookings/"); }} className={btnDark}>{tx("Демо: посмотреть как турист", "Demo: view as the guest")}</button>
        </div>
      )}

      <Block title={tx("Брони", "Bookings")} right={<Link href={`/place/${slug}/`} className={btnGhost}>{tx("Моё место на сайте", "My place on the site")}</Link>}>
        {list.length ? (
          <ul className="m-0 grid list-none gap-3 p-0">
            {list.map((b) => (
              <BookingRow
                key={b.code}
                b={b}
                actions={
                  b.status === "new" ? (
                    <>
                      <button type="button" onClick={() => { setStatus(b.code, "confirmed"); setAccepted(b.code); }} className={btnGold}>Кабыл алам</button>
                      <button type="button" onClick={() => setStatus(b.code, "declined")} className={btnGhost}>Жок</button>
                    </>
                  ) : b.status === "confirmed" ? (
                    <button type="button" onClick={() => setStatus(b.code, "done")} className={btnGhost}>{tx("Гости уехали", "Guests left")}</button>
                  ) : undefined
                }
              />
            ))}
          </ul>
        ) : <Empty>{tx("Броней пока нет.", "No bookings yet.")}</Empty>}
      </Block>

      <Block title={tx("Сообщения гостей", "Guest messages")}>
        <ChatInbox me={me} side="host" slugs={mySlugs} />
      </Block>

      <div className="grid gap-6 lg:grid-cols-2">
        <Block title={tx("Цена и приём гостей", "Price and availability")}>
          <div className="grid gap-4">
            <label className="flex items-center justify-between gap-4 rounded-[14px] bg-cream-2 px-4 py-3">
              <span className="text-[15px] font-semibold">{tx("Принимаю гостей", "Taking guests")}</span>
              <input type="checkbox" checked={open} onChange={(ev) => saveEdit(slug, { open: ev.target.checked })} className="h-6 w-6 accent-[#B0141F]" />
            </label>
            <label className="grid gap-1.5 text-[14px] font-semibold">
              {tx("Цена за человека в ночь, $ (с ужином и завтраком)", "Price per person per night, $ (dinner and breakfast)")}
              <div className="flex gap-2">
                <input type="number" min={5} max={300} value={price || ""} onChange={(ev) => setPrice(Number(ev.target.value))} className="field flex-1" />
                <button type="button" onClick={() => { saveEdit(slug, { price }); setSaved(true); setTimeout(() => setSaved(false), 2000); }} className={btnDark}>{tx("Сохранить", "Save")}</button>
              </div>
              {saved && <span className="text-[13px] text-[#2F7D4A]">{tx("Цена обновлена на сайте", "Price updated on the site")}</span>}
            </label>
            <div className="grid gap-1.5">
              <span className="text-[14px] font-semibold">{tx("Занятые даты", "Blocked dates")}</span>
              <div className="flex gap-2">
                <input type="date" value={day} onChange={(ev) => setDay(ev.target.value)} className="field flex-1" />
                <button type="button" onClick={() => { if (day && !blocked.includes(day)) saveEdit(slug, { blocked: [...blocked, day].sort() }); setDay(""); }} className={btnGhost}>{tx("Закрыть дату", "Block")}</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {blocked.map((d) => (
                  <button key={d} type="button" onClick={() => saveEdit(slug, { blocked: blocked.filter((x) => x !== d) })} className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border-0 bg-[#C8102E] px-3 text-[13px] text-white">
                    {d} <span className="text-gold">×</span>
                  </button>
                ))}
                {!blocked.length && <span className="text-[13px] text-fg-subtle">{tx("Все даты свободны", "All dates open")}</span>}
              </div>
            </div>
          </div>
        </Block>

        <Block title={tx("Ваш куратор", "Your curator")}>
          {curator ? (
            <div className="grid gap-3">
              <p className="m-0 text-[17px] font-semibold text-ink-2">{curator.name}</p>
              <p className="m-0 text-[14.5px] text-fg-muted">{curator.phone} · {curator.email}</p>
              <p className="m-0 text-[14.5px] leading-relaxed text-fg-muted">{tx("Поможет с фото, ценой, ботом и с гостями, если что-то пошло не так.", "Helps with photos, pricing, the bot, and guests if something goes wrong.")}</p>
            </div>
          ) : <Empty>{tx("Куратор ещё не назначен.", "No curator assigned yet.")}</Empty>}
          <div className="mt-6">
            <h3 className="m-0 mb-3 text-[16px] font-semibold">{tx("Отзывы гостей", "Guest reviews")}</h3>
            {reviews.length ? (
              <ul className="m-0 grid list-none gap-2.5 p-0">
                {reviews.map((r, i) => (
                  <li key={i} className="rounded-[14px] border border-rule bg-paper p-3.5">
                    <div className="flex items-center justify-between gap-2"><strong className="text-[14px]">{r.name}</strong><Stars value={r.rating} size={14} /></div>
                    <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-fg-muted">«{pick(r.text, lang)}»</p>
                  </li>
                ))}
              </ul>
            ) : <Empty>{tx("Отзывов пока нет.", "No reviews yet.")}</Empty>}
          </div>
        </Block>
      </div>
    </div>
  );
}
