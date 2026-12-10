"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { LangPicker } from "./LangPicker";
import { Icon, Tunduk, type IconName } from "./ui";

export function Header() {
  const { t } = useLang();
  const path = usePathname() ?? "/";
  const nav = "inline-flex h-11 items-center text-[14px] font-semibold text-fg-muted no-underline transition-colors hover:text-ink";

  return (
    <header className="sticky top-0 z-50 border-b border-rule/70 bg-cream/90 backdrop-blur-[14px]">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-5 px-5 sm:h-[76px] sm:px-10">
        <Link href="/" className="flex h-11 items-center gap-2.5 text-fg no-underline">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[11px] bg-[linear-gradient(135deg,var(--color-ink),var(--color-teal))] text-white sm:h-[38px] sm:w-[38px]">
            <Tunduk size={20} strokeWidth={1.6} />
          </span>
          <span className="flex flex-col leading-[1.05]">
            <strong className="text-[16px] font-bold uppercase tracking-[0.06em] text-ink">Конок</strong>
            <small className="hidden text-[11.5px] font-semibold text-fg-muted sm:block">Кыргызстан</small>
          </span>
        </Link>

        <nav aria-label={t.common.sections} className="hidden items-center gap-5 lg:flex xl:gap-6">
          {[
            { href: "/stays/", label: t.nav.stays },
            { href: "/map/", label: t.common.mapPage },
            { href: "/guide/", label: t.nav.guide },
            { href: "/trip/", label: t.nav.trip },
            { href: "/history/", label: t.common.history },
            { href: "/stories/", label: t.common.stories },
            { href: "/experiences/", label: t.nav.experiences },
            { href: "/bookings/", label: t.nav.bookings },
            { href: "/hosts/", label: t.nav.hosts },
          ].map((i) => {
            const on = path === i.href || (i.href !== "/" && path.startsWith(i.href));
            return (
              <Link key={i.href} href={i.href} className={`${nav} ${on ? "!text-teal" : ""}`} aria-current={on ? "page" : undefined}>
                {i.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LangPicker />
          <span className="hidden sm:block lg:hidden xl:block">
            <Link href="/stays/" className="pill pill-solid h-11 px-6">{t.nav.search}</Link>
          </span>
        </div>
      </div>
    </header>
  );
}

/** Нижняя панель на телефоне: пять понятных вкладок, всегда под рукой. */
export function TabBar() {
  const { t } = useLang();
  const path = usePathname() ?? "/";

  const items: { href: string; label: string; icon: IconName; active: boolean }[] = [
    { href: "/stays/", label: t.nav.stays, icon: "bed", active: path.startsWith("/stays") || path.startsWith("/place") },
    { href: "/map/", label: t.common.mapPage, icon: "pin", active: path.startsWith("/map") },
    { href: "/guide/", label: t.nav.guide, icon: "book", active: path.startsWith("/guide") },
    { href: "/trip/", label: t.nav.trip, icon: "calendar", active: path.startsWith("/trip") },
    { href: "/bookings/", label: t.nav.bookings, icon: "check", active: path.startsWith("/bookings") },
  ];

  return (
    <nav
      aria-label={t.common.sections}
      className="sticky bottom-0 z-50 grid grid-cols-5 border-t border-rule bg-cream/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          className="flex h-[66px] flex-col items-center justify-center gap-1.5 px-1 text-center no-underline"
        >
          <span
            className={`flex h-9 w-12 items-center justify-center rounded-2xl transition-colors ${
              i.active ? "bg-ink text-white" : "text-fg-muted"
            }`}
          >
            <Icon name={i.icon} size={20} strokeWidth={1.7} />
          </span>
          <span className={`text-[11px] leading-none ${i.active ? "font-semibold text-ink" : "text-fg-muted"}`}>
            {i.label}
          </span>
        </Link>
      ))}
    </nav>
  );
}

export function Footer() {
  const { t } = useLang();
  const link = "inline-flex h-10 items-center text-[14px] text-on-dark-muted no-underline transition-colors hover:text-[#8ee3d9]";

  return (
    <footer className="mt-24 bg-ink-2 text-on-dark-muted">
      <div className="mx-auto max-w-[1280px] px-5 py-9 sm:py-14 sm:px-10">
        <div className="flex flex-wrap items-start justify-between gap-12">
          <div className="max-w-[340px]">
            <div className="flex items-center gap-3 text-on-dark">
              <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[11px] bg-[linear-gradient(135deg,var(--color-ink),var(--color-teal))] text-white">
                <Tunduk size={20} strokeWidth={1.6} />
              </span>
              <span className="flex flex-col leading-[1.05]">
                <strong className="text-[16px] font-bold uppercase tracking-[0.06em] text-white">Конок</strong>
                <small className="text-[11.5px] font-semibold text-on-dark-muted">Кыргызстан</small>
              </span>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed">{t.common.footerNote}</p>
          </div>

          <div className="flex flex-wrap gap-x-14 gap-y-10">
            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold text-white">{t.common.sections}</span>
              <Link href="/stays/" className={link}>{t.nav.stays}</Link>
              <Link href="/map/" className={link}>{t.common.mapPage}</Link>
              <Link href="/guide/" className={link}>{t.nav.guide}</Link>
              <Link href="/trip/" className={link}>{t.nav.trip}</Link>
              <Link href="/history/" className={link}>{t.common.history}</Link>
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

        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-[13px] text-white/60">
          <span>© 2027 Конок · Бишкек</span>
          <span>{t.common.demo}</span>
        </div>
      </div>
    </footer>
  );
}
