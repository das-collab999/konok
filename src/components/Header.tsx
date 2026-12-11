"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PLACES } from "@/data/places";
import { useFavourites } from "@/lib/favourites";
import { pick, useLang } from "@/lib/i18n";
import { LangPicker } from "./LangPicker";
import { Icon } from "./ui";
import { KonokLogo } from "./ethno";
import { useAuth } from "@/lib/auth";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Плитка раздела «Путешествие»: иконка из набора нижней панели и название. */
function TravelTile({ href, label, icon, on, onClick }: { href: string; label: string; icon: string; on: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-[14px] px-3.5 py-3 text-[15px] font-semibold no-underline transition-colors ${on ? "bg-[#C8102E] text-white" : "bg-cream text-fg hover:bg-cream-2"}`}
    >
      <span
        aria-hidden="true"
        className={`block h-[22px] w-[22px] flex-none ${on ? "bg-[#F9C80E]" : "bg-[#C8102E]"}`}
        style={{ WebkitMask: `url(${BASE}/icons/tab-${icon}.png) center/contain no-repeat`, mask: `url(${BASE}/icons/tab-${icon}.png) center/contain no-repeat` }}
      />
      {label}
    </Link>
  );
}

export function Header() {
  const { lang, t } = useLang();
  const path = usePathname() ?? "/";
  const fav = useFavourites();
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const { user } = useAuth();
  const enter = lang === "en" || lang === "zh" ? "Sign in" : "Войти";
  const cabinet = lang === "en" || lang === "zh" ? "Account" : "Кабинет";
  const [scrolled, setScrolled] = useState(false);
  const nav = "inline-flex h-11 items-center text-[14px] font-semibold text-fg-muted no-underline transition-colors hover:text-ink";

  useEffect(() => { setMenu(false); setDrawer(false); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const en = lang === "en" || lang === "zh";
  const travelLabel = lang === "zh" ? "旅行" : en ? "Travel" : "Путешествие";
  const aboutLabel = lang === "zh" ? "关于我们" : en ? "About us" : "О нас";
  const travel = [
    { href: "/stays/", label: t.nav.stays, icon: "bed" },
    { href: "/map/", label: t.common.mapPage, icon: "map" },
    { href: "/guide/", label: t.nav.guide, icon: "guide" },
    { href: "/trip/", label: t.nav.trip, icon: "trip" },
  ];
  const travelOn = travel.some((i) => path.startsWith(i.href)) || path.startsWith("/travel") || path.startsWith("/place");
  const links = [
    { href: "/history/", label: t.common.history },
    { href: "/stories/", label: t.common.stories },
    { href: "/experiences/", label: t.nav.experiences },
    { href: "/bookings/", label: t.nav.bookings },
    { href: "/hosts/", label: t.nav.hosts },
    { href: "/about/", label: aboutLabel },
  ];
  const [drop, setDrop] = useState(false);
  const saved = PLACES.filter((p) => fav.has(p.slug));

  return (
    <>
    <header className={`sticky top-0 z-50 border-b border-rule/70 backdrop-blur-[14px] transition-shadow ${scrolled ? "bg-cream/[.97] shadow-[0_4px_16px_rgba(94,10,18,.06)]" : "bg-cream/[.88]"}`}>
      <div className="relative mx-auto flex h-16 max-w-[1220px] items-center justify-between gap-5 px-5 sm:h-[76px] sm:px-10">
        <Link href="/" className="flex h-11 flex-none items-center gap-2.5 text-fg no-underline">
          <KonokLogo id="logo-head" size={40} />
          <span className="flex flex-col leading-[1.05]">
            <strong className="text-[16px] font-bold uppercase tracking-[0.06em] text-ink">Конок</strong>
            <small className="text-[11.5px] font-semibold text-fg-muted">Кыргызстан</small>
          </span>
        </Link>

        <nav aria-label={t.common.sections} className="hidden items-center gap-5 whitespace-nowrap min-[1360px]:flex">
          <div className="relative" onMouseLeave={() => setDrop(false)}>
            <button
              type="button"
              onClick={() => setDrop((v) => !v)}
              onMouseEnter={() => setDrop(true)}
              aria-expanded={drop}
              className={`${nav} cursor-pointer gap-1.5 border-0 bg-transparent p-0 ${travelOn ? "!text-teal" : ""}`}
            >
              {travelLabel}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className={`transition-transform ${drop ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {drop && (
              <div className="absolute left-1/2 top-full z-10 w-[420px] -translate-x-1/2 pt-2">
                <div className="grid grid-cols-2 gap-2 rounded-[18px] border border-rule bg-paper p-2.5 shadow-[0_18px_44px_rgba(94,10,18,.14)]">
                  {travel.map((i) => <TravelTile key={i.href} {...i} on={path.startsWith(i.href)} onClick={() => setDrop(false)} />)}
                </div>
              </div>
            )}
          </div>
          {links.map((i) => {
            const on = path === i.href || (i.href !== "/" && path.startsWith(i.href));
            return (
              <Link key={i.href} href={i.href} className={`${nav} ${on ? "!text-teal" : ""}`} aria-current={on ? "page" : undefined}>
                {i.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <LangPicker />
          <button
            type="button" onClick={() => setDrawer(true)}
            className="hidden h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-rule bg-paper px-3.5 text-[14px] font-semibold transition-[border-color,box-shadow] hover:border-teal hover:shadow-[0_4px_16px_rgba(94,10,18,.06)] sm:inline-flex"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="text-teal" aria-hidden="true">
              <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
            </svg>
            {t.common.favourites}
            <span className="inline-grid h-[22px] min-w-[22px] place-items-center rounded-full bg-ink px-1.5 text-[12px] text-white">{fav.list.length}</span>
          </button>
          <Link
            href={user ? "/account/" : "/login/"}
            aria-label={user ? cabinet : enter}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-[#C8102E] pl-1.5 pr-1.5 text-[14px] font-semibold text-white no-underline transition-colors hover:bg-[#9B0C24] sm:pr-4"
          >
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[rgba(249,200,14,.18)] text-[13px] font-bold text-gold">
              {user ? user.name.slice(0, 1).toUpperCase() : <Icon name="user" size={15} strokeWidth={2} />}
            </span>
            <span className="hidden sm:inline">{user ? cabinet : enter}</span>
          </Link>
          <button
            type="button" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-label={t.common.sections}
            className="flex h-[42px] w-[42px] cursor-pointer flex-col justify-between rounded-[10px] border border-rule bg-paper px-2 py-[11px] min-[1360px]:hidden"
          >
            <span className={`block h-0.5 w-full rounded bg-ink transition-transform ${menu ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-0.5 w-full rounded bg-ink transition-opacity ${menu ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-full rounded bg-ink transition-transform ${menu ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* меню на телефоне, как в NOMAD: выпадает под шапкой */}
      {menu && (
        <nav className="absolute inset-x-0 top-full flex max-h-[calc(100vh-64px)] flex-col gap-1 overflow-y-auto border-b border-rule bg-paper px-5 py-4 shadow-[0_14px_36px_rgba(94,10,18,.1)] min-[1360px]:hidden">
          <Link href="/travel/" className="flex h-10 items-center px-3 text-[13px] font-bold uppercase tracking-[0.1em] text-teal no-underline">{travelLabel}</Link>
          <div className="mb-2 grid grid-cols-2 gap-2">
            {travel.map((i) => <TravelTile key={i.href} {...i} on={path.startsWith(i.href)} onClick={() => setMenu(false)} />)}
          </div>
          {links.map((i) => (
            <Link key={i.href} href={i.href} className="flex h-11 items-center justify-between rounded-[10px] px-3 text-[15.5px] font-semibold text-fg no-underline hover:bg-cream">
              {i.label}
              <Icon name="arrow" size={15} strokeWidth={1.8} className="text-teal" />
            </Link>
          ))}
          <button type="button" onClick={() => { setMenu(false); setDrawer(true); }} className="mt-1 flex h-11 cursor-pointer items-center justify-between rounded-[10px] bg-cream px-3 text-[15.5px] font-semibold sm:hidden">
            {t.common.favourites}
            <span className="inline-grid h-[22px] min-w-[22px] place-items-center rounded-full bg-ink px-1.5 text-[12px] text-white">{fav.list.length}</span>
          </button>
        </nav>
      )}
    </header>

    {/* «Мой маршрут»: выезжающая справа панель с сохранёнными местами */}
    {drawer && (
      <div className="fixed inset-0 z-[150] flex justify-end bg-[rgba(58,6,11,.65)] backdrop-blur-[5px]" onClick={() => setDrawer(false)} role="dialog" aria-modal="true" aria-label={t.common.favourites}>
        <div className="flex h-full w-[min(440px,100%)] flex-col bg-paper shadow-[0_24px_60px_rgba(46,5,10,.24)]" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between border-b border-rule px-[22px] py-5">
            <div>
              <span className="eyebrow">{t.common.onlyFavourites}</span>
              <h3 className="display m-0 text-[24px]">{t.common.favourites}</h3>
            </div>
            <button type="button" onClick={() => setDrawer(false)} aria-label="×" className="grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-full border border-rule bg-paper text-[20px] leading-none">×</button>
          </div>
          <div className="flex-1 overflow-y-auto px-[22px] py-[18px]">
            {saved.length === 0 ? (
              <p className="m-0 text-[15px] leading-relaxed text-fg-muted">{t.common.noFavourites}</p>
            ) : saved.map((p) => (
              <div key={p.slug} className="mb-2.5 flex items-center justify-between gap-3 rounded-[10px] border border-rule bg-cream px-3.5 py-3">
                <Link href={`/place/${p.slug}/`} className="min-w-0 text-fg no-underline">
                  <strong className="block truncate text-[15px]">{pick(p.title, lang)}</strong>
                  <small className="text-[13px] text-fg-muted">{pick(p.place, lang)} · ${p.pricePerPersonUsd}</small>
                </Link>
                <button type="button" onClick={() => fav.toggle(p.slug)} className="cursor-pointer px-2 py-1 text-[18px] font-bold text-[#b91c1c]" aria-label="−">×</button>
              </div>
            ))}
          </div>
          <div className="flex justify-between gap-3 border-t border-rule bg-cream px-[22px] py-4">
            <button type="button" onClick={() => saved.forEach((p) => fav.toggle(p.slug))} className="pill pill-ghost h-10 cursor-pointer px-4 text-[14px]">{t.common.reset}</button>
            <Link href="/stays/" className="pill pill-accent h-10 px-5 text-[14px]">{t.common.allStays}</Link>
          </div>
        </div>
      </div>
    )}
    </>
  );
}


/** Нижняя панель на телефоне: пять понятных вкладок, всегда под рукой. */
export function TabBar() {
  const { t } = useLang();
  const path = usePathname() ?? "/";

  const items: { href: string; label: string; icon: string; active: boolean }[] = [
    { href: "/stays/", label: t.nav.stays, icon: "bed", active: path.startsWith("/stays") || path.startsWith("/place") },
    { href: "/map/", label: t.common.mapPage, icon: "map", active: path.startsWith("/map") },
    { href: "/guide/", label: t.nav.guide, icon: "guide", active: path.startsWith("/guide") },
    { href: "/trip/", label: t.nav.trip, icon: "trip", active: path.startsWith("/trip") },
    { href: "/bookings/", label: t.nav.bookings, icon: "bookings", active: path.startsWith("/bookings") },
  ];

  return (
    <nav
      aria-label={t.common.sections}
      className="sticky bottom-0 z-50 px-3 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2 lg:hidden"
    >
      <div className="grid grid-cols-5 rounded-[22px] border border-[rgba(249,200,14,.22)] bg-[#C8102E]/[.96] p-1.5 shadow-[0_12px_32px_rgba(110,8,24,.35)] backdrop-blur-xl">
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            aria-current={i.active ? "page" : undefined}
            className={`flex h-[58px] flex-col items-center justify-center gap-1 rounded-[16px] px-1 text-center no-underline transition-colors ${
              i.active ? "bg-[rgba(249,200,14,.14)]" : "hover:bg-white/[.05]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`block h-[23px] w-[23px] ${i.active ? "bg-gold" : "bg-white/80"}`}
              style={{ WebkitMask: `url(${BASE}/icons/tab-${i.icon}.png) center/contain no-repeat`, mask: `url(${BASE}/icons/tab-${i.icon}.png) center/contain no-repeat` }}
            />
            <span className={`text-[10px] leading-none tracking-[-0.01em] ${i.active ? "font-semibold text-gold" : "text-white/80"}`}>
              {i.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  const link = "inline-flex h-9 items-center text-[14px] text-on-dark-muted no-underline transition-colors hover:text-[#F8D98A]";

  return (
    <footer className="bg-[#C8102E] text-on-dark-muted">
      <div className="mx-auto max-w-[1220px] px-5 pb-7 pt-14 sm:px-10">
        <div className="grid gap-8 border-b border-white/[.12] pb-9 md:grid-cols-[1.5fr_2fr]">
          <div className="max-w-[340px]">
            <div className="flex items-center gap-3 text-on-dark">
              <KonokLogo id="logo-foot" size={40} />
              <span className="flex flex-col leading-[1.05]">
                <strong className="text-[16px] font-bold uppercase tracking-[0.06em] text-white">Конок</strong>
                <small className="text-[11.5px] font-semibold text-on-dark-muted">Кыргызстан</small>
              </span>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed">{t.common.footerNote}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold text-white">{t.common.sections}</span>
              <Link href="/travel/" className={link}>{lang === "zh" ? "旅行" : lang === "en" ? "Travel" : "Путешествие"}</Link>
              <Link href="/stays/" className={link}>{t.nav.stays}</Link>
              <Link href="/map/" className={link}>{t.common.mapPage}</Link>
              <Link href="/guide/" className={link}>{t.nav.guide}</Link>
              <Link href="/trip/" className={link}>{t.nav.trip}</Link>
              <Link href="/history/" className={link}>{t.common.history}</Link>
              <Link href="/about/" className={link}>{lang === "zh" ? "关于我们" : lang === "en" ? "About us" : "О нас"}</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold text-white">{t.common.forGuests}</span>
              <Link href="/stories/" className={link}>{t.common.stories}</Link>
              <Link href="/experiences/" className={link}>{t.common.experiencesPage}</Link>
              <Link href="/bookings/" className={link}>{t.nav.bookings}</Link>
              <Link href="/guide/#help" className={link}>{t.guide.sections.help}</Link>
              <Link href="/photos/" className={link}>{t.common.photos}</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold text-white">{t.common.forHosts}</span>
              <Link href="/hosts/" className={link}>{t.hosts.title}</Link>
              <Link href="/hosts/#join" className={link}>{t.hosts.joinTitle}</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 pt-6 text-[13px] text-white/60">
          <span>© 2027 Конок · Бишкек</span>
          <span>{t.common.demo}</span>
        </div>
      </div>
    </footer>
  );
}
