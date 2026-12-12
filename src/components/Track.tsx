"use client";

import { useEffect, useState } from "react";
import { PLACES } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";
import { activeTrip, useStore } from "@/lib/demoStore";
import { TRACK_EVERY_MIN, addPoint, ago, locateOnce, readTracks, setTracking, useTracks, type Track } from "@/lib/track";

/** Работает в фоне на всех страницах: раз в 30 минут сохраняет точку туриста, если он включил. */
export function TrackRunner() {
  const { user } = useAuth();
  const all = useTracks();
  const on = !!(user && all[user.id]?.on);
  useEffect(() => {
    if (!user || !on) return;
    const tick = async () => {
      const last = readTracks()[user.id]?.points?.[0]?.ts ?? 0;
      if (Date.now() - last < TRACK_EVERY_MIN * 60_000 - 5000) return;
      const p = await locateOnce();
      // место берём из текущей поездки — его хозяин и куратор увидят точку
      const trip = activeTrip(user.id, user.phone);
      setTracking({ userId: user.id, userName: user.name, phone: user.phone, slug: trip?.slug }, true);
      if (p) addPoint(user.id, p);
    };
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, [user, on]);
  return null;
}

/** Переключатель у туриста в кабинете. */
export function TrackToggle() {
  const { lang } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);
  const { user } = useAuth();
  const tick = useStore();
  const all = useTracks();
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  const tr = all[user.id];
  const on = !!tr?.on;
  const last = tr?.points?.[0];
  const trip = tick >= 0 ? activeTrip(user.id, user.phone) : null;
  const base = { userId: user.id, userName: user.name, phone: user.phone, slug: trip?.slug };
  const now = async () => {
    setBusy(true);
    setTracking(base, true);
    const p = await locateOnce();
    if (p) addPoint(user.id, p);
    setBusy(false);
  };
  return (
    <section className="rounded-[24px] border border-rule bg-paper p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <strong className="text-[17px]">{tx("Последняя точка для куратора и хозяина", "Last location for curator and host")}</strong>
          <p className="m-0 mt-1 text-[14px] leading-relaxed text-fg-subtle">
            {tx(`Раз в ${TRACK_EVERY_MIN} минут сайт сохраняет, где вы. Если телефон сядет и вы не успеете нажать SOS, вас начнут искать с последней точки. Работает, пока сайт открыт на телефоне.`, `Every ${TRACK_EVERY_MIN} minutes the site saves where you are. If your phone dies before you press SOS, search starts from your last point. Works while the site is open on your phone.`)}
          </p>
          {last && <p className="m-0 mt-1.5 text-[13.5px] font-semibold text-[#2F7D4A]">{tx("Последняя точка", "Last point")}: {ago(last.ts, lang === "ru")} ({last.lat.toFixed(4)}, {last.lng.toFixed(4)})</p>}
        </div>
        <div className="flex flex-none flex-wrap gap-2">
          <button type="button" onClick={() => setTracking(base, !on)} className={`h-11 cursor-pointer rounded-full px-5 text-[14.5px] font-bold ${on ? "border-0 bg-[#2F7D4A] text-white" : "border border-rule bg-transparent text-fg"}`}>
            {on ? tx("✓ Включено", "✓ On") : tx("Включить", "Turn on")}
          </button>
          <button type="button" onClick={now} disabled={busy} className="h-11 cursor-pointer rounded-full border border-rule bg-transparent px-5 text-[14.5px] font-semibold text-fg disabled:opacity-60">
            {busy ? tx("Определяю…", "Locating…") : tx("Отправить точку сейчас", "Send point now")}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Блок у куратора и хозяина: где последний раз был каждый гость их мест. */
export function LastPoints({ slugs }: { slugs: string[] }) {
  const { lang } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);
  const all = useTracks();
  const [, setNow] = useState(0);
  useEffect(() => { const t = setInterval(() => setNow((n) => n + 1), 30_000); return () => clearInterval(t); }, []);
  const list = Object.values(all).filter((t: Track) => t.points?.length && !!t.slug && slugs.includes(t.slug));
  if (!list.length) return null;
  return (
    <section className="rounded-[24px] border border-rule bg-paper p-5 sm:p-6">
      <strong className="text-[17px]">{tx("Где последний раз были гости", "Where guests were last seen")}</strong>
      <ul className="m-0 mt-3 grid list-none gap-2 p-0">
        {list.map((t) => {
          const p = t.points[0];
          const pl = PLACES.find((x) => x.slug === t.slug);
          const late = Date.now() - p.ts > (TRACK_EVERY_MIN + 10) * 60_000;
          return (
            <li key={t.userId} className={`flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[14px] px-3.5 py-2.5 text-[14px] ${late && t.on ? "bg-[#FFF4D6]" : "bg-cream"}`}>
              <strong>{t.userName}</strong>
              {pl && <span className="text-fg-subtle">{pick(pl.title, lang)}</span>}
              <span>{ago(p.ts, lang === "ru")}</span>
              <a href={`https://maps.google.com/?q=${p.lat},${p.lng}`} target="_blank" rel="noreferrer" className="font-semibold text-[#8A1A14]">{tx("открыть на карте", "open on map")} ({p.lat.toFixed(4)}, {p.lng.toFixed(4)}, ±{p.acc} м)</a>
              {t.phone && <a href={`tel:${t.phone.replace(/\s/g, "")}`} className="font-semibold text-[#8A1A14]">{tx("Позвонить", "Call")} {t.phone}</a>}
              {late && t.on && <span className="font-bold text-[#B0141F]">{tx("Новой точки нет больше 40 минут — позвоните гостю", "No new point for 40+ min — call the guest")}</span>}
              {!t.on && <span className="text-fg-subtle">{tx("гость выключил отправку", "guest turned sharing off")}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
