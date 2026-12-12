"use client";

import { usePathname } from "next/navigation";

import { EmbassyCard } from "@/components/Traveller";

import { useEffect, useRef, useState } from "react";
import { PLACES } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { listUsers, useAuth, type User } from "@/lib/auth";
import { activeTrip, sendSos, useStore, type Booking, type Ticket } from "@/lib/demoStore";
import { readTraveller } from "@/lib/traveller";
import { SosStatus } from "./SosStatus";

/**
 * SOS для туриста в поездке: сигнал куратору с координатами,
 * звонок куратору и экстренные номера Кыргызстана.
 * Звонки работают и без интернета; координаты телефон берёт по GPS.
 */

const NUMBERS = [
  { n: "112", ru: "Единая служба спасения", en: "Emergency (all services)" },
  { n: "103", ru: "Скорая помощь", en: "Ambulance" },
  { n: "102", ru: "Милиция", en: "Police" },
  { n: "101", ru: "Пожарная служба", en: "Fire service" },
];

type Geo = { lat: number; lng: number; acc: number };

function locate(): Promise<Geo | null> {
  return new Promise((res) => {
    if (!("geolocation" in navigator)) return res(null);
    navigator.geolocation.getCurrentPosition(
      (p) => res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy) }),
      () => res(null),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}

export function SosSheet({ me, trip, onClose }: { me: User; trip: Booking | null; onClose: () => void }) {
  const { lang } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);
  const [curator, setCurator] = useState<User | null>(null);
  const [state, setState] = useState<"idle" | "locating" | "sent">("idle");
  const [geo, setGeo] = useState<Geo | null>(null);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState<Ticket | null>(null);
  const place = PLACES.find((p) => p.slug === trip?.slug);

  const slug = trip?.slug;
  useEffect(() => {
    listUsers().then((u) => setCurator(u.find((x) => x.role === "curator" && (!slug || x.families?.includes(slug))) ?? null));
  }, [slug]);

  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, []);

  const send = async () => {
    setState("locating");
    const g = await locate();
    setGeo(g);
    setSent(sendSos({ userId: me.id, userName: me.name, phone: me.phone, slug: trip?.slug, lat: g?.lat, lng: g?.lng, acc: g?.acc, note, country: readTraveller().country }));
    setState("sent");
  };

  const where = geo ? `${geo.lat.toFixed(5)}, ${geo.lng.toFixed(5)}` : "";
  const mapUrl = geo ? `https://maps.google.com/?q=${geo.lat},${geo.lng}` : "";
  const msg = `SOS. ${me.name}${place ? `, ${pick(place.title, lang)}` : ""}. ${note}${geo ? ` ${mapUrl}` : ""}`.trim();
  const digits = (curator?.phone ?? "").replace(/\D/g, "");

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/55 sm:items-center" role="dialog" aria-modal="true" aria-label="SOS" onClick={onClose}>
      <div className="notranslate max-h-[92vh] w-full max-w-[460px] overflow-y-auto rounded-t-[26px] bg-[#6E0818] p-5 text-white sm:rounded-[26px] sm:p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex h-7 items-center rounded-full bg-[#D7261E] px-3 text-[12.5px] font-bold tracking-[0.08em]">SOS</span>
            <h2 className="display m-0 mt-3 text-[24px] leading-tight">{tx("Экстренная помощь", "Emergency help")}</h2>
            {place && <p className="m-0 mt-1 text-[14px] text-white/60">{pick(place.title, lang)}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label={tx("Закрыть", "Close")} className="h-10 w-10 flex-none cursor-pointer rounded-full border border-white/15 bg-transparent text-[20px] text-white">×</button>
        </div>

        {state !== "sent" ? (
          <div className="mt-5 grid gap-3">
            <input value={note} onChange={(e) => setNote(e.target.value)} placeholder={tx("Что случилось? Можно пропустить", "What happened? Optional")} className="h-12 rounded-[14px] border border-white/15 bg-white/[.06] px-4 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-[#F9C80E]" />
            <button type="button" onClick={send} disabled={state === "locating"} className="flex h-16 cursor-pointer items-center justify-center gap-3 rounded-[18px] border-0 bg-[#D7261E] text-[17px] font-bold text-white shadow-[0_10px_30px_rgba(215,38,30,.45)] disabled:opacity-70">
              {state === "locating" ? tx("Определяю место…", "Getting location…") : tx("Отправить сигнал куратору и хозяину", "Send alert to curator and host")}
            </button>
            <p className="m-0 text-[13px] leading-snug text-white/55">{tx("Куратор и хозяин сразу увидят, кто вы и где вы.", "Your curator and host instantly see who you are and where you are.")}</p>
          </div>
        ) : (
          <div className="mt-5 grid gap-3 rounded-[18px] border border-[rgba(47,125,74,.5)] bg-[rgba(47,125,74,.15)] p-4">
            <strong className="text-[16px]">{tx("Сигнал отправлен", "Alert sent")}{curator ? ` · ${curator.name}` : ""}</strong>
            {sent && <SosStatus ticket={sent} dark />}
            <p className="m-0 text-[14px] text-white/75">
              {geo ? `${tx("Ваши координаты", "Your coordinates")}: ${where}${geo.acc ? ` (±${geo.acc} ${tx("м", "m")})` : ""}` : tx("Координаты получить не удалось — включите геолокацию или скажите куратору, где вы.", "Couldn't get your location — turn on location or tell the curator where you are.")}
            </p>
            <div className="flex flex-wrap gap-2">
              {geo && <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-[14px] font-semibold text-white no-underline">{tx("Открыть на карте", "Open on map")}</a>}
              {digits && <a href={`https://wa.me/${digits}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-full bg-[#25D366] px-4 text-[14px] font-semibold text-[#0B2B17] no-underline">WhatsApp</a>}
              {digits && <a href={`sms:+${digits}?&body=${encodeURIComponent(msg)}`} className="inline-flex h-10 items-center rounded-full bg-white/10 px-4 text-[14px] font-semibold text-white no-underline">SMS</a>}
            </div>
          </div>
        )}

        <div className="mt-5 grid gap-2">
          {curator?.phone && (
            <a href={`tel:${curator.phone.replace(/\s/g, "")}`} className="flex h-14 items-center justify-between rounded-[16px] bg-[#F2B01E] px-4 text-[#3A0A10] no-underline">
              <span><strong className="block text-[15.5px]">{tx("Позвонить куратору", "Call your curator")} — {curator.name}</strong><span className="text-[13px]">{curator.phone}</span></span>
              <span className="text-[20px]">☎</span>
            </a>
          )}
          <div className="grid grid-cols-2 gap-2">
            {NUMBERS.map((x) => (
              <a key={x.n} href={`tel:${x.n}`} className="flex flex-col rounded-[14px] border border-white/12 bg-white/[.05] px-4 py-3 text-white no-underline hover:border-[rgba(249,200,14,.5)]">
                <strong className="font-display text-[22px] text-[#F9C80E]">{x.n}</strong>
                <span className="text-[12.5px] leading-snug text-white/70">{tx(x.ru, x.en)}</span>
              </a>
            ))}
          </div>
          <EmbassyCard dark />
          <p className="m-0 mt-1 text-[12.5px] leading-snug text-white/45">{tx("Звонки работают и без интернета. В горах связь бывает только на возвышенности — поднимитесь выше, если звонок не проходит.", "Calls work without internet. In the mountains signal is often only on higher ground — climb up if a call won't go through.")}</p>
        </div>
      </div>
    </div>
  );
}

/** Плавающая кнопка SOS: видна туристу во время подтверждённой поездки. */
export function SosButton() {
  const { user } = useAuth();
  const tick = useStore();
  const [trip, setTrip] = useState<Booking | null>(null);
  const [open, setOpen] = useState(false);
  const path = usePathname() ?? "/";
  useEffect(() => { setTrip(user && user.role === "guest" ? activeTrip(user.id, user.phone) : null); }, [user, tick]);
  if (!user || !trip) return null;
  // на странице места и оплаты кнопка закрывала бы цену и «Забронировать»
  if (path.startsWith("/place/") || path.startsWith("/login")) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="SOS"
        className="notranslate fixed bottom-[104px] right-3 z-[65] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#D7261E] text-[12px] font-extrabold tracking-[0.04em] text-white shadow-[0_10px_28px_rgba(215,38,30,.5)] lg:bottom-6 lg:right-6"
      >
        SOS
      </button>
      {open && <SosSheet me={user} trip={trip} onClose={() => setOpen(false)} />}
    </>
  );
}
