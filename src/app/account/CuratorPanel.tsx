"use client";

import { useState } from "react";
import { PLACES } from "@/data/places";
import { pick } from "@/lib/i18n";
import type { User } from "@/lib/auth";
import { CHECK_ITEMS, allBookings, checks, edits, saveCheck, setStatus, tickets, useStore } from "@/lib/demoStore";
import { Block, BookingRow, Empty, Stat, btnGhost, btnGold, useTx } from "./parts";
import { TicketList } from "./Tickets";
import { LastPoints } from "@/components/Track";

export function CuratorPanel({ me }: { me: User }) {
  const { lang, tx } = useTx();
  useStore();
  const fam = me.families ?? [];
  const [open, setOpen] = useState<string | null>(null);
  const ch = checks();
  const ed = edits();
  const bookings = allBookings().filter((b) => fam.includes(b.slug));
  const fresh = bookings.filter((b) => b.status === "new");
  const myTickets = tickets().filter((t) => !t.slug || fam.includes(t.slug)).sort((a, b) => Number(!!(b.sos && b.status === "open")) - Number(!!(a.sos && a.status === "open")));
  const alarms = myTickets.filter((t) => t.sos && t.status === "open");
  const waiting = myTickets.filter((t) => t.status === "open" && t.messages[t.messages.length - 1]?.from === "guest");
  const today = new Date().toISOString().slice(0, 10);
  const inTrip = bookings.filter((b) => b.status === "confirmed" && b.date && b.date <= today);

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label={tx("Мои семьи", "My families")} value={fam.length} />
        <Stat label={tx("Брони ждут ответа", "Bookings pending")} value={fresh.length} gold />
        <Stat label={tx("Вопросы гостей", "Guest questions")} value={waiting.length} gold />
        <Stat label={tx("Гости в пути", "Guests on a trip")} value={inTrip.length} />
      </div>

      {alarms.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-[18px] bg-[#D7261E] px-5 py-4 text-white">
          <strong className="text-[16px]">SOS · {alarms.length}</strong>
          <span className="text-[14.5px]">{tx("Турист просит срочной помощи — откройте сигнал ниже и позвоните ему.", "A traveller needs urgent help — open the alert below and call them.")}</span>
        </div>
      )}

      <LastPoints slugs={fam} />

      <Block title={tx("Вопросы туристов", "Traveller questions")}>
        <TicketList list={myTickets} me={me} side="curator" />
      </Block>

      <Block title={tx("Мои семьи", "My families")}>
        {fam.length ? (
          <ul className="m-0 grid list-none gap-3 p-0">
            {fam.map((slug) => {
              const p = PLACES.find((x) => x.slug === slug);
              if (!p) return null;
              const c = ch[slug] ?? {};
              const done = CHECK_ITEMS.filter((i) => c[i.id]).length;
              const n = bookings.filter((b) => b.slug === slug && b.status === "new").length;
              const isOpen = open === slug;
              const off = ed[slug]?.open === false;
              return (
                <li key={slug} className="overflow-hidden rounded-[16px] border border-rule bg-paper">
                  <button type="button" onClick={() => setOpen(isOpen ? null : slug)} className="flex w-full cursor-pointer flex-wrap items-center gap-3 border-0 bg-transparent p-4 text-left">
                    <span className="min-w-0 flex-1">
                      <strong className="block text-[15px] text-ink-2">{pick(p.host, lang)}</strong>
                      <span className="block text-[13px] text-fg-muted">{pick(p.title, lang)}{off ? ` · ${tx("не принимает гостей", "not taking guests")}` : ""}</span>
                    </span>
                    {n > 0 && <span className="rounded-full bg-[#FCEFD2] px-3 py-1 text-[12.5px] font-semibold text-[#7A4D00]">{n} {tx("новых", "new")}</span>}
                    <span className="flex items-center gap-2 text-[13px] font-semibold text-fg-muted">
                      <span className="h-2 w-20 overflow-hidden rounded-full bg-cream-2"><span className="block h-2 rounded-full bg-[#2F7D4A]" style={{ width: `${(done / CHECK_ITEMS.length) * 100}%` }} /></span>
                      {done}/{CHECK_ITEMS.length}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="grid gap-2 border-t border-rule bg-cream px-4 py-4 sm:grid-cols-2">
                      {CHECK_ITEMS.map((i) => (
                        <label key={i.id} className="flex cursor-pointer items-center gap-3 rounded-[12px] bg-paper px-3 py-2.5 text-[14px]">
                          <input type="checkbox" checked={!!c[i.id]} onChange={(ev) => saveCheck(slug, i.id, ev.target.checked)} className="h-5 w-5 accent-[#2F7D4A]" />
                          {tx(i.ru, i.en)}
                        </label>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : <Empty>{tx("За вами пока не закреплены семьи. Их назначает администратор.", "No families assigned yet. The admin assigns them.")}</Empty>}
      </Block>

      <Block title={tx("Брони моих семей", "My families' bookings")}>
        <p className="m-0 mb-4 text-[14px] text-fg-muted">{tx("Если хозяин не отвечает больше часа, позвоните ему или подтвердите бронь сами после звонка.", "If a host doesn't answer within an hour, call them or confirm the booking yourself after the call.")}</p>
        {bookings.length ? (
          <ul className="m-0 grid list-none gap-3 p-0">
            {bookings.map((b) => (
              <BookingRow
                key={b.code}
                b={b}
                actions={b.status === "new" ? (
                  <>
                    <button type="button" onClick={() => setStatus(b.code, "confirmed")} className={btnGold}>{tx("Подтвердить", "Confirm")}</button>
                    <button type="button" onClick={() => setStatus(b.code, "declined")} className={btnGhost}>{tx("Отклонить", "Decline")}</button>
                  </>
                ) : undefined}
              />
            ))}
          </ul>
        ) : <Empty>{tx("Броней пока нет.", "No bookings yet.")}</Empty>}
      </Block>
    </div>
  );
}
