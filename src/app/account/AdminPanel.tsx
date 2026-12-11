"use client";

import { useEffect, useState } from "react";
import { PLACES } from "@/data/places";
import { pick } from "@/lib/i18n";
import { ROLE_LABEL, createUser, listUsers, saveUsers, type Role, type User } from "@/lib/auth";
import { CHECK_ITEMS, COMMISSION, allBookings, checks, edits, saveEdit, setStatus, tickets, useStore, usd, type Status } from "@/lib/demoStore";
import { Block, BookingRow, Stat, btnDark, btnGhost, useTx } from "./parts";

const STATUSES: (Status | "all")[] = ["all", "new", "confirmed", "done", "declined", "cancelled"];

export function AdminPanel({ me }: { me: User }) {
  const { lang, tx } = useTx();
  const tick = useStore();
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState<Status | "all">("all");
  const [msg, setMsg] = useState("");
  useEffect(() => { listUsers().then(setUsers); }, [tick]);

  const bookings = allBookings();
  const paid = bookings.filter((b) => b.status === "confirmed" || b.status === "done");
  const gmv = paid.reduce((s, b) => s + b.total, 0);
  const ch = checks();
  const ed = edits();
  const curators = users.filter((u) => u.role === "curator");
  const openTickets = tickets().filter((t) => t.status === "open").length;
  const alarms = tickets().filter((t) => t.sos && t.status === "open");

  const patch = (id: string, fn: (u: User) => User) => {
    const next = users.map((u) => (u.id === id ? fn(u) : u));
    saveUsers(next);
    setUsers(next);
  };
  const assign = (slug: string, curatorId: string) => {
    const next = users.map((u) => u.role !== "curator" ? u : {
      ...u,
      families: u.id === curatorId ? Array.from(new Set([...(u.families ?? []), slug])) : (u.families ?? []).filter((s) => s !== slug),
    });
    saveUsers(next);
    setUsers(next);
  };
  const addCurator = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const r = await createUser({ name: String(f.get("name")), email: String(f.get("email")), phone: String(f.get("phone") ?? ""), role: String(f.get("role")) as Role });
    if (r.error) return setMsg(tx("Такая почта уже есть", "Email already exists"));
    form.reset();
    setMsg(tx("Аккаунт создан. Пароль — konok2027", "Account created. Password — konok2027"));
    listUsers().then(setUsers);
  };

  const count = (r: Role) => users.filter((u) => u.role === r).length;

  return (
    <div className="grid gap-6">
      {alarms.length > 0 && (
        <div className="rounded-[18px] bg-[#D7261E] px-5 py-4 text-[14.5px] text-white">
          <strong className="text-[16px]">SOS · {alarms.length}</strong> — {alarms.map((a) => `${a.userName}${a.sos?.lat != null ? ` (${a.sos.lat.toFixed(3)}, ${a.sos.lng?.toFixed(3)})` : ""}`).join(", ")}. {tx("Сигнал ушёл куратору; проверьте, что он ответил.", "The curator got the alert; make sure they respond.")}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label={tx("Оборот броней", "Booking volume")} value={usd(gmv)} />
        <Stat label={tx("Доход Конока (12%)", "Konok revenue (12%)")} value={usd(gmv * COMMISSION)} gold />
        <Stat label={tx("Осталось в сёлах (88%)", "Kept in villages (88%)")} value={usd(gmv * (1 - COMMISSION))} />
        <Stat label={tx("Открытые обращения", "Open requests")} value={openTickets} />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {(["guest", "host", "curator", "admin"] as Role[]).map((r) => <Stat key={r} label={pick(ROLE_LABEL[r], lang)} value={count(r)} />)}
      </div>

      <Block title={tx("Места и кураторы", "Places and curators")}>
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[720px] border-collapse text-[14px]">
            <thead>
              <tr className="text-left text-[12.5px] uppercase tracking-[0.06em] text-fg-subtle">
                <th className="pb-3 pr-3 font-semibold">{tx("Место", "Place")}</th>
                <th className="pb-3 pr-3 font-semibold">{tx("Цена", "Price")}</th>
                <th className="pb-3 pr-3 font-semibold">{tx("Проверка", "Checked")}</th>
                <th className="pb-3 pr-3 font-semibold">{tx("Куратор", "Curator")}</th>
                <th className="pb-3 font-semibold">{tx("На сайте", "Listed")}</th>
              </tr>
            </thead>
            <tbody>
              {PLACES.map((p) => {
                const cur = curators.find((c) => c.families?.includes(p.slug));
                const done = CHECK_ITEMS.filter((i) => ch[p.slug]?.[i.id]).length;
                return (
                  <tr key={p.slug} className="border-t border-rule">
                    <td className="py-3 pr-3"><strong className="block">{pick(p.title, lang)}</strong><span className="text-[13px] text-fg-muted">{pick(p.host, lang)}</span></td>
                    <td className="py-3 pr-3">${ed[p.slug]?.price ?? p.pricePerPersonUsd}</td>
                    <td className="py-3 pr-3">{done}/{CHECK_ITEMS.length}</td>
                    <td className="py-3 pr-3">
                      <select value={cur?.id ?? ""} onChange={(e) => assign(p.slug, e.target.value)} className="field h-10 py-0 text-[14px]">
                        <option value="">{tx("— не назначен —", "— none —")}</option>
                        {curators.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </td>
                    <td className="py-3">
                      <input type="checkbox" checked={!ed[p.slug]?.hidden} onChange={(e) => saveEdit(p.slug, { hidden: !e.target.checked })} className="h-5 w-5 accent-[#2F7D4A]" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Block>

      <Block title={tx("Пользователи", "Users")}>
        <ul className="m-0 grid list-none gap-2 p-0">
          {users.map((u) => (
            <li key={u.id} className="flex flex-col gap-2 rounded-[14px] border border-rule bg-paper p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <span className="min-w-0 sm:flex-1">
                <strong className="block text-[15px]">{u.name}{u.id === me.id ? ` (${tx("вы", "you")})` : ""}</strong>
                <span className="block truncate text-[13px] text-fg-muted">{u.email}{u.phone ? ` · ${u.phone}` : ""}</span>
              </span>
              <select value={u.role} disabled={u.id === me.id} onChange={(e) => patch(u.id, (x) => ({ ...x, role: e.target.value as Role }))} className="field h-10 w-full flex-none py-0 text-[14px] sm:!w-[220px]">
                {(["guest", "host", "curator", "admin"] as Role[]).map((r) => <option key={r} value={r}>{pick(ROLE_LABEL[r], lang)}</option>)}
              </select>
            </li>
          ))}
        </ul>
        <form onSubmit={addCurator} className="mt-5 grid gap-3 rounded-[16px] bg-cream-2 p-4 sm:grid-cols-[1fr_1fr_1fr_160px_auto]">
          <input name="name" required placeholder={tx("Имя", "Name")} className="field" />
          <input name="email" type="email" required placeholder={tx("Почта", "Email")} className="field" />
          <input name="phone" placeholder={tx("Телефон", "Phone")} className="field" />
          <select name="role" defaultValue="curator" className="field">
            <option value="curator">{pick(ROLE_LABEL.curator, lang)}</option>
            <option value="admin">{pick(ROLE_LABEL.admin, lang)}</option>
            <option value="host">{pick(ROLE_LABEL.host, lang)}</option>
          </select>
          <button className={btnDark}>{tx("Добавить", "Add")}</button>
        </form>
        {msg && <p className="m-0 mt-3 text-[14px] font-semibold text-[#2F7D4A]">{msg}</p>}
      </Block>

      <Block
        title={tx("Все брони", "All bookings")}
        right={
          <div className="flex flex-wrap gap-1.5">
            {STATUSES.map((s) => (
              <button key={s} type="button" onClick={() => setFilter(s)} className={`${btnGhost} h-8 px-3 text-[13px] ${filter === s ? "!border-[#C8102E] !bg-[#C8102E] !text-white" : ""}`}>
                {s === "all" ? tx("Все", "All") : s === "new" ? tx("Новые", "New") : s === "confirmed" ? tx("Подтв.", "Confirmed") : s === "done" ? tx("Состоялись", "Done") : s === "declined" ? tx("Откл.", "Declined") : tx("Отмен.", "Cancelled")}
              </button>
            ))}
          </div>
        }
      >
        <ul className="m-0 grid list-none gap-3 p-0">
          {bookings.filter((b) => filter === "all" || b.status === filter).map((b) => (
            <BookingRow key={b.code} b={b} actions={b.status === "new" ? <button type="button" onClick={() => setStatus(b.code, "cancelled")} className={btnGhost}>{tx("Отменить", "Cancel")}</button> : undefined} />
          ))}
        </ul>
      </Block>
    </div>
  );
}
