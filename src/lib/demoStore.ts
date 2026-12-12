"use client";

/**
 * Данные кабинетов в демо-режиме: брони всех гостей, их статусы,
 * обращения в поддержку, правки хозяев и проверки кураторов.
 * Всё хранится в браузере; с Supabase это станут таблицы.
 */

import { useCallback, useEffect, useState } from "react";
import { readBookings, type SavedBooking } from "./bookings";
import { PLACES } from "@/data/places";

export type Status = "new" | "confirmed" | "declined" | "done" | "cancelled";
export type Booking = SavedBooking & { status: Status; createdAt: string; userId?: string; email?: string };

export type Ticket = {
  id: string;
  userId: string;
  userName: string;
  slug?: string;
  subject: string;
  status: "open" | "closed";
  createdAt: string;
  messages: { from: "guest" | "curator"; name: string; text: string; at: string }[];
  /** Сигнал SOS: где был гость в момент нажатия. */
  sos?: { lat?: number; lng?: number; acc?: number; at: string; phone?: string; ts?: number; country?: string; ackBy?: string; ackAt?: string };
};

export type PlaceEdit = { price?: number; open?: boolean; blocked?: string[]; note?: string; hidden?: boolean };
export type Check = Record<string, boolean>;

const K = {
  bookings: "konok-demo-bookings-v4",
  status: "konok-booking-status",
  tickets: "konok-tickets",
  edits: "konok-place-edits",
  checks: "konok-checks",
};
const EVENT = "konok-store";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  try { window.dispatchEvent(new Event(EVENT)); } catch {}
}

const day = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Примеры броней от других гостей, чтобы кабинетам было что показать. */
function demoBookings(): Booking[] {
  const b = (code: string, slug: string, title: string, host: string, name: string, phone: string, d: number, nights: number, guests: number, price: number, status: Status, userId?: string): Booking => ({
    code, slug, title, host, name, phone, date: day(d), nights, guests, total: price * nights * guests, status, createdAt: day(Math.min(d, 0) - 3), userId,
  });
  return [
    b("KN-4821", "sonkul-aseke", "Юрты семьи Асеке на берегу Сон-Куля", "Семья Асеке", "Лена", "+7 701 123 45 67", 12, 2, 2, 25, "new", "u-guest"),
    b("KN-4790", "sonkul-aseke", "Юрты семьи Асеке на берегу Сон-Куля", "Семья Асеке", "Tom Walker", "+44 7700 900123", 20, 3, 2, 25, "confirmed"),
    b("KN-4702", "sonkul-aseke", "Юрты семьи Асеке на берегу Сон-Куля", "Семья Асеке", "Ming Li", "+86 138 0013 8000", -14, 2, 1, 25, "done"),
    b("KN-4833", "tash-rabat", "Юртовый лагерь у караван-сарая Таш-Рабат", "Семья Жумабека", "Anna Müller", "+49 151 2345678", 8, 1, 2, 30, "new"),
    b("KN-4755", "jety-oguz", "Юрты в ущелье Джети-Огуз", "Семья Бакыта", "Даниил", "+7 916 555 12 34", 5, 2, 3, 22, "confirmed"),
    b("KN-4610", "karakol-archa", "Гостевой дом «Арча» в Караколе", "Семья Эрмека", "Sophie", "+33 6 12 34 56 78", -30, 4, 2, 18, "done"),
    b("KN-4840", "arslanbob", "Гостевой дом в ореховом лесу", "Семья Ибрагима", "Мадина", "+996 555 12 34 56", 15, 2, 4, 15, "new"),
    b("KN-4688", "tamga", "Юрты у воды на южном берегу", "Семья Гульнары", "Олжас", "+7 777 123 45 67", -6, 3, 2, 20, "done", "u-guest"),
    b("KN-4855", "karakol-archa", "Гостевой дом «Арча» в Караколе", "Семья Эрмека", "Лена", "+7 701 123 45 67", 0, 2, 2, 18, "confirmed", "u-guest"),
    b("KN-4861", "karakol-archa", "Гостевой дом «Арча» в Караколе", "Семья Эрмека", "Kenji", "+81 90 1234 5678", -1, 3, 4, 18, "confirmed"),
    b("KN-4870", "sonkul-aseke", "Юрты семьи Асеке на берегу Сон-Куля", "Семья Асеке", "Группа Nomad Tours", "+996 555 70 80 90", 200, 3, 12, 25, "confirmed"),
  ];
}

export function allBookings(): Booking[] {
  const demo = read<Booking[] | null>(K.bookings, null) ?? (() => { const d = demoBookings(); write(K.bookings, d); return d; })();
  const mine: Booking[] = readBookings().map((x) => ({
    ...(x as Booking),
    status: (["new", "confirmed", "declined", "done", "cancelled"].includes(String(x.status)) ? x.status : "new") as Status,
    createdAt: (x as Booking).createdAt ?? day(0),
  }));
  const st = read<Record<string, Status>>(K.status, {});
  return [...mine, ...demo.filter((d) => !mine.some((m) => m.code === d.code))]
    .map((x) => ({ ...x, status: st[x.code] ?? x.status }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

export function setStatus(code: string, status: Status) {
  write(K.status, { ...read<Record<string, Status>>(K.status, {}), [code]: status });
}

export function tickets(): Ticket[] {
  const t = read<Ticket[] | null>(K.tickets, null);
  if (t) return t;
  const seeded: Ticket[] = [
    {
      id: "T-101", userId: "u-guest", userName: "Лена", slug: "sonkul-aseke", subject: "Как доехать до Сон-Куля без машины?", status: "open", createdAt: day(-1),
      messages: [{ from: "guest", name: "Лена", text: "Здравствуйте! Мы прилетаем в Бишкек 12-го, машины нет. Можно ли добраться до юрт Асеке?", at: day(-1) }],
    },
    {
      id: "T-097", userId: "u-x", userName: "Tom Walker", slug: "sonkul-aseke", subject: "Vegetarian food?", status: "closed", createdAt: day(-4),
      messages: [
        { from: "guest", name: "Tom Walker", text: "Can the host cook vegetarian meals?", at: day(-4) },
        { from: "curator", name: "Айгуль", text: "Yes! Aseke-apa makes vegetable shorpo and fresh bread. I told her about you.", at: day(-4) },
      ],
    },
  ];
  write(K.tickets, seeded);
  return seeded;
}

export function saveTickets(list: Ticket[]) {
  write(K.tickets, list);
}

export function edits(): Record<string, PlaceEdit> {
  return read<Record<string, PlaceEdit>>(K.edits, {});
}
export function saveEdit(slug: string, e: PlaceEdit) {
  const all = edits();
  write(K.edits, { ...all, [slug]: { ...all[slug], ...e } });
}

export const CHECK_ITEMS = [
  { id: "photos", ru: "Фото совпадают с местом", en: "Photos match the place" },
  { id: "toilet", ru: "Туалет и умывание как в описании", en: "Toilet and washing as described" },
  { id: "road", ru: "Дорога проверена (машина / 4×4)", en: "Road checked (car / 4×4)" },
  { id: "signal", ru: "Связь проверена", en: "Phone signal checked" },
  { id: "safety", ru: "Аптечка и огнетушитель есть", en: "First-aid kit and extinguisher" },
  { id: "bot", ru: "Хозяин умеет принимать бронь в боте", en: "Host can accept bookings in the bot" },
];

export function checks(): Record<string, Check> {
  return read<Record<string, Check>>(K.checks, { "sonkul-aseke": { photos: true, toilet: true, road: true, signal: true, bot: true } });
}
export function saveCheck(slug: string, id: string, v: boolean) {
  const all = checks();
  write(K.checks, { ...all, [slug]: { ...all[slug], [id]: v } });
}

/** Перечитывает данные при любом изменении — в этой вкладке и в соседних. */
export function useStore() {
  const [tick, setTick] = useState(0);
  const bump = useCallback(() => setTick((n) => n + 1), []);
  useEffect(() => {
    window.addEventListener(EVENT, bump);
    window.addEventListener("storage", bump);
    window.addEventListener("konok-auth", bump);
    return () => {
      window.removeEventListener(EVENT, bump);
      window.removeEventListener("storage", bump);
      window.removeEventListener("konok-auth", bump);
    };
  }, [bump]);
  return tick;
}

export const COMMISSION = 0.12;
export const usd = (n: number) => "$" + Math.round(n).toLocaleString("ru-RU");

/** Место с правками хозяина: цена, приём гостей, занятые даты. */
export function useLivePlace<P extends { slug: string; pricePerPersonUsd: number }>(place: P): P & { open: boolean; blocked: string[]; hidden: boolean } {
  const tick = useStore();
  const [e, setE] = useState<PlaceEdit>({});
  useEffect(() => { setE(edits()[place.slug] ?? {}); }, [place.slug, tick]);
  return { ...place, pricePerPersonUsd: e.price ?? place.pricePerPersonUsd, open: e.open ?? true, blocked: e.blocked ?? [], hidden: e.hidden ?? false };
}

/** Попадает ли поездка на занятые хозяином даты. */
export function hitsBlocked(blocked: string[], date: string, nights: number) {
  if (!date || !blocked.length) return false;
  const start = new Date(`${date}T00:00:00`);
  for (let i = 0; i < nights; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    if (blocked.includes(d.toISOString().slice(0, 10))) return true;
  }
  return false;
}

/** Сигнал SOS: создаёт срочное обращение куратору с координатами. */
export function sendSos(d: { userId: string; userName: string; phone?: string; slug?: string; lat?: number; lng?: number; acc?: number; note?: string; country?: string }) {
  const all = tickets();
  const now = new Date();
  const at = now.toISOString().slice(0, 16).replace("T", " ");
  const pl = d.slug ? PLACES.find((x) => x.slug === d.slug) : undefined;
  const where = d.lat != null && d.lng != null
    ? `${d.lat.toFixed(5)}, ${d.lng.toFixed(5)}`
    : pl ? `координаты с телефона не получены; последнее известное место по брони — ${pl.title.ru} (${pl.lat}, ${pl.lng})` : "координаты не получены";
  const t: Ticket = {
    id: "SOS-" + now.getTime().toString(36).slice(-4).toUpperCase(),
    userId: d.userId,
    userName: d.userName,
    slug: d.slug,
    subject: "SOS — нужна помощь",
    status: "open",
    createdAt: at.slice(0, 10),
    messages: [{ from: "guest", name: d.userName, text: `${d.note?.trim() || "Нужна срочная помощь."} Где я: ${where}.${d.phone ? ` Телефон: ${d.phone}.` : ""}`, at }],
    sos: { lat: d.lat, lng: d.lng, acc: d.acc, at, phone: d.phone, ts: now.getTime(), country: d.country },
  };
  saveTickets([t, ...all]);
  return t;
}

/** Текущая или предстоящая подтверждённая поездка гостя. */
export function activeTrip(userId: string, phone?: string): Booking | null {
  const today = new Date();
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const own = new Set(readBookings().map((x) => x.code));
  // Кнопка SOS видна туристу с подтверждённой поездкой: текущей или предстоящей
  return allBookings().find((b) => {
    if (!(b.userId === userId || (phone && b.phone === phone) || own.has(b.code))) return false;
    if (b.status !== "confirmed" || !b.date) return false;
    const end = new Date(`${b.date}T00:00:00`); end.setDate(end.getDate() + b.nights);
    return iso(today) <= iso(end);
  }) ?? null;
}

/** Сколько гостей место принимает за одну ночь (демо-данные). */
export const CAPACITY: Record<string, number> = {
  "sonkul-aseke": 12, "tash-rabat": 16, "jety-oguz": 10, tamga: 14, "karakol-archa": 8, "chon-kemin": 6, arslanbob: 8,
};

export type Avail = { state: "free" | "few" | "full" | "closed" | "offseason"; left: number; cap: number; opens?: number };

/** Свободно ли место в эту ночь: сезон, закрытые хозяином даты и уже занятые места. */
export function availability(p: { slug: string; seasonFrom: number; seasonTo: number }, date?: string): Avail {
  const d = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date().toISOString().slice(0, 10);
  const cap = CAPACITY[p.slug] ?? 10;
  const m = Number(d.slice(5, 7));
  const inSeason = p.seasonFrom <= p.seasonTo ? m >= p.seasonFrom && m <= p.seasonTo : m >= p.seasonFrom || m <= p.seasonTo;
  if (!inSeason) return { state: "offseason", left: 0, cap, opens: p.seasonFrom };
  const e = edits()[p.slug] ?? {};
  if (e.open === false || (e.blocked ?? []).includes(d)) return { state: "closed", left: 0, cap };
  const taken = allBookings()
    .filter((b) => b.slug === p.slug && (b.status === "new" || b.status === "confirmed") && b.date)
    .filter((b) => {
      const start = b.date as string;
      const end = new Date(`${start}T00:00:00`); end.setDate(end.getDate() + b.nights);
      return start <= d && d < end.toISOString().slice(0, 10);
    })
    .reduce((n, b) => n + b.guests, 0);
  const left = Math.max(0, cap - taken);
  return { state: left === 0 ? "full" : left <= 3 ? "few" : "free", left, cap };
}

export function useAvailability(p: { slug: string; seasonFrom: number; seasonTo: number }, date?: string): Avail | null {
  const tick = useStore();
  const [a, setA] = useState<Avail | null>(null);
  const { slug, seasonFrom, seasonTo } = p;
  useEffect(() => { setA(availability({ slug, seasonFrom, seasonTo }, date)); }, [slug, seasonFrom, seasonTo, date, tick]);
  return a;
}

/* ───────────── чат туриста с хозяином места ───────────── */

export type ChatMsg = { from: "guest" | "host"; name: string; text: string; at: string };
export type Chat = { id: string; slug: string; guestId: string; guestName: string; messages: ChatMsg[]; updatedAt: string; readGuest?: number; readHost?: number };

const CHATS = "konok-chats";
const stamp = () => new Date().toISOString().slice(0, 16).replace("T", " ");

export function chats(): Chat[] {
  const c = read<Chat[] | null>(CHATS, null);
  if (c) return c;
  const seeded: Chat[] = [{
    id: "sonkul-aseke:u-guest", slug: "sonkul-aseke", guestId: "u-guest", guestName: "Лена", updatedAt: day(-1) + " 18:20",
    messages: [
      { from: "guest", name: "Лена", text: "Здравствуйте! Можно ли приготовить ужин без мяса? Мы с подругой не едим мясо.", at: day(-1) + " 17:05" },
      { from: "host", name: "Асеке", text: "Саламатсызбы! Конечно, сварю овощную шорпо и испеку боорсок. Ждём вас!", at: day(-1) + " 18:20" },
    ],
    readGuest: 1, readHost: 2,
  }];
  write(CHATS, seeded);
  return seeded;
}

export function sendChat(slug: string, guest: { id: string; name: string }, from: "guest" | "host", name: string, text: string) {
  const all = chats();
  const id = `${slug}:${guest.id}`;
  const msg: ChatMsg = { from, name, text: text.trim(), at: stamp() };
  const cur = all.find((c) => c.id === id);
  const next: Chat = cur
    ? { ...cur, messages: [...cur.messages, msg], updatedAt: msg.at }
    : { id, slug, guestId: guest.id, guestName: guest.name, messages: [msg], updatedAt: msg.at };
  if (from === "guest") next.readGuest = next.messages.length; else next.readHost = next.messages.length;
  write(CHATS, [next, ...all.filter((c) => c.id !== id)]);
}

export function markRead(id: string, side: "guest" | "host") {
  const all = chats();
  const c = all.find((x) => x.id === id);
  if (!c) return;
  const key = side === "guest" ? "readGuest" : "readHost";
  if (c[key] === c.messages.length) return;
  write(CHATS, all.map((x) => (x.id === id ? { ...x, [key]: x.messages.length } : x)));
}

export const unread = (c: Chat, side: "guest" | "host") => c.messages.length - ((side === "guest" ? c.readGuest : c.readHost) ?? 0);

/** Через сколько минут неподтверждённый SOS уходит в МЧС. В демо — 1 минута, в рабочей версии — 5. */
export const SOS_ESCALATE_MIN = 1;

/** Кто-то из куратора, хозяина или админа нажал «Принял сигнал». */
export function ackSos(id: string, by: string) {
  const at = new Date().toTimeString().slice(0, 5);
  saveTickets(tickets().map((t) => (t.id === id && t.sos && !t.sos.ackBy ? { ...t, sos: { ...t.sos, ackBy: by, ackAt: at } } : t)));
}
