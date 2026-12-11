"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { pick } from "@/lib/i18n";
import { ROLE_LABEL, logout, useAuth } from "@/lib/auth";
import { KonokLogo } from "@/components/ethno";
import { GuestPanel } from "./GuestPanel";
import { HostPanel } from "./HostPanel";
import { CuratorPanel } from "./CuratorPanel";
import { AdminPanel } from "./AdminPanel";
import { useTx } from "./parts";

export function AccountClient() {
  const { user, ready } = useAuth();
  const { lang, tx } = useTx();
  const router = useRouter();

  useEffect(() => {
    if (ready && !user) router.replace("/login/");
  }, [ready, user, router]);

  if (!user) return <div className="min-h-[60vh]" />;

  return (
    <>
      <section className="pine-band">
        <div className="mx-auto flex w-full max-w-[1220px] flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-12">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 flex-none items-center justify-center rounded-[18px] bg-[rgba(246,196,83,.14)] font-display text-[26px] font-semibold text-gold">
              {user.name.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <span className="eyebrow eyebrow-light">{pick(ROLE_LABEL[user.role], lang)}</span>
              <h1 className="display m-0 mt-1 text-[clamp(26px,3.4vw,38px)] text-white">{tx("Салам", "Salam")}, {user.name}</h1>
              <p className="m-0 mt-1 truncate text-[14px] text-white/60">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <KonokLogo id="acc-logo" size={44} />
            <button type="button" onClick={() => { logout(); router.push("/"); }} className="pill pill-light h-11 cursor-pointer px-5 text-[14px]">
              {tx("Выйти", "Sign out")}
            </button>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
          <p className="m-0 mb-6 rounded-[14px] border border-[rgba(212,144,10,.35)] bg-[#FCEFD2] px-4 py-3 text-[14px] text-ink-2">
            {tx("Демо-режим: аккаунты и изменения хранятся только в этом браузере. Брони других гостей — примеры.", "Demo mode: accounts and changes live only in this browser. Other guests' bookings are examples.")}
          </p>
          {user.role === "guest" && <GuestPanel me={user} />}
          {user.role === "host" && <HostPanel me={user} />}
          {user.role === "curator" && <CuratorPanel me={user} />}
          {user.role === "admin" && <AdminPanel me={user} />}
        </div>
      </section>
    </>
  );
}
