"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { formatDate } from "@/lib/useBooking";
import type { Booking, Status } from "@/lib/demoStore";
import { usd } from "@/lib/demoStore";

/** Короткий перевод для кабинетов: русский и английский (китайский — английским). */
export function useTx() {
  const { lang } = useLang();
  return { lang, tx: (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru) };
}

const STATUS: Record<Status, { ru: string; en: string; cls: string }> = {
  new: { ru: "Новая", en: "New", cls: "bg-[#FCEFD2] text-[#7A4D00]" },
  confirmed: { ru: "Подтверждена", en: "Confirmed", cls: "bg-[#E3F1E7] text-[#2F7D4A]" },
  declined: { ru: "Отклонена", en: "Declined", cls: "bg-[#F6E3D6] text-[#9A2A1E]" },
  done: { ru: "Состоялась", en: "Completed", cls: "bg-[#ECE6E1] text-[#5E4A46]" },
  cancelled: { ru: "Отменена", en: "Cancelled", cls: "bg-[#ECE6E1] text-[#8F7C78]" },
};

export function StatusBadge({ s }: { s: Status }) {
  const { tx } = useTx();
  const v = STATUS[s];
  return <span className={`inline-flex h-7 flex-none items-center rounded-full px-3 text-[12.5px] font-semibold ${v.cls}`}>{tx(v.ru, v.en)}</span>;
}

export function Stat({ label, value, gold = false }: { label: string; value: string | number; gold?: boolean }) {
  return (
    <div className="rounded-[18px] border border-rule bg-paper px-5 py-4">
      <small className="block text-[13px] text-fg-muted">{label}</small>
      <strong className={`mt-1 block font-display text-[28px] leading-tight ${gold ? "text-[#B57A06]" : "text-ink-2"}`}>{value}</strong>
    </div>
  );
}

export function Block({ title, children, right }: { title: string; children: ReactNode; right?: ReactNode }) {
  return (
    <section className="surface p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="display m-0 text-[22px] text-ink-2">{title}</h2>
        {right}
      </div>
      {children}
    </section>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="m-0 rounded-[14px] bg-cream-2 px-4 py-4 text-[14.5px] text-fg-muted">{children}</p>;
}

/** Строка брони; actions — кнопки справа (принять, отклонить, отменить). */
export function BookingRow({ b, actions, showGuest = true }: { b: Booking; actions?: ReactNode; showGuest?: boolean }) {
  const { lang, tx } = useTx();
  return (
    <li className="flex flex-col gap-3 rounded-[16px] border border-rule bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <strong className="text-[15px] text-ink-2">{b.title}</strong>
          <StatusBadge s={b.status} />
        </div>
        <p className="m-0 mt-1 text-[13.5px] text-fg-muted">
          {b.code} · {formatDate(b.date ?? "", lang)} · {b.nights} {tx("ноч.", "nights")} · {b.guests} {tx("гост.", "guests")} · <b className="text-fg">{usd(b.total)}</b>
          {showGuest && b.name ? ` · ${b.name}${b.phone ? `, ${b.phone}` : ""}` : ""}
        </p>
      </div>
      {actions && <div className="flex flex-none flex-wrap gap-2">{actions}</div>}
    </li>
  );
}

export const btn = "inline-flex h-10 cursor-pointer items-center justify-center rounded-full border px-4 text-[14px] font-semibold transition-colors";
export const btnGold = `${btn} border-[#F2B01E] bg-[#F2B01E] text-[#2A0A0C] hover:bg-[#E3A010]`;
export const btnDark = `${btn} border-[#C8102E] bg-[#C8102E] text-white hover:bg-[#9B0C24]`;
export const btnGhost = `${btn} border-rule bg-transparent text-fg hover:border-[#C8102E]`;
