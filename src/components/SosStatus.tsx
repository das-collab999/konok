"use client";

import { useEffect, useState } from "react";
import { PLACES } from "@/data/places";
import { embassyOf } from "@/data/embassies";
import { pick, useLang } from "@/lib/i18n";
import { SOS_ESCALATE_MIN, ackSos, tickets, useStore, type Ticket } from "@/lib/demoStore";

/**
 * Статус сигнала SOS: кто принял, сколько осталось до передачи в МЧС
 * и что именно передано. canAck — показывать кнопку «Принял сигнал»
 * (куратор, хозяин, админ). Турист видит то же, но без кнопки.
 */
export function SosStatus({ ticket, canAck, by, dark }: { ticket: Ticket; canAck?: boolean; by?: string; dark?: boolean }) {
  const { lang } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);
  const tick = useStore();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // берём свежую версию обращения из хранилища — после «Принял сигнал» она меняется
  const t = (tick >= 0 && tickets().find((x) => x.id === ticket.id)) || ticket;
  const s = t.sos;
  if (!s) return null;

  const limit = SOS_ESCALATE_MIN * 60_000;
  const start = s.ts ?? 0;
  const left = start ? Math.max(0, start + limit - now) : 0;
  const escalated = !s.ackBy && (!start || left === 0);
  const pl = PLACES.find((p) => p.slug === t.slug);
  const emb = embassyOf(s.country);
  const where = s.lat != null && s.lng != null
    ? `${s.lat.toFixed(5)}, ${s.lng.toFixed(5)}${s.acc ? ` (±${s.acc} м)` : ""}`
    : pl ? tx(`координат нет, последнее место по брони: ${pick(pl.title, "ru")} (${pl.lat}, ${pl.lng})`, `no GPS, last place from booking: ${pick(pl.title, "en")} (${pl.lat}, ${pl.lng})`) : tx("координат нет", "no coordinates");

  const box = dark ? "border-white/20 bg-white/[.07] text-white" : "border-[#D7261E]/40 bg-white text-[#5E0A12]";
  const mm = Math.floor(left / 60000);
  const ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");

  if (s.ackBy) {
    return (
      <div className={`rounded-[14px] border px-3.5 py-2.5 text-[14px] ${dark ? "border-[rgba(47,125,74,.6)] bg-[rgba(47,125,74,.2)] text-white" : "border-[#2F7D4A]/40 bg-[#E6F2EA] text-[#1F5733]"}`}>
        <strong>✓ {tx("Сигнал принял", "Alert taken by")}: {s.ackBy}</strong>{s.ackAt ? ` · ${s.ackAt}` : ""}
      </div>
    );
  }

  if (escalated) {
    return (
      <div className={`rounded-[14px] border-2 px-3.5 py-3 text-[14px] leading-relaxed ${dark ? "border-[#F9C80E] bg-[rgba(249,200,14,.12)] text-white" : "border-[#D7261E] bg-[#FFF4D6] text-[#5E0A12]"}`}>
        <strong className="block text-[15px]">🚨 {tx(`Никто не принял сигнал за ${SOS_ESCALATE_MIN} мин — данные переданы в МЧС (112)`, `No one took the alert in ${SOS_ESCALATE_MIN} min — data sent to emergency service (112)`)}</strong>
        <span className="mt-1 block">
          {tx("Передано", "Sent")}: {t.userName}{s.phone ? `, ${s.phone}` : ""}; {tx("где", "where")}: {where}
          {pl ? `; ${tx("место", "place")}: ${pick(pl.title, lang)}` : ""}
          {emb ? `; ${tx("гражданство", "citizenship")}: ${pick(emb.country, lang)} (${tx("посольство", "embassy")} ${emb.phone})` : ""}.
        </span>
        <span className={`mt-1 block text-[12.5px] ${dark ? "text-white/60" : "text-[#5E0A12]/65"}`}>
          {tx("Демо-режим: в рабочей версии передача идёт через систему 112 по соглашению с МЧС, ожидание — 5 минут.", "Demo: in the live version this goes through the 112 system under an agreement with the emergency service, after 5 minutes.")}
        </span>
        {canAck && (
          <button type="button" onClick={() => ackSos(t.id, by ?? "—")} className="mt-2 h-10 cursor-pointer rounded-full border-0 bg-[#2F7D4A] px-5 text-[14px] font-bold text-white">
            {tx("Принял сигнал", "I'm on it")}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 rounded-[14px] border px-3.5 py-2.5 text-[14px] ${box}`}>
      <span>
        <strong>{tx("Сигнал ещё никто не принял.", "No one has taken the alert yet.")}</strong>{" "}
        {tx("Если не примут — через", "If no one does, in")} <strong>{mm}:{ss}</strong> {tx("данные уйдут в МЧС (112).", "the data goes to emergency service (112).")}
      </span>
      {canAck && (
        <button type="button" onClick={() => ackSos(t.id, by ?? "—")} className="h-10 cursor-pointer rounded-full border-0 bg-[#2F7D4A] px-5 text-[14px] font-bold text-white">
          {tx("Принял сигнал", "I'm on it")}
        </button>
      )}
    </div>
  );
}
