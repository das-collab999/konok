"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { pick, useLang } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import { Medallion, Motif, OrnamentBand, Shyrdak, TermeBand, ZigzagBand } from "@/components/ethno";
import { DrawIn, Reveal, RevealItem } from "@/components/motion";
import { BUDGET, COMFORT, MONEY, PACK_GROUPS, RATES, RATES_ASOF, ROUTES, type Comfort } from "@/data/trip";
import { EMERGENCY } from "@/data/guide";
import { PLACES } from "@/data/places";

const IDS = ["routes", "budget", "pack", "money"] as const;
type Section = (typeof IDS)[number];

const PACK_KEY = "konok:pack";

/** «3 дня», но «7 дней» — иначе по-русски читается как ошибка. */
function daysWord(n: number, lang: string, fallback: string) {
  if (lang !== "ru" && lang !== "ky") return fallback;
  const d10 = n % 10;
  const d100 = n % 100;
  if (lang === "ky") return "күн";
  if (d10 === 1 && d100 !== 11) return "день";
  if (d10 >= 2 && d10 <= 4 && (d100 < 12 || d100 > 14)) return "дня";
  return "дней";
}

export function TripClient() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<Section>("routes");
  const [tabs, setTabs] = useState(false);
  useEffect(() => setTabs(true), []);
  const show = (id: Section) => !tabs || tab === id;

  /* ----------------------------------------------------- маршруты */
  const [route, setRoute] = useState(ROUTES[1].id);
  const current = ROUTES.find((r) => r.id === route) ?? ROUTES[1];
  const placeBySlug = useMemo(() => Object.fromEntries(PLACES.map((p) => [p.slug, p])), []);

  /* ------------------------------------------------------- бюджет */
  const [days, setDays] = useState(7);
  const [people, setPeople] = useState(2);
  const [comfort, setComfort] = useState<Comfort>("middle");
  const perDay = BUDGET.reduce((s, b) => s + b.usd[comfort], 0);
  // Машина делится на всех: со второго человека дорога дешевеет.
  const roadShare = people > 1 ? BUDGET[2].usd[comfort] * (1 - Math.min(0.45, (people - 1) * 0.18)) : BUDGET[2].usd[comfort];
  const perDayReal = perDay - BUDGET[2].usd[comfort] + roadShare;
  const perPerson = Math.round(perDayReal * days);
  const total = perPerson * people;

  /* -------------------------------------------------------- сборы */
  const allItems = useMemo(() => PACK_GROUPS.flatMap((g) => g.items.map((i) => i.id)), []);
  const [packed, setPacked] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PACK_KEY);
      if (raw) setPacked(JSON.parse(raw) as string[]);
    } catch { /* приватный режим — просто не запоминаем */ }
  }, []);
  const savePacked = (next: string[]) => {
    setPacked(next);
    try { localStorage.setItem(PACK_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const toggle = (id: string) => savePacked(packed.includes(id) ? packed.filter((x) => x !== id) : [...packed, id]);

  /* -------------------------------------------------------- деньги */
  const [cur, setCur] = useState("USD");
  const [amount, setAmount] = useState("100");
  const rate = RATES.find((r) => r.code === cur) ?? RATES[0];
  const som = Math.round((parseFloat(amount.replace(",", ".")) || 0) * rate.som);

  const fmt = (n: number) => n.toLocaleString(lang === "zh" ? "zh-CN" : lang === "en" ? "en-US" : "ru-RU");

  return (
    <>
      {/* ------------------------------------------------------- шапка */}
      <section className="border-b border-rule">
        <div className="mx-auto flex max-w-[1280px] gap-10 px-5 py-8 sm:py-12 sm:px-10">
          <Shyrdak id="trip-shyrdak" rows={5} className="hidden w-[92px] flex-none lg:block" />
          <div className="min-w-0">
            <span className="eyebrow flex items-center gap-2.5">
              <DrawIn duration={1200}><Motif name="kochkor" size={34} className="text-accent" /></DrawIn>
              {t.trip.eyebrow}
            </span>
            <h1 className="display m-0 mt-5 max-w-[16ch] text-[clamp(30px,5vw,52px)]">{t.trip.title}</h1>
            <p className="m-0 mt-6 max-w-[58ch] text-[17px] leading-relaxed text-fg-muted">{t.trip.sub}</p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- вкладки */}
      <nav aria-label={t.trip.title} className="sticky top-16 z-40 border-b border-rule bg-cream/95 backdrop-blur sm:top-20">
        <ul className="m-0 flex list-none gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:mx-auto sm:max-w-[1280px] sm:px-10">
          {IDS.map((id) => (
            <li key={id} className="flex-none">
              <a
                href={`#${id}`}
                onClick={(e) => { if (tabs) { e.preventDefault(); setTab(id); window.scrollTo({ top: 0, behavior: "smooth" }); } }}
                aria-current={tabs && tab === id ? "page" : undefined}
                className={`inline-flex h-11 items-center whitespace-nowrap rounded-full border px-4 text-[13px] no-underline transition-colors ${
                  tabs && tab === id ? "border-ink bg-ink text-cream" : "border-rule-strong text-fg-muted hover:border-ink hover:text-fg"
                }`}
              >
                {t.trip.sections[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-accent">
        <ZigzagBand id="zig-trip-top" height={16} />
        <div className="overflow-hidden"><div className="band-drift"><OrnamentBand id="band-trip" height={40} color="#EDE2C8" /></div></div>
        <ZigzagBand id="zig-trip-bot" height={16} flip />
      </div>

      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-10 sm:py-14">
        {/* =============================================== МАРШРУТЫ */}
        {show("routes") && (
          <section id="routes" className="scroll-mt-32">
            <h2 className="display m-0 text-[clamp(22px,3.4vw,34px)]">{t.trip.sections.routes}</h2>
            <p className="m-0 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-fg-muted">{t.trip.routesSub}</p>

            {/* выбор маршрута */}
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {ROUTES.map((r) => {
                const on = r.id === current.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRoute(r.id)}
                    aria-pressed={on}
                    className={`tile relative overflow-hidden p-5 text-left transition-transform ${
                      on ? "!border-accent shadow-[inset_0_0_0_1.5px_var(--color-accent),var(--sh-lift)]" : "hover:-translate-y-0.5"
                    }`}
                    style={{ ["--tile-tint" as string]: on ? "rgba(217,119,36,.14)" : "rgba(181,127,42,.07)" }}
                  >
                    <Motif name={r.id === "short" ? "bugu" : r.id === "classic" ? "kochkor" : "tumar"} className="tile-mark" />
                    <span className="relative block text-[11px] font-bold uppercase tracking-[.14em] text-accent">
                      {r.days} {daysWord(r.days, lang, t.trip.days)}
                    </span>
                    <span className="serif relative mt-2 block text-[19px] leading-tight">{pick(r.title, lang)}</span>
                    <span className="relative mt-2 block text-[13px] leading-snug text-fg-muted">{pick(r.lead, lang)}</span>
                    <span className="relative mt-3 block text-[13px] font-semibold">
                      ≈ ${r.usd} <span className="font-normal text-fg-subtle">{t.trip.perPerson}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* условия маршрута */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip cursor-default"><Icon name="calendar" size={16} />{pick(current.season, lang)}</span>
              <span className="chip cursor-default"><Icon name="jeep" size={16} />{pick(current.road, lang)}</span>
            </div>

            {/* дни */}
            <ol className="m-0 mt-7 list-none space-y-4 p-0">
              {current.plan.map((d, i) => {
                const stay = d.stay ? placeBySlug[d.stay] : undefined;
                return (
                  <RevealItem key={`${current.id}-${d.n}`} delay={i * 50} className="surface flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6">
                      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-cream">
                        {d.n}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="serif m-0 text-[18px] leading-snug">{pick(d.where, lang)}</h3>
                        <p className="m-0 mt-2 text-[15px] leading-relaxed text-fg-muted">{pick(d.what, lang)}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {d.drive ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/70 px-3 py-1.5 text-[12px] text-fg-muted">
                              <Icon name="car" size={14} />{t.trip.drive} ≈ {d.drive} {t.trip.hours}
                            </span>
                          ) : null}
                          {stay ? (
                            <Link
                              href={`/place/${stay.slug}/`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong px-3 py-1.5 text-[12px] no-underline transition-colors hover:border-ink"
                            >
                              <Icon name="bed" size={14} />{t.trip.stayHere}: {pick(stay.place, lang)}
                            </Link>
                          ) : null}
                        </div>
                      </div>
                  </RevealItem>
                );
              })}
            </ol>
          </section>
        )}

        {/* =============================================== БЮДЖЕТ */}
        {show("budget") && (
          <section id="budget" className={`scroll-mt-32 ${show("routes") && !tabs ? "mt-16" : ""}`}>
            <h2 className="display m-0 text-[clamp(22px,3.4vw,34px)]">{t.trip.sections.budget}</h2>
            <p className="m-0 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-fg-muted">{t.trip.budgetSub}</p>

            <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
              {/* слева — ползунки */}
              <div className="panel p-5 sm:p-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="eyebrow">{t.trip.daysLabel}</span>
                    <span className="serif mt-2 block text-[28px] leading-none">{days}</span>
                    <input
                      type="range" min={2} max={21} value={days}
                      onChange={(e) => setDays(+e.target.value)}
                      className="mt-3 w-full accent-[var(--color-accent)]"
                      aria-label={t.trip.daysLabel}
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow">{t.trip.peopleLabel}</span>
                    <span className="serif mt-2 block text-[28px] leading-none">{people}</span>
                    <input
                      type="range" min={1} max={8} value={people}
                      onChange={(e) => setPeople(+e.target.value)}
                      className="mt-3 w-full accent-[var(--color-accent)]"
                      aria-label={t.trip.peopleLabel}
                    />
                  </label>
                </div>

                <div className="mt-7">
                  <span className="eyebrow">{t.trip.comfortLabel}</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {COMFORT.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setComfort(c.id)}
                        aria-pressed={comfort === c.id}
                        className="chip"
                      >
                        {pick(c.title, lang)}
                      </button>
                    ))}
                  </div>
                  <p className="m-0 mt-3 text-[13px] leading-relaxed text-fg-subtle">
                    {pick(COMFORT.find((c) => c.id === comfort)!.note, lang)}
                  </p>
                </div>

                <ul className="m-0 mt-7 list-none space-y-3 p-0">
                  {BUDGET.map((b) => (
                    <li key={b.id} className="flex items-baseline justify-between gap-5 border-b border-rule pb-3 last:border-0">
                      <span className="min-w-0">
                        <span className="block text-[15px]">{pick(b.title, lang)}</span>
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-fg-subtle">{pick(b.note, lang)}</span>
                      </span>
                      <span className="serif flex-none text-[17px]">${b.usd[comfort]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* справа — итог */}
              <aside className="panel h-fit overflow-hidden p-0 lg:sticky lg:top-28">
                <div className="bg-ink px-6 py-7 text-cream">
                  <span className="text-[11px] font-bold uppercase tracking-[.14em] text-gold">{t.trip.totalTrip}</span>
                  <span className="serif mt-2 block text-[clamp(32px,6vw,46px)] leading-none">${fmt(perPerson)}</span>
                  <span className="mt-2 block text-[13px] text-cream/70">{t.trip.perPerson}</span>
                </div>
                <div className="px-6 py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[14px] text-fg-muted">{t.trip.perDay}</span>
                    <span className="serif text-[19px]">${Math.round(perDayReal)}</span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-rule pt-3">
                    <span className="text-[14px] text-fg-muted">{t.trip.forAll} · {people}</span>
                    <span className="serif text-[19px]">${fmt(total)}</span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-rule pt-3">
                    <span className="text-[14px] text-fg-muted">{t.common.som}</span>
                    <span className="serif text-[19px]">{fmt(Math.round(total * RATES[0].som))}</span>
                  </div>
                  <p className="m-0 mt-4 text-[12.5px] leading-relaxed text-fg-subtle">{t.trip.budgetNote}</p>
                  <Link href="/stays/" className="chip mt-5 h-12 w-full justify-center no-underline">
                    {t.nav.stays}<Icon name="arrow" size={16} />
                  </Link>
                </div>
              </aside>
            </div>
          </section>
        )}

        {/* =============================================== СБОРЫ */}
        {show("pack") && (
          <section id="pack" className={`scroll-mt-32 ${!tabs ? "mt-16" : ""}`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="display m-0 text-[clamp(22px,3.4vw,34px)]">{t.trip.sections.pack}</h2>
                <p className="m-0 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-fg-muted">{t.trip.packSub}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="serif text-[17px]">{packed.length} / {allItems.length} {t.trip.packDone}</span>
                {packed.length > 0 && (
                  <button type="button" onClick={() => savePacked([])} className="chip h-10 px-4 text-[12px]">
                    {t.trip.packReset}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-cream-2">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-500"
                style={{ width: `${Math.round((packed.length / allItems.length) * 100)}%` }}
              />
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {PACK_GROUPS.map((g, gi) => (
                <Reveal key={g.id} delay={gi * 60} className="h-full">
                  <div className="surface h-full p-5 sm:p-6">
                    <h3 className="serif m-0 flex items-center gap-2.5 text-[17px]">
                      <Medallion id={`pack-${g.id}`} size={26} className="text-ochre" />
                      {pick(g.title, lang)}
                    </h3>
                    <ul className="m-0 mt-4 list-none space-y-1 p-0">
                      {g.items.map((it) => {
                        const on = packed.includes(it.id);
                        return (
                          <li key={it.id}>
                            <button
                              type="button"
                              onClick={() => toggle(it.id)}
                              aria-pressed={on}
                              className="flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-cream/70"
                            >
                              <span
                                className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-md border transition-colors ${
                                  on ? "border-accent bg-accent text-cream" : "border-rule-strong"
                                }`}
                              >
                                {on ? <Icon name="check" size={14} strokeWidth={2.4} /> : null}
                              </span>
                              <span className="min-w-0">
                                <span className={`block text-[15px] leading-snug ${on ? "text-fg-subtle line-through" : ""}`}>
                                  {pick(it.text, lang)}
                                </span>
                                {it.why ? (
                                  <span className="mt-1 block text-[12.5px] leading-snug text-fg-subtle">{pick(it.why, lang)}</span>
                                ) : null}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* =============================================== ДЕНЬГИ */}
        {show("money") && (
          <section id="money" className={`scroll-mt-32 ${!tabs ? "mt-16" : ""}`}>
            <h2 className="display m-0 text-[clamp(22px,3.4vw,34px)]">{t.trip.sections.money}</h2>
            <p className="m-0 mt-3 max-w-[60ch] text-[15px] leading-relaxed text-fg-muted">{t.trip.moneySub}</p>

            {/* конвертер */}
            <div className="panel mt-7 p-5 sm:p-7">
              <span className="eyebrow">{t.trip.convert}</span>
              <div className="mt-4 flex flex-wrap items-end gap-4">
                <label className="block min-w-[150px] flex-1">
                  <span className="text-[13px] text-fg-muted">{t.trip.amount}</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, "").slice(0, 9))}
                    className="field mt-1.5 w-full px-4 text-[17px]"
                    aria-label={t.trip.amount}
                  />
                </label>
                <div className="flex flex-wrap gap-2">
                  {RATES.map((r) => (
                    <button key={r.code} type="button" onClick={() => setCur(r.code)} aria-pressed={cur === r.code} className="chip px-4">
                      {r.label} {r.code}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex items-baseline gap-3 border-t border-rule pt-5">
                <span className="serif text-[clamp(28px,5vw,40px)] leading-none">{fmt(som)}</span>
                <span className="text-[15px] text-fg-muted">{t.trip.somOut}</span>
              </div>
              <p className="m-0 mt-3 text-[12.5px] leading-relaxed text-fg-subtle">{pick(RATES_ASOF, lang)}</p>
            </div>

            {/* советы */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {MONEY.map((m, i) => (
                <Reveal key={m.title.ru} delay={i * 50} className="h-full">
                  <div className="tile h-full p-5 sm:p-6" style={{ ["--tile-tint" as string]: "rgba(35,75,99,.08)" }}>
                    <h3 className="serif m-0 text-[17px] leading-snug">{pick(m.title, lang)}</h3>
                    <p className="m-0 mt-2.5 text-[14.5px] leading-relaxed text-fg-muted">{pick(m.text, lang)}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* экстренные номера */}
            <div className="mt-10">
              <TermeBand id="terme-trip" height={22} />
              <h3 className="display m-0 mt-7 text-[clamp(19px,2.6vw,26px)]">{t.trip.emergencyTitle}</h3>
              <p className="m-0 mt-2 max-w-[56ch] text-[14.5px] leading-relaxed text-fg-muted">{t.trip.emergencySub}</p>
              <ul className="m-0 mt-5 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
                {EMERGENCY.map((c) => (
                  <li key={c.phone}>
                    <a href={`tel:${c.phone}`} className="surface flex h-full items-center gap-4 p-4 no-underline transition-transform hover:-translate-y-0.5">
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Icon name="shield" size={20} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] text-fg-muted">{pick(c.title, lang)}</span>
                        <span className="serif block text-[20px] leading-tight">{c.phone}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
