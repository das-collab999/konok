"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { REGIONS, type Place, type Region } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { PlaceCard } from "@/components/PlaceCard";
import { HeroArt, Icon, type IconName } from "@/components/ui";
import { DrawIn, Reveal, RevealItem } from "@/components/motion";
import { RegionMap } from "@/components/RegionMap";
import { Reviews } from "@/components/Reviews";
import { REVIEWS } from "@/data/reviews";
import { EthnoBand, MOTIFS, Medallion, Motif, TermeBand, type MotifName } from "@/components/ethno";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Photo, hasPhoto } from "@/components/Photo";
import { STORIES } from "@/data/stories";
import { STORY_PHOTO } from "@/data/photos";
import { POI } from "@/data/poi";
import { ROUTES } from "@/data/trip";
import { CONDITIONS, EMERGENCY, MEALS, TRANSPORT } from "@/data/guide";

const GUIDE_HREFS = ["/guide/#food", "/guide/#road", "/guide/#conditions", "/guide/#help"];
const GUIDE_ICONS: IconName[] = ["food", "car", "mount", "shield"];
const EXP_ICONS: IconName[] = ["wool", "food", "horse", "ball"];

type Feature = "stove" | "bath" | "signal" | "car";
const FEATURES: { key: Feature; icon: IconName; test: (p: Place) => boolean; label: { ru: string; en: string; zh: string } }[] = [
  { key: "stove", icon: "fire", test: (p) => p.hasStove, label: { ru: "Печка", en: "Stove", zh: "有炉子" } },
  { key: "bath", icon: "bath", test: (p) => p.hasBath, label: { ru: "Баня или душ", en: "Banya or shower", zh: "有浴" } },
  { key: "signal", icon: "signal", test: (p) => p.hasSignal, label: { ru: "Есть связь", en: "Mobile signal", zh: "有信号" } },
  { key: "car", icon: "car", test: (p) => p.carAccess === "car", label: { ru: "Обычная машина", en: "Ordinary car", zh: "轿车可达" } },
];

const MOTIF_ORDER: MotifName[] = ["kochkor", "bugu", "itkuyruk", "kyial", "gul", "tumar"];
const WRAP = "mx-auto w-full max-w-[1220px] px-5 sm:px-10";
const SECTION = "py-14 sm:py-[84px]";

/** Шапка раздела в стиле NOMAD: подпись и заголовок слева, пояснение справа. */
function SectionHead({ eyebrow, title, lead, light = false }: { eyebrow: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 md:flex-row md:items-end md:gap-7">
      <div>
        <span className={`eyebrow flex items-center gap-2.5 ${light ? "eyebrow-light" : ""}`}>
          <Motif name="kochkor" size={30} className={light ? "text-gold" : "text-ink"} />
          {eyebrow}
        </span>
        <h2 className={`display m-0 mt-3 text-[clamp(26px,3.2vw,40px)] ${light ? "text-white" : "text-ink-2"}`}>{title}</h2>
      </div>
      {lead && <p className={`m-0 max-w-[470px] text-[15.5px] leading-relaxed ${light ? "text-white/80" : "text-fg-muted"}`}>{lead}</p>}
    </div>
  );
}

export function HomeClient({ places }: { places: Place[] }) {
  const { lang, t } = useLang();
  const [region, setRegion] = useState<Region | "all">("all");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const now = new Date();
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    setToday(iso(now));
    const soon = new Date(now);
    soon.setMonth(soon.getMonth() + 1);
    setDate(iso(soon));
  }, []);

  const query = new URLSearchParams({ g: String(guests), d: date }).toString();
  const staysHref = `/stays/?${new URLSearchParams({ r: region, d: date, g: String(guests) }).toString()}`;

  // каталог: поиск, область, удобства
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Region | "all">("all");
  const [feats, setFeats] = useState<Feature[]>([]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return places.filter((p) =>
      (cat === "all" || p.region === cat) &&
      FEATURES.every((f) => !feats.includes(f.key) || f.test(p)) &&
      (!needle || [pick(p.title, lang), pick(p.place, lang), pick(p.short, lang)].join(" ").toLowerCase().includes(needle)));
  }, [places, q, cat, feats, lang]);

  // природа: вкладки по рассказам о местах
  const nature = STORIES.filter((st) => st.kind === "place");
  const [tab, setTab] = useState(nature[0]?.slug ?? "");
  const cur = nature.find((n) => n.slug === tab) ?? nature[0];

  // заявка
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* ------------------------------------------------------- Главный экран */}
      <section className="relative flex min-h-[640px] flex-col justify-end overflow-hidden pb-10 pt-24 text-white sm:min-h-[680px] sm:pb-12">
        <div className="absolute inset-0">
          {hasPhoto("hero") ? (
            <Photo name="hero" priority alt="Юрты на берегу Сон-Куля" sizes="100vw" className="hero-zoom block h-full w-full object-cover object-[center_45%]" />
          ) : (
            <HeroArt className="hero-zoom block h-full w-full object-cover" />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.18)_0%,rgba(0,0,0,.22)_45%,rgba(0,0,0,.72)_100%)]" />
        </div>
        <Medallion id="hero-med" size={620} color="#F9C80E" className="spin-slow pointer-events-none absolute -right-[200px] -top-[160px] z-[1] opacity-[0.10]" />

        <div className={`${WRAP} relative z-[2]`}>
          <span className="eyebrow m-0 flex items-center gap-2.5 !text-[#F8D98A]"><Motif name="kochkor" size={30} className="text-gold" />{t.home.eyebrow}</span>
          <h1 className="display m-0 mt-4 max-w-[860px] text-[clamp(32px,4.8vw,60px)] leading-[1.1] text-white">{t.home.heroTitle}</h1>
          <p className="m-0 mt-4 max-w-[660px] text-[clamp(16px,1.35vw,18px)] leading-relaxed text-white/90">{t.home.heroSub}</p>

          {/* поиск: белая «таблетка», на телефоне — карточка */}
          <div className="mt-7 flex max-w-[800px] flex-col gap-3 rounded-2xl bg-white/[.97] p-4 text-fg shadow-[0_24px_60px_rgba(46,5,10,.24)] md:flex-row md:items-center md:rounded-full md:py-2.5 md:pl-6 md:pr-3">
            <div className="flex min-w-0 flex-1 flex-col">
              <label htmlFor="f-region" className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-fg-muted">{t.home.where}</label>
              <select id="f-region" value={region} onChange={(e) => setRegion(e.target.value as Region | "all")} className="cursor-pointer border-0 bg-transparent py-1 text-[15px] font-semibold outline-none">
                {REGIONS.map((r) => <option key={r.key} value={r.key}>{pick(r.label, lang)}</option>)}
              </select>
            </div>
            <span className="h-px w-full bg-rule md:h-9 md:w-px" />
            <div className="flex min-w-0 flex-1 flex-col">
              <label htmlFor="f-date" className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-fg-muted">{t.home.when}</label>
              <input id="f-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="border-0 bg-transparent py-1 text-[15px] font-semibold outline-none" />
            </div>
            <span className="h-px w-full bg-rule md:h-9 md:w-px" />
            <div className="flex min-w-0 flex-col md:w-[110px] md:flex-none">
              <label htmlFor="f-guests" className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-fg-muted">{t.home.guests}</label>
              <input
                id="f-guests" type="number" min={1} max={12} value={guests}
                onChange={(e) => setGuests(Math.min(12, Math.max(1, Number(e.target.value) || 1)))}
                className="border-0 bg-transparent py-1 text-[15px] font-semibold outline-none"
              />
            </div>
            <Link href={staysHref} className="pill pill-accent h-[52px] flex-none px-7">
              <Icon name="search" size={16} strokeWidth={2} />
              {t.home.find}
            </Link>
          </div>

          {/* цифры */}
          <dl className="m-0 mt-9 grid grid-cols-2 gap-4 border-t border-white/[.18] pt-5 md:grid-cols-4">
            {[
              { n: places.length, l: t.home.stats.places },
              { n: 7, l: t.home.stats.regions },
              { n: POI.length, l: t.home.stats.poi },
              { n: 4, l: t.home.stats.langs },
            ].map((x) => (
              <div key={x.l}>
                <dt className="font-[family-name:var(--font-display)] text-[25px] font-semibold leading-[1.1] tabular-nums">{x.n}</dt>
                <dd className="m-0 text-[13.5px] text-white/[.78]">{x.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <EthnoBand id="band-hero" />

      {/* ---------------------------------------------------- Карта по областям */}
      <section id="map" className={`${SECTION} pine-band scroll-mt-20`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.common.regions} title={t.common.regionsTitle} lead={t.common.regionsSub} light />
          <RegionMap places={places} full={false} />
        </div>
      </section>

      {/* ------------------------------------------------------------ Природа */}
      {cur && (
        <section className={SECTION}>
          <div className={WRAP}>
            <SectionHead eyebrow={t.home.natureEyebrow} title={t.home.natureTitle} lead={t.home.natureSub} />
            <div className="-mx-5 mb-6 flex gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
              {nature.map((n) => (
                <button
                  key={n.slug} type="button" onClick={() => setTab(n.slug)} aria-pressed={tab === n.slug}
                  className={`h-11 flex-none cursor-pointer rounded-full border px-5 text-[14.5px] font-semibold transition-colors ${tab === n.slug ? "border-ink bg-ink text-white" : "border-rule bg-paper hover:border-teal"}`}
                >
                  {pick(n.title, lang)}
                </button>
              ))}
            </div>
            <div className="surface grid items-center gap-6 p-4 sm:p-6 lg:grid-cols-[1.15fr_1fr] lg:gap-[34px]">
              <div className="overflow-hidden rounded-2xl">
                <PhotoSlot key={cur.slug} name={STORY_PHOTO[cur.slug]} alt={pick(cur.title, lang)} sizes="(max-width: 1024px) 92vw, 620px" className="aspect-[16/10] w-full" />
              </div>
              <div>
                <span className="eyebrow">{t.common.aboutPlace}</span>
                <h3 className="display m-0 mt-1 text-[clamp(25px,2.5vw,30px)] leading-[1.12] text-ink-2">{pick(cur.title, lang)}</h3>
                <p className="m-0 mt-3 text-[15.5px] leading-relaxed text-fg-muted">{pick(cur.lead, lang)}</p>
                <div className="mt-5 grid gap-3">
                  {cur.facts.slice(0, 3).map((f) => (
                    <div key={pick(f.k, lang)} className="rounded-[10px] border-l-[3px] border-teal bg-cream px-4 py-3">
                      <strong className="block text-[12.5px] font-bold uppercase tracking-[0.05em] text-teal">{pick(f.k, lang)}</strong>
                      <span className="text-[15px] text-fg">{pick(f.v, lang)}</span>
                    </div>
                  ))}
                </div>
                <Link href={`/stories/${cur.slug}/`} className="pill pill-solid mt-6">{t.common.readMore}<Icon name="arrow" size={14} strokeWidth={2} /></Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <EthnoBand id="band-places" />

      {/* ------------------------------------------------------ Каталог мест */}
      <section id="places" className={`${SECTION} scroll-mt-20 bg-cream-2`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.home.catalogEyebrow} title={t.home.staysTitle} lead={t.home.staysSub} />

          <div className="surface mb-8 p-5 sm:px-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-3.5 border-b border-rule pb-4">
              <label className="relative min-w-0 flex-[1_1_320px]">
                <Icon name="search" size={17} strokeWidth={1.8} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-fg-muted" />
                <input
                  value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.home.searchPh} aria-label={t.home.searchPh}
                  className="h-11 w-full rounded-full border border-rule bg-cream pl-11 pr-4 text-[15px] outline-none transition-colors focus:border-teal focus:bg-paper"
                />
              </label>
              <span className="text-[14px] text-fg-muted" aria-live="polite">{t.common.found}: <strong className="text-ink">{shown.length}</strong></span>
            </div>
            <div className="mt-3 flex flex-col gap-1.5 md:flex-row md:items-start md:gap-3">
              <span className="min-w-[90px] pt-2 text-[13.5px] font-bold text-fg-muted">{t.home.where}</span>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((r) => (
                  <button key={r.key} type="button" onClick={() => setCat(r.key)} aria-pressed={cat === r.key}
                    className={`h-9 cursor-pointer rounded-full border px-3.5 text-[13.5px] font-semibold transition-colors ${cat === r.key ? "border-ink bg-ink text-white" : "border-rule bg-cream hover:border-teal"}`}>
                    {pick(r.label, lang)}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-col gap-1.5 md:flex-row md:items-start md:gap-3">
              <span className="min-w-[90px] pt-2 text-[13.5px] font-bold text-fg-muted">{t.home.importantForMe}</span>
              <div className="flex flex-wrap gap-2">
                {FEATURES.map((f) => {
                  const on = feats.includes(f.key);
                  return (
                    <button key={f.key} type="button" aria-pressed={on}
                      onClick={() => setFeats((c) => (on ? c.filter((x) => x !== f.key) : [...c, f.key]))}
                      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[13.5px] font-semibold transition-colors ${on ? "border-ink bg-ink text-white" : "border-rule bg-cream hover:border-teal"}`}>
                      <Icon name={f.icon} size={14} strokeWidth={1.8} />
                      {pick(f.label, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {shown.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-rule bg-paper px-6 py-14 text-center">
              <p className="display m-0 text-[22px]">{t.home.emptyTitle}</p>
              <p className="m-0 mt-2 text-[15px] text-fg-muted">{t.home.emptySub}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 90} className="h-full">
                  <PlaceCard place={p} query={query} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------- Маршруты и впечатления */}
      <section className={SECTION}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.home.toursEyebrow} title={t.home.toursTitle} lead={t.home.toursSub} />
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
            {ROUTES.map((r, i) => (
              <RevealItem key={r.id} delay={i * 80} className="surface surface-hover flex flex-col justify-between p-6 sm:p-[26px]">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2.5">
                    <span className="rounded-full bg-teal-soft px-3 py-1 text-[12.5px] font-bold text-ink">{pick(r.season, lang)}</span>
                    <span className="text-[14px] font-semibold text-fg-muted">{r.days} {t.home.days}</span>
                  </div>
                  <h3 className="display m-0 text-[24px] leading-[1.12]">{pick(r.title, lang)}</h3>
                  <p className="m-0 mt-2 text-[14px] font-semibold text-teal">{r.plan.map((d) => pick(d.where, lang).split(" → ").pop()).filter((v, j, arr) => arr.indexOf(v) === j).join(" → ")}</p>
                  <p className="m-0 mt-3 text-[14.5px] leading-relaxed text-fg-muted">{pick(r.lead, lang)}</p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-4">
                  <span>
                    <strong className="block text-[18px] text-ink-2">≈ ${r.usd}</strong>
                    <span className="text-[13px] text-fg-muted">{t.home.perPerson}</span>
                  </span>
                  <Link href="/trip/" className="pill pill-solid h-10 px-5 text-[14px]">{t.common.open}<Icon name="arrow" size={14} strokeWidth={2} /></Link>
                </div>
              </RevealItem>
            ))}
          </div>

          <h3 className="display m-0 mb-6 mt-14 text-[27px] text-ink-2">{t.home.expTitle}</h3>
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {t.home.experiences.map((e, i) => (
              <div key={e.t} className="rounded-2xl border border-rule bg-cream-2 p-[22px]">
                <span className="mb-3.5 flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-rule bg-paper text-ink">
                  <Icon name={EXP_ICONS[i % EXP_ICONS.length]} size={20} strokeWidth={1.7} />
                </span>
                <h4 className="m-0 text-[17px] font-bold">{e.t}</h4>
                <p className="m-0 mt-2 text-[14px] leading-relaxed text-fg-muted">{e.d}</p>
                <span className="mt-3 block text-[13.5px] font-bold text-teal">{e.p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EthnoBand id="band-guide" />

      {/* -------------------------------------------------------- Памятка */}
      <section id="guide" className={`${SECTION} scroll-mt-20 bg-cream-2`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.nav.guide} title={t.home.guideTitle} lead={t.home.guideSub} />
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
            {[
              MEALS.slice(0, 4).map((m) => ({ k: pick(m.title, lang), v: pick(m.text, lang) })),
              TRANSPORT.slice(0, 4).map((m) => ({ k: pick(m.title, lang), v: pick(m.price, lang) })),
              CONDITIONS.slice(0, 4).map((m) => ({ k: pick(m.title, lang), v: pick(m.text, lang) })),
              EMERGENCY.slice(0, 4).map((m) => ({ k: m.phone, v: pick(m.title, lang) })),
            ].map((items, i) => (
              <div key={i} className="surface p-6 sm:p-[26px]">
                <div className="mb-[18px] flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-ink">
                    <Icon name={GUIDE_ICONS[i]} size={20} strokeWidth={1.7} />
                  </span>
                  <h3 className="display m-0 text-[23px]">{t.home.guideLinks[i]?.t}</h3>
                </div>
                <ul className="m-0 grid list-none gap-3 p-0">
                  {items.map((it) => (
                    <li key={it.k} className="border-b border-cream-2 pb-3 text-[14.5px] leading-relaxed last:border-b-0 last:pb-0">
                      <strong className="text-ink">{it.k}</strong> — <span className="text-fg-muted">{it.v.length > 140 ? `${it.v.slice(0, 138)}…` : it.v}</span>
                    </li>
                  ))}
                </ul>
                <Link href={GUIDE_HREFS[i]} className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal no-underline">
                  {t.common.open} <Icon name="arrow" size={14} strokeWidth={2} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Рассказы */}
      <section className={SECTION}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.common.customs} title={t.common.customsTitle} lead={t.common.customsSub} />
          <ul className="-mx-5 m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {STORIES.filter((st) => st.kind === "custom").slice(0, 8).map((st, i) => (
              <RevealItem key={st.slug} delay={i * 80} className="w-[76vw] flex-none snap-start sm:w-auto">
                <Link href={`/stories/${st.slug}/`} className="card surface surface-hover flex h-full flex-col overflow-hidden text-fg no-underline">
                  <PhotoSlot name={STORY_PHOTO[st.slug]} alt={pick(st.title, lang)} sizes="(max-width: 640px) 76vw, 300px" className="aspect-[16/10]" />
                  <span className="flex flex-1 flex-col p-5">
                    <h3 className="display m-0 text-[20px]">{pick(st.title, lang)}</h3>
                    <p className="m-0 mt-2 line-clamp-3 text-[14px] leading-relaxed text-fg-muted">{pick(st.lead, lang)}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-semibold text-teal">
                      {t.common.readMore} <Icon name="arrow" size={14} strokeWidth={2} />
                    </span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/stories/" className="pill pill-solid">{t.common.allStories}</Link>
            <Link href="/history/" className="pill pill-ghost">{t.common.history}</Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ Узоры */}
      <section className={`${SECTION} relative overflow-hidden border-y border-rule bg-cream-2`}>
        <Medallion id="motif-watermark" size={520} color="#B0141F" className="spin-slow pointer-events-none absolute -right-[160px] top-[40px] opacity-[0.05]" />
        <div className={`${WRAP} relative`}>
          <SectionHead eyebrow={t.home.motifsEyebrow} title={t.home.motifsTitle} lead={t.home.motifsSub} />
          <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {MOTIF_ORDER.map((name, i) => (
              <RevealItem key={name} delay={i * 80} className="surface flex flex-col items-center p-5 text-center">
                <DrawIn duration={1600}><Motif name={name} size={96} className="mx-auto h-auto w-[72px] text-ink sm:w-[96px]" /></DrawIn>
                <h3 className="display m-0 mt-4 text-[16px] text-ink-2">{MOTIFS[name].label}</h3>
                <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-fg-muted">{pick(MOTIFS[name].meaning, lang)}</p>
              </RevealItem>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ Отзывы */}
      <section className={SECTION}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.common.reviews} title={t.common.reviewsTitle} />
          <Reviews items={[REVIEWS[0], REVIEWS[2], REVIEWS[4], REVIEWS[6], REVIEWS[8], REVIEWS[9]]} showPlace={(slug) => { const p = places.find((x) => x.slug === slug); return p ? pick(p.title, lang).split(" ").slice(0, 3).join(" ") : ""; }} />
        </div>
      </section>

      {/* ------------------------------------------------------------ Вопросы */}
      <section className={`${SECTION} bg-cream-2`}>
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(27px,3.0vw,40px)] text-ink-2">{t.home.faqTitle}</h2>
          </div>
          <div className="surface px-5 sm:px-6">
            {t.home.faq.map((f) => (
              <details key={f.q} className="group border-b border-cream-2 last:border-b-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-semibold text-ink-2">
                  {f.q}
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-teal-soft text-[18px] leading-none text-ink transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="m-0 max-w-[70ch] pb-5 text-[15px] leading-relaxed text-fg-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <EthnoBand id="band-contact" />

      {/* -------------------------------------------------- Заявка: единое окно */}
      <section id="contact" className={`${SECTION} scroll-mt-20`}>
        <div className={WRAP}>
          <div className="pine-card grid gap-9 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <span className="eyebrow eyebrow-light">{t.home.contact.eyebrow}</span>
              <h2 className="display m-0 mt-2.5 max-w-[16ch] text-[clamp(27px,2.8vw,38px)] leading-[1.08] text-white">{t.home.contact.title}</h2>
              <p className="m-0 mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-white/[.84]">{t.home.contact.text}</p>
              <div className="mt-6 grid gap-2.5 rounded-[10px] border border-white/[.14] bg-white/[.06] px-[18px] py-4">
                {t.home.promises.map((h) => (
                  <div key={h.t} className="flex items-center gap-2.5 text-[14.5px]">
                    <span className="h-[7px] w-[7px] flex-none rounded-full bg-mint" />
                    {h.t}
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-2.5 text-[14.5px] text-white/[.86]">
                <span className="flex items-center gap-2.5"><Icon name="chat" size={17} strokeWidth={1.7} className="text-mint" />Telegram · WhatsApp</span>
                <span className="flex items-center gap-2.5"><Icon name="pin" size={17} strokeWidth={1.7} className="text-mint" />Бишкек, Кыргызстан</span>
              </div>
              <Link href="/hosts/" className="pill pill-light mt-6">{t.home.hostsBtn1}</Link>
            </div>

            <div className="overflow-hidden rounded-2xl bg-paper text-fg">
              <TermeBand id="terme-contact" height={14} />
              <div className="p-6 sm:p-7">
              {sent ? (
                <div role="status" className="flex h-full flex-col items-start justify-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-soft text-teal"><Icon name="check" size={22} strokeWidth={2.2} /></span>
                  <p className="display m-0 text-[24px] leading-[1.15]">{t.home.contact.sent}</p>
                  <button type="button" onClick={() => setSent(false)} className="pill pill-ghost h-10 cursor-pointer px-5 text-[14px]">{t.home.contact.send}</button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-[13.5px] font-bold">{t.hosts.yourName}<input required className="field font-normal" autoComplete="name" /></label>
                    <label className="grid gap-1.5 text-[13.5px] font-bold">{t.hosts.yourPhone}<input required type="tel" className="field font-normal" placeholder="+996 …" autoComplete="tel" /></label>
                  </div>
                  <label className="grid gap-1.5 text-[13.5px] font-bold">{t.home.contact.role}
                    <select className="field cursor-pointer font-normal">{t.home.contact.roles.map((r) => <option key={r}>{r}</option>)}</select>
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-[13.5px] font-bold">{t.home.contact.period}
                      <select className="field cursor-pointer font-normal">{t.home.contact.periods.map((r) => <option key={r}>{r}</option>)}</select>
                    </label>
                    <label className="grid gap-1.5 text-[13.5px] font-bold">{t.home.contact.people}
                      <select className="field cursor-pointer font-normal" defaultValue={t.home.contact.peopleOpts[1]}>{t.home.contact.peopleOpts.map((r) => <option key={r}>{r}</option>)}</select>
                    </label>
                  </div>
                  <label className="grid gap-1.5 text-[13.5px] font-bold">{t.home.contact.message}
                    <textarea rows={3} className="field h-auto py-3 font-normal" />
                  </label>
                  <button type="submit" className="pill pill-accent w-full cursor-pointer">{t.home.contact.send}<Icon name="arrow" size={15} strokeWidth={2} /></button>
                </form>
              )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
