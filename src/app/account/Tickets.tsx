"use client";

import { useState } from "react";
import { PLACES } from "@/data/places";
import { pick } from "@/lib/i18n";
import type { User } from "@/lib/auth";
import { saveTickets, tickets, type Ticket } from "@/lib/demoStore";
import { SosStatus } from "@/components/SosStatus";
import { Empty, btnDark, btnGhost, btnGold, useTx } from "./parts";

/** Переписка гостя с куратором. side = кто смотрит. */
export function TicketList({ list, me, side }: { list: Ticket[]; me: User; side: "guest" | "curator" }) {
  const { lang, tx } = useTx();
  const [open, setOpen] = useState<string | null>(list.find((t) => t.status === "open")?.id ?? null);
  const [text, setText] = useState("");

  const update = (id: string, fn: (t: Ticket) => Ticket) => saveTickets(tickets().map((t) => (t.id === id ? fn(t) : t)));
  const send = (id: string) => {
    if (!text.trim()) return;
    update(id, (t) => ({ ...t, status: "open", messages: [...t.messages, { from: side, name: me.name, text: text.trim(), at: new Date().toISOString().slice(0, 10) }] }));
    setText("");
  };

  if (!list.length) return <Empty>{tx("Обращений пока нет.", "No requests yet.")}</Empty>;

  return (
    <ul className="m-0 grid list-none gap-3 p-0">
      {list.map((t) => {
        const place = PLACES.find((p) => p.slug === t.slug);
        const isOpen = open === t.id;
        const waiting = t.status === "open" && t.messages[t.messages.length - 1]?.from !== side;
        return (
          <li key={t.id} className="overflow-hidden rounded-[16px] border border-rule bg-paper">
            <button type="button" onClick={() => setOpen(isOpen ? null : t.id)} className="flex w-full cursor-pointer items-center gap-3 border-0 bg-transparent p-4 text-left">
              {t.sos ? (
                <span className={`inline-flex h-7 flex-none items-center rounded-full px-2.5 text-[12px] font-extrabold text-white ${t.status === "open" ? "bg-[#D7261E]" : "bg-[#8F7C78]"}`}>SOS</span>
              ) : (
                <span className={`h-2.5 w-2.5 flex-none rounded-full ${t.status === "open" ? (waiting ? "bg-[#F2B01E]" : "bg-[#2F7D4A]") : "bg-[#D9C6AE]"}`} />
              )}
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-[15px] text-ink-2">{t.subject}</strong>
                <span className="block text-[13px] text-fg-muted">
                  {t.id} · {side === "curator" ? `${t.userName} · ` : ""}{place ? pick(place.title, lang) : tx("Общий вопрос", "General question")}
                </span>
              </span>
              <span className="flex-none text-[12.5px] font-semibold text-fg-subtle">
                {t.status === "closed" ? tx("Закрыто", "Closed") : waiting ? tx("Ждёт ответа", "Needs reply") : tx("Отвечено", "Replied")}
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-rule bg-cream px-4 py-4">
                {t.sos && (
                  <div className="mb-3 flex flex-wrap items-center gap-2 rounded-[12px] bg-[#FBE3E1] px-3 py-2.5 text-[14px] text-[#8A1A14]">
                    <strong>{tx("Сигнал SOS", "SOS alert")} · {t.sos.at}</strong>
                    {t.sos.lat != null && t.sos.lng != null ? (
                      <a href={`https://maps.google.com/?q=${t.sos.lat},${t.sos.lng}`} target="_blank" rel="noreferrer" className="font-semibold text-[#8A1A14]">{tx("Открыть на карте", "Open on map")} ({t.sos.lat.toFixed(4)}, {t.sos.lng.toFixed(4)}{t.sos.acc ? `, ±${t.sos.acc} м` : ""})</a>
                    ) : (() => {
                      // телефон не отдал координаты (сел, нет связи, запрет) — показываем последнее известное место: юрту из брони
                      const pl = PLACES.find((x) => x.slug === t.slug);
                      return pl ? (
                        <span>{tx("Телефон не передал координаты. Последнее известное место — по брони:", "No GPS from the phone. Last known place, from the booking:")}{" "}
                          <a href={`https://maps.google.com/?q=${pl.lat},${pl.lng}`} target="_blank" rel="noreferrer" className="font-semibold text-[#8A1A14]">{tx("открыть на карте", "open on map")} ({pl.lat.toFixed(4)}, {pl.lng.toFixed(4)})</a>
                        </span>
                      ) : <span>{tx("без координат", "no coordinates")}</span>;
                    })()}
                    {t.sos.phone && <a href={`tel:${t.sos.phone.replace(/\s/g, "")}`} className="font-semibold text-[#8A1A14]">{tx("Позвонить", "Call")} {t.sos.phone}</a>}
                  </div>
                )}
                {t.sos && <div className="mb-3"><SosStatus ticket={t} canAck={side === "curator"} by={`${me.name} (${me.role === "admin" ? tx("админ", "admin") : tx("куратор", "curator")})`} /></div>}
                <div className="flex flex-col gap-2.5">
                  {t.messages.map((m, i) => (
                    <div key={i} className={`max-w-[85%] rounded-[14px] px-4 py-2.5 text-[14.5px] leading-relaxed ${m.from === side ? "self-end bg-[#C8102E] text-white" : "self-start border border-rule bg-paper"}`}>
                      <small className={`block text-[12px] font-semibold ${m.from === side ? "text-gold" : "text-fg-subtle"}`}>{m.name} · {m.at}</small>
                      {m.text}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(t.id)} placeholder={tx("Ваш ответ…", "Your reply…")} className="field flex-1" />
                  <button type="button" onClick={() => send(t.id)} className={btnGold}>{tx("Отправить", "Send")}</button>
                  {side === "curator" && t.status === "open" && (
                    <button type="button" onClick={() => update(t.id, (x) => ({ ...x, status: "closed" }))} className={btnGhost}>{tx("Закрыть", "Close")}</button>
                  )}
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Новое обращение туриста — попадает куратору семьи. */
export function NewTicket({ me, places }: { me: User; places: string[] }) {
  const { lang, tx } = useTx();
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = String(f.get("subject") ?? "").trim();
    const text = String(f.get("text") ?? "").trim();
    if (!subject || !text) return;
    const all = tickets();
    const now = new Date().toISOString().slice(0, 10);
    saveTickets([
      { id: "T-" + (100 + all.length + 1), userId: me.id, userName: me.name, slug: String(f.get("slug") || "") || undefined, subject, status: "open", createdAt: now, messages: [{ from: "guest", name: me.name, text, at: now }] },
      ...all,
    ]);
    e.currentTarget.reset();
    setSent(true);
  };
  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="subject" required placeholder={tx("Тема: например, как доехать", "Subject: e.g. how to get there")} className="field" />
        <select name="slug" className="field" defaultValue={places[0] ?? ""}>
          <option value="">{tx("Общий вопрос", "General question")}</option>
          {PLACES.map((p) => <option key={p.slug} value={p.slug}>{pick(p.title, lang)}</option>)}
        </select>
      </div>
      <textarea name="text" required rows={3} placeholder={tx("Опишите вопрос — куратор ответит здесь же", "Describe your question — a curator will reply here")} className="field min-h-[96px] py-3" />
      <div className="flex flex-wrap items-center gap-3">
        <button className={btnDark}>{tx("Написать куратору", "Message a curator")}</button>
        {sent && <span className="text-[14px] font-semibold text-[#2F7D4A]">{tx("Отправлено. Ответ придёт сюда.", "Sent. The reply will appear here.")}</span>}
      </div>
    </form>
  );
}
