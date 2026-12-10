"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { REGIONS, type Place, type Region } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { PlaceCard } from "@/components/PlaceCard";
import { HeroArt, Icon, type IconName } from "@/components/ui";
import { MOTIFS, Motif, type MotifName } from "@/components/ethno";
import { DrawIn, Reveal, RevealItem } from "@/components/motion";
import { Art } from "@/components/art";
import { KyrgyzMap } from "@/components/Map";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Photo, hasPhoto } from "@/components/Photo";
import { STORIES } from "@/data/stories";
import { STORY_PHOTO } from "@/data/photos";
import { POI } from "@/data/poi";

const MOTIF_ORDER: MotifName[] = ["kochkor", "bugu", "itkuyruk", "kyial", "gul", "tumar"];
const GUIDE_HREFS = ["/guide/#food", "/guide/#road", "/guide/#conditions", "/guide/#help"];
const GUIDE_ART = ["beshbarmak", "transfer", "weather", "nosignal"] as const;
const PERK_ICONS: IconName[] = ["shield", "camera", "chat", "coin"];
const HOW_ICONS: IconName[] = ["search", "user", "check"];
const PROMISE_ICONS: IconName[] = ["shield", "chat", "calendar", "coin"];

/** Вкладки сайта: порядок совпадает с t.home.hub. */
const HUB: { href: string; icon: IconName }[] = [
  { href: "/stays/", icon: "bed" },
  { href: "/map/", icon: "pin" },
  { href: "/guide/", icon: "book" },
  { href: "/trip/", icon: "calendar" },
  { href: "/history/", icon: "mount" },
  { href: "/stories/", icon: "chat" },
  { href: "/experiences/", icon: "horse" },
  { href: "/bookings/", icon: "check" },
  { href: "/hosts/", icon: "user" },
];

const WRAP = "mx-auto w-full max-w-[1220px] px-5 sm:px-10";
const SECTION = "py-14 sm:py-[84px]";

/** Шапка раздела в стиле NOMAD: подпись и заголовок слева, пояснение справа. */
function SectionHead({ eyebrow, title, lead, light = false }: { eyebrow: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 md:flex-row md:items-end md:gap-7">
      <div>
        <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</span>
        <h2 className={`display m-0 mt-2.5 text-[clamp(32px,3.6vw,48px)] leading-[1.08] ${light ? "text-white" : "text-ink-2"}`}>{title}</h2>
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,26,24,.5)_0%,rgba(7,26,24,.62)_55%,rgba(7,26,24,.92)_100%)]" />
        </div>

        <div className={`${WRAP} relative`}>
          <span className="eyebrow-line eyebrow m-0 !text-[#8ee3d9]">{t.home.eyebrow}</span>
          <h1 className="display m-0 mt-3.5 max-w-[840px] text-[clamp(43px,5.6vw,75px)] leading-[1.02] text-white">{t.home.heroTitle}</h1>
          <p className="m-0 mt-4 max-w-[660px] text-[clamp(16px,1.35vw,18px)] leading-relaxed text-white/90">{t.home.heroSub}</p>

          {/* поиск: белая «таблетка», на телефоне — карточка */}
          <div className="mt-7 flex max-w-[800px] flex-col gap-3 rounded-2xl bg-white/[.97] p-4 text-fg shadow-[0_24px_60px_rgba(8,33,30,.24)] md:flex-row md:items-center md:rounded-full md:py-2.5 md:pl-6 md:pr-3">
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
                <dt className="font-[family-name:var(--font-display)] text-[32px] font-bold leading-[1.1] tabular-nums">{x.n}</dt>
                <dd className="m-0 text-[13.5px] text-white/[.78]">{x.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------ Разделы сайта */}
      <section className={SECTION}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.common.sections} title={t.home.hubTitle} lead={t.home.hubSub} />
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:gap-[18px] lg:grid-cols-3 xl:grid-cols-3">
            {t.home.hub.map((s, i) => (
              <li key={s.t}>
                <Link href={HUB[i].href} className="surface surface-hover flex h-full flex-col p-4 text-fg no-underline sm:p-[22px]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-ink">
                    <Icon name={HUB[i].icon} size={20} strokeWidth={1.7} />
                  </span>
                  <h3 className="m-0 mt-4 text-[16px] font-bold text-ink-2 sm:text-[17px]">{s.t}</h3>
                  <p className="m-0 mt-1.5 hidden text-[14px] leading-relaxed text-fg-muted sm:block">{s.d}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[13.5px] font-semibold text-teal">
                    {t.common.open} <Icon name="arrow" size={14} strokeWidth={2} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ Жильё */}
      <section className={`${SECTION} bg-cream-2`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.nav.stays} title={t.home.staysTitle} lead={t.home.staysSub} />
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {places.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 110} className="h-full w-[82vw] flex-none snap-start sm:w-auto">
                <PlaceCard place={p} query={query} />
              </Reveal>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/stays/" className="pill pill-solid">{t.common.allStays} · {places.length}</Link>
            <Link href="/map/" className="pill pill-ghost bg-paper">{t.common.showOnMap}</Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Как это работает */}
      <section className={SECTION}>
        <div className={WRAP}>
          <SectionHead eyebrow="01 — 02 — 03" title={t.home.howTitle} lead={t.home.howSub} />
          <ol className="m-0 grid list-none grid-cols-1 gap-[18px] p-0 md:grid-cols-3">
            {t.home.how.map((s, i) => (
              <RevealItem key={s.t} delay={i * 110} className="surface p-[22px]">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-ink">
                    <Icon name={HOW_ICONS[i]} size={20} strokeWidth={1.7} />
                  </span>
                  <span className="text-[22px] font-bold leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="m-0 mt-4 text-[17px] font-bold text-ink-2">{s.t}</h3>
                <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-fg-muted">{s.d}</p>
              </RevealItem>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------ Карта */}
      <section className={`${SECTION} pine-band`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.common.mapPage} title={t.common.mapTitle} lead={t.common.mapSub} light />
          <div className="overflow-hidden rounded-[24px] border border-[rgba(94,234,212,.18)] bg-paper p-3 text-fg shadow-[0_24px_60px_rgba(8,33,30,.24)] sm:p-5">
            <KyrgyzMap places={places} query={query} height="short" showList={false} />
          </div>
          <Link href="/map/" className="pill pill-accent mt-8">{t.common.mapPage} · {t.common.mapList}</Link>
        </div>
      </section>

      {/* ------------------------------------------------------- Путеводитель */}
      <section className={`${SECTION} bg-cream-2`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.nav.guide} title={t.home.guideTitle} lead={t.home.guideSub} />
          <ul className="-mx-5 m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {t.home.guideLinks.map((g, i) => (
              <li key={g.t} className="w-[76vw] flex-none snap-start sm:w-auto">
                <Link href={GUIDE_HREFS[i]} className="card surface surface-hover flex h-full flex-col overflow-hidden text-fg no-underline">
                  <span className="block aspect-[16/10] overflow-hidden bg-cream-2">
                    <Art name={GUIDE_ART[i]} label={g.t} width={420} className="zoom block h-full w-full object-cover" />
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <h3 className="display m-0 text-[24px]">{g.t}</h3>
                    <p className="m-0 mt-2 text-[14px] leading-relaxed text-fg-muted">{g.d}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-semibold text-teal">
                      {t.common.open} <Icon name="arrow" size={14} strokeWidth={2} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------- История и живая культура */}
      <section className={SECTION}>
        <div className={WRAP}>
          <div className="surface grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
            <div>
              <span className="eyebrow">{t.common.history}</span>
              <h2 className="display m-0 mt-2.5 max-w-[18ch] text-[clamp(30px,3.4vw,44px)] text-ink-2">{t.common.historyTitle}</h2>
              <p className="m-0 mt-4 max-w-[56ch] text-[15.5px] leading-relaxed text-fg-muted">{t.common.historySub}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/history/" className="pill pill-solid">{t.common.history}</Link>
                <Link href="/history/#culture" className="pill pill-ghost">{t.common.culture}</Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(["kochkor", "bugu", "gul"] as MotifName[]).map((m) => (
                <div key={m} className="flex aspect-square items-center justify-center rounded-2xl border-l-[3px] border-teal bg-cream">
                  <Motif name={m} size={80} className="h-auto w-[56%] text-ink" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Рассказы */}
      <section className={`${SECTION} bg-cream-2`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.common.stories} title={t.common.storiesTitle} lead={t.common.storiesSub} />
          <ul className="-mx-5 m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {STORIES.slice(0, 4).map((st, i) => (
              <RevealItem key={st.slug} delay={i * 80} className="w-[76vw] flex-none snap-start sm:w-auto">
                <Link href={`/stories/${st.slug}/`} className="card surface surface-hover flex h-full flex-col overflow-hidden text-fg no-underline">
                  <PhotoSlot name={STORY_PHOTO[st.slug]} alt={pick(st.title, lang)} sizes="(max-width: 640px) 76vw, 300px" className="aspect-[16/10]" />
                  <span className="flex flex-1 flex-col p-5">
                    <h3 className="display m-0 text-[23px]">{pick(st.title, lang)}</h3>
                    <p className="m-0 mt-2 line-clamp-3 text-[14px] leading-relaxed text-fg-muted">{pick(st.lead, lang)}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13.5px] font-semibold text-teal">
                      {t.common.readMore} <Icon name="arrow" size={14} strokeWidth={2} />
                    </span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </ul>
          <Link href="/stories/" className="pill pill-ghost mt-9 bg-paper">{t.common.allStories}</Link>
        </div>
      </section>

      {/* --------------------------------------------------------- Пословица */}
      <section className={SECTION}>
        <div className={WRAP}>
          <Reveal className="pine-card grid items-center gap-8 p-7 sm:p-10 md:grid-cols-[auto_1fr]">
            <DrawIn duration={1600}><Motif name="kochkor" size={150} className="h-auto w-[110px] text-gold sm:w-[150px]" /></DrawIn>
            <div>
              <span className="eyebrow eyebrow-light">{t.home.sayingEyebrow}</span>
              <p className="display m-0 mt-3 text-[clamp(30px,3.6vw,46px)] leading-[1.08] text-white">{t.home.saying}</p>
              <p className="m-0 mt-4 max-w-[60ch] text-[15.5px] leading-relaxed text-white/80">{t.home.sayingText}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ Впечатления */}
      <section className={`${SECTION} pt-0 sm:pt-0`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.nav.experiences} title={t.home.expTitle} lead={t.home.expSub} />
          <ul className="m-0 grid list-none grid-cols-1 gap-[18px] p-0 md:grid-cols-2">
            {t.home.experiences.map((e, i) => (
              <RevealItem key={e.t} delay={i * 70} className="surface surface-hover flex flex-col justify-between p-6 sm:p-[26px]">
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-teal-soft px-3 py-1 text-[12.5px] font-bold text-ink">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="display m-0 text-[28px]">{e.t}</h3>
                  <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-fg-muted">{e.d}</p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-4">
                  <strong className="text-[18px] text-ink-2">{e.p}</strong>
                  <Link href="/experiences/" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal no-underline">
                    {t.common.open} <Icon name="arrow" size={14} strokeWidth={2} />
                  </Link>
                </div>
              </RevealItem>
            ))}
          </ul>
          <Link href="/experiences/" className="pill pill-solid mt-9">{t.common.experiencesPage}</Link>
        </div>
      </section>

      {/* ---------------------------------------------------------- Орнаменты */}
      <section className={`${SECTION} bg-cream-2`}>
        <div className={WRAP}>
          <SectionHead eyebrow={t.home.motifsEyebrow} title={t.home.motifsTitle} lead={t.home.motifsSub} />
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 sm:gap-[18px] lg:grid-cols-6">
            {MOTIF_ORDER.map((name, i) => (
              <RevealItem key={name} delay={i * 80} className="surface p-5 text-center">
                <DrawIn duration={1600}><Motif name={name} size={110} className="mx-auto h-auto w-[72px] text-ink sm:w-[96px]" /></DrawIn>
                <h3 className="display m-0 mt-3 text-[21px]">{MOTIFS[name].label}</h3>
                <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-fg-muted">{pick(MOTIFS[name].meaning, lang)}</p>
              </RevealItem>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------------- Обещания */}
      <section className={SECTION}>
        <div className={WRAP}>
          <span className="eyebrow">{t.home.promisesTitle}</span>
          <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-[18px] p-0 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.promises.map((p, i) => (
              <RevealItem key={p.t} delay={i * 90} className="surface surface-hover p-[22px]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-ink">
                  <Icon name={PROMISE_ICONS[i]} size={20} strokeWidth={1.7} />
                </span>
                <h3 className="m-0 mt-4 text-[17px] font-bold text-ink-2">{p.t}</h3>
                <p className="m-0 mt-2 text-[14px] leading-relaxed text-fg-muted">{p.d}</p>
              </RevealItem>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ Вопросы */}
      <section className={`${SECTION} bg-cream-2`}>
        <div className={`${WRAP} grid gap-8 lg:grid-cols-[0.8fr_1.2fr]`}>
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 className="display m-0 mt-2.5 text-[clamp(32px,3.6vw,48px)] text-ink-2">{t.home.faqTitle}</h2>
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

      {/* ----------------------------------------------------------- Хозяева */}
      <section id="hosts" className={`${SECTION} scroll-mt-24`}>
        <div className={WRAP}>
          <div className="pine-card grid gap-9 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <span className="eyebrow eyebrow-light">{t.home.hostsEyebrow}</span>
              <h2 className="display m-0 mt-2.5 max-w-[16ch] text-[clamp(32px,3.3vw,45px)] leading-[1.08] text-white">{t.home.hostsTitle}</h2>
              <p className="m-0 mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-white/[.84]">{t.home.hostsText}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/hosts/#join" className="pill pill-accent">{t.home.hostsBtn2}</Link>
                <Link href="/hosts/" className="pill pill-light">{t.home.hostsBtn1}</Link>
              </div>
            </div>

            <ul className="m-0 grid list-none gap-3 self-start rounded-2xl bg-paper p-5 text-fg sm:p-7">
              {t.home.hostPerks.map((h, i) => (
                <li key={h.t} className="flex gap-4 border-b border-cream-2 pb-3 last:border-b-0 last:pb-0">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-teal-soft text-ink">
                    <Icon name={PERK_ICONS[i]} size={20} strokeWidth={1.7} />
                  </span>
                  <span>
                    <strong className="block text-[15.5px] text-ink-2">{h.t}</strong>
                    <span className="mt-0.5 block text-[14px] leading-relaxed text-fg-muted">{h.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
