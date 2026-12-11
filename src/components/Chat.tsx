"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PLACES } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { useAuth, type User } from "@/lib/auth";
import { chats, markRead, sendChat, unread, useStore, type Chat } from "@/lib/demoStore";

const tr = (lang: string, ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);

/** Переписка: пузыри сообщений и поле ввода. side — кто смотрит. */
export function ChatThread({ chat, slug, guest, side, me, hostName }: { chat?: Chat; slug: string; guest: { id: string; name: string }; side: "guest" | "host"; me: User; hostName: string }) {
  const { lang } = useLang();
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const n = chat?.messages.length ?? 0;
  useEffect(() => { if (chat) markRead(chat.id, side); box.current?.scrollTo({ top: 1e6 }); }, [chat, n, side]);
  const send = () => {
    if (!text.trim()) return;
    sendChat(slug, guest, side, side === "host" ? hostName : me.name, text);
    setText("");
  };
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={box} className="flex min-h-[220px] flex-1 flex-col gap-2.5 overflow-y-auto bg-cream px-4 py-4">
        {!n && <p className="m-0 self-center py-8 text-center text-[14px] text-fg-subtle">{tr(lang, "Напишите первым — хозяин ответит здесь.", "Say hello — the host will reply here.")}</p>}
        {chat?.messages.map((m, i) => (
          <div key={i} className={`max-w-[82%] rounded-[16px] px-4 py-2.5 text-[14.5px] leading-relaxed ${m.from === side ? "self-end rounded-br-[6px] bg-[#C8102E] text-white" : "self-start rounded-bl-[6px] border border-rule bg-paper"}`}>
            <small className={`block text-[11.5px] font-semibold ${m.from === side ? "text-[#FFE38A]" : "text-fg-subtle"}`}>{m.name} · {m.at.slice(5)}</small>
            {m.text}
          </div>
        ))}
      </div>
      <div className="flex gap-2 border-t border-rule bg-paper p-3">
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={tr(lang, "Сообщение…", "Message…")} className="field h-11 flex-1" />
        <button type="button" onClick={send} className="inline-flex h-11 cursor-pointer items-center rounded-full border-0 bg-[#F2B01E] px-5 text-[14px] font-semibold text-[#3A0A10]">
          {tr(lang, "Отправить", "Send")}
        </button>
      </div>
    </div>
  );
}

/** Кнопка «Написать хозяину» на странице места: открывает чат снизу экрана. */
export function ChatWithHost({ slug, hostName }: { slug: string; hostName: string }) {
  const { lang } = useLang();
  const { user } = useAuth();
  const tick = useStore();
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState<Chat | undefined>();
  useEffect(() => { if (user) setChat(chats().find((c) => c.id === `${slug}:${user.id}`)); }, [user, slug, tick]);
  const place = PLACES.find((p) => p.slug === slug);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="pill pill-ghost h-11 cursor-pointer gap-2 px-4 text-[14px]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>
        {tr(lang, "Написать хозяину", "Message the host")}
      </button>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 sm:items-center" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <div className="flex h-[78vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-[24px] bg-paper sm:h-[600px] sm:rounded-[24px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 bg-[#C8102E] px-5 py-4 text-white">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[rgba(249,200,14,.2)] font-bold text-[#F9C80E]">{hostName.replace(/^Семья /, "").slice(0, 1)}</span>
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-[15.5px]">{hostName}</strong>
                <span className="block truncate text-[12.5px] text-white/75">{place ? pick(place.title, lang) : ""}</span>
              </span>
              <button type="button" onClick={() => setOpen(false)} className="h-9 w-9 cursor-pointer rounded-full border-0 bg-white/15 text-[18px] text-white" aria-label="×">×</button>
            </div>
            {user ? (
              <ChatThread chat={chat} slug={slug} guest={{ id: user.id, name: user.name }} side="guest" me={user} hostName={hostName} />
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="m-0 text-[15px] text-fg-muted">{tr(lang, "Войдите, чтобы написать хозяину. Ответ придёт сюда и в ваш кабинет.", "Sign in to message the host. The reply will appear here and in your account.")}</p>
                <Link href="/login/" className="pill pill-accent">{tr(lang, "Войти", "Sign in")}</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Список переписок в кабинете (у туриста — с хозяевами, у хозяина — с гостями). */
export function ChatInbox({ me, side, slugs }: { me: User; side: "guest" | "host"; slugs?: string[] }) {
  const { lang } = useLang();
  const tick = useStore();
  const [list, setList] = useState<Chat[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const key = (slugs ?? []).join(",");
  useEffect(() => {
    const mine = key.split(",");
    setList(chats().filter((c) => (side === "guest" ? c.guestId === me.id : mine.includes(c.slug))).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
  }, [me.id, side, key, tick]);
  if (!list.length) return <p className="m-0 rounded-[14px] bg-cream-2 px-4 py-4 text-[14.5px] text-fg-muted">{tr(lang, "Сообщений пока нет. Написать хозяину можно на странице любого места.", "No messages yet. You can message a host from any place page.")}</p>;
  return (
    <ul className="m-0 grid list-none gap-3 p-0">
      {list.map((c) => {
        const place = PLACES.find((p) => p.slug === c.slug);
        const host = place ? pick(place.host, lang) : "";
        const u = unread(c, side);
        const last = c.messages[c.messages.length - 1];
        return (
          <li key={c.id} className="overflow-hidden rounded-[16px] border border-rule bg-paper">
            <button type="button" onClick={() => setOpen(open === c.id ? null : c.id)} className="flex w-full cursor-pointer items-center gap-3 border-0 bg-transparent p-4 text-left">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#C8102E] font-bold text-[#F9C80E]">{(side === "guest" ? host.replace(/^Семья /, "") : c.guestName).slice(0, 1)}</span>
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-[15px] text-ink-2">{side === "guest" ? host : c.guestName}</strong>
                <span className="block truncate text-[13px] text-fg-muted">{last ? `${last.name}: ${last.text}` : ""}</span>
              </span>
              {u > 0 && <span className="inline-grid h-6 min-w-6 place-items-center rounded-full bg-[#C8102E] px-1.5 text-[12px] font-bold text-white">{u}</span>}
            </button>
            {open === c.id && (
              <div className="flex h-[380px] flex-col border-t border-rule">
                <ChatThread chat={c} slug={c.slug} guest={{ id: c.guestId, name: c.guestName }} side={side} me={me} hostName={host} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
