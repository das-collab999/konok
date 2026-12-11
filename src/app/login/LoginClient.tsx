"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PLACES } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { DEMO_PASS, ROLE_LABEL, login, loginDemo, register, type Role } from "@/lib/auth";
import { PageHead } from "@/components/PageHead";
import { Icon, type IconName } from "@/components/ui";

const DEMO_ROLES: { role: Role; icon: IconName }[] = [
  { role: "guest", icon: "user" },
  { role: "host", icon: "bed" },
  { role: "curator", icon: "shield" },
  { role: "admin", icon: "book" },
];

export function LoginClient() {
  const { lang } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);
  const router = useRouter();
  const [tab, setTab] = useState<"in" | "up">("in");
  const [role, setRole] = useState<"guest" | "host">("guest");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const go = () => router.push("/account/");

  const onLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const u = await login(String(f.get("email")), String(f.get("password")));
    setBusy(false);
    if (!u) return setErr(tx("Неверная почта или пароль", "Wrong email or password"));
    go();
  };

  const onRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password.length < 6) return setErr(tx("Пароль — минимум 6 символов", "Password must be at least 6 characters"));
    setBusy(true);
    const r = await register({
      name: String(f.get("name")),
      email: String(f.get("email")),
      phone: String(f.get("phone") ?? ""),
      password,
      role,
      place: role === "host" ? String(f.get("place") ?? "") || undefined : undefined,
    });
    setBusy(false);
    if (r.error) return setErr(tx("Такая почта уже зарегистрирована", "This email is already registered"));
    go();
  };

  const tabBtn = (id: "in" | "up", label: string) => (
    <button
      type="button"
      onClick={() => { setTab(id); setErr(""); }}
      className={`h-11 flex-1 cursor-pointer rounded-full border-0 text-[15px] font-semibold transition-colors ${tab === id ? "bg-[#C8102E] text-white" : "bg-transparent text-fg-muted hover:text-fg"}`}
    >
      {label}
    </button>
  );

  return (
    <>
      <PageHead
        eyebrow={tx("Личный кабинет", "Account")}
        title={tx("Вход и регистрация", "Sign in or sign up")}
        sub={tx("Один вход для туристов, хозяев юрт, кураторов и администраторов.", "One sign-in for travellers, yurt hosts, curators and admins.")}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-[1100px] items-start gap-8 px-5 sm:px-10 lg:grid-cols-[1fr_420px]">
          <div className="surface p-6 sm:p-8">
            <div className="flex gap-1 rounded-full bg-cream-2 p-1">
              {tabBtn("in", tx("Вход", "Sign in"))}
              {tabBtn("up", tx("Регистрация", "Sign up"))}
            </div>

            {tab === "in" ? (
              <form onSubmit={onLogin} className="mt-6 grid gap-4">
                <label className="grid gap-1.5 text-[14px] font-semibold">
                  {tx("Почта", "Email")}
                  <input name="email" type="email" required autoComplete="email" className="field" />
                </label>
                <label className="grid gap-1.5 text-[14px] font-semibold">
                  {tx("Пароль", "Password")}
                  <input name="password" type="password" required autoComplete="current-password" className="field" />
                </label>
                {err && <p className="m-0 text-[14px] font-semibold text-[#B0141F]">{err}</p>}
                <button disabled={busy} className="pill pill-accent h-12 w-full cursor-pointer text-[15px]">{tx("Войти", "Sign in")}</button>
              </form>
            ) : (
              <form onSubmit={onRegister} className="mt-6 grid gap-4">
                <div className="grid grid-cols-2 gap-2">
                  {(["guest", "host"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      aria-pressed={role === r}
                      className={`flex cursor-pointer flex-col items-start gap-1 rounded-[16px] border p-4 text-left transition-colors ${role === r ? "border-[#F2B01E] bg-[#FCEFD2]" : "border-rule bg-paper hover:border-[#F2B01E]"}`}
                    >
                      <Icon name={r === "guest" ? "user" : "bed"} size={22} strokeWidth={1.7} className="text-ink" />
                      <strong className="text-[15px]">{pick(ROLE_LABEL[r], lang)}</strong>
                      <span className="text-[13px] leading-snug text-fg-muted">
                        {r === "guest" ? tx("Бронирую юрты и гостевые дома", "I book yurts and guesthouses") : tx("Принимаю гостей в юрте или доме", "I host guests in a yurt or house")}
                      </span>
                    </button>
                  ))}
                </div>
                <label className="grid gap-1.5 text-[14px] font-semibold">
                  {tx("Имя", "Name")}
                  <input name="name" required autoComplete="name" className="field" />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    {tx("Почта", "Email")}
                    <input name="email" type="email" required autoComplete="email" className="field" />
                  </label>
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    {tx("Телефон", "Phone")}
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+996" className="field" />
                  </label>
                </div>
                {role === "host" && (
                  <label className="grid gap-1.5 text-[14px] font-semibold">
                    {tx("Ваше место", "Your place")}
                    <select name="place" className="field" defaultValue="">
                      <option value="">{tx("Нового места ещё нет на сайте — куратор свяжется", "My place isn't listed yet — a curator will call")}</option>
                      {PLACES.map((p) => <option key={p.slug} value={p.slug}>{pick(p.title, lang)}</option>)}
                    </select>
                  </label>
                )}
                <label className="grid gap-1.5 text-[14px] font-semibold">
                  {tx("Пароль", "Password")}
                  <input name="password" type="password" required minLength={6} autoComplete="new-password" className="field" />
                </label>
                {err && <p className="m-0 text-[14px] font-semibold text-[#B0141F]">{err}</p>}
                <button disabled={busy} className="pill pill-accent h-12 w-full cursor-pointer text-[15px]">{tx("Создать аккаунт", "Create account")}</button>
                <p className="m-0 text-[13px] text-fg-subtle">{tx("Кураторов и администраторов добавляет администратор Конока.", "Curators and admins are added by a Konok administrator.")}</p>
              </form>
            )}
          </div>

          <aside className="flex flex-col gap-4 rounded-[24px] border border-[rgba(249,200,14,.22)] bg-[linear-gradient(160deg,#C8102E,#9B0C24)] p-6 text-white sm:p-7">
            <span className="eyebrow eyebrow-light">{tx("Для показа", "For the demo")}</span>
            <h2 className="display m-0 text-[24px] leading-tight">{tx("Войти в один клик", "One-click sign-in")}</h2>
            <div className="grid gap-2">
              {DEMO_ROLES.map(({ role: r, icon }) => (
                <button
                  key={r}
                  type="button"
                  onClick={async () => { await loginDemo(r); go(); }}
                  className="flex cursor-pointer items-center gap-3 rounded-[14px] border border-white/10 bg-white/[.05] px-4 py-3 text-left text-white hover:border-[rgba(249,200,14,.5)]"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-[rgba(249,200,14,.14)] text-gold"><Icon name={icon} size={18} strokeWidth={1.8} /></span>
                  <strong className="text-[15px]">{pick(ROLE_LABEL[r], lang)}</strong>
                  <Icon name="arrow" size={16} strokeWidth={2} className="ml-auto text-white/50" />
                </button>
              ))}
            </div>
            <p className="m-0 text-[13px] leading-relaxed text-white/60">
              {tx(`Демо-режим: аккаунты хранятся только в этом браузере. Пароль демо-аккаунтов — ${DEMO_PASS}.`, `Demo mode: accounts live only in this browser. Demo password — ${DEMO_PASS}.`)}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
