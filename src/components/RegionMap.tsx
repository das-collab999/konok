"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { POI, POI_KINDS, type Poi } from "@/data/poi";
import { POI_REGION, REGION_LAKES, REGION_SHAPES } from "@/data/regions";
import { MAP_VIEW, mapX, mapY } from "@/data/map-shapes";
import type { Place } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";

/** Порядок важности: кому подпись достаётся первой. */
const RANK = ["capital", "city", "sight", "museum", "nature"];
import { Icon } from "./ui";

/**
 * Карта по областям.
 *
 * Вся страна — семь цветных областей. Нажали на область: страна
 * исчезает, остаётся только эта область во весь кадр, с названиями
 * мест прямо на карте, а ниже — что там посмотреть.
 */
/** Почему область такого цвета — подсказка для туриста. */
const WHY: Record<string, { ru: string; en: string; zh: string; ky?: string }> = {
  chui: { ru: "зелёные поля Чуйской долины", en: "the green fields of the Chui valley", zh: "楚河谷的绿色田野" },
  issyk: { ru: "синий, как озеро Иссык-Куль", en: "blue like Lake Issyk-Kul", zh: "像伊塞克湖一样的蓝色" },
  naryn: { ru: "снежные сырты и высокие горы", en: "snowy highlands and high mountains", zh: "雪原与高山" },
  talas: { ru: "золото эпоса «Манас»", en: "the gold of the Manas epic", zh: "《玛纳斯》史诗的金色" },
  jalal: { ru: "ореховые леса Арсланбоба", en: "the walnut forests of Arslanbob", zh: "阿尔斯兰鲍布的核桃林" },
  osh: { ru: "красный камень Сулайман-Тоо", en: "the red stone of Sulaiman-Too", zh: "苏莱曼山的红色岩石" },
  batken: { ru: "баткенский абрикос", en: "Batken apricots", zh: "巴特肯杏" },
};

type Frame = { x: number; y: number; w: number; h: number };
const FULL: Frame = { x: 0, y: 0, w: MAP_VIEW.w, h: MAP_VIEW.h };

export function RegionMap({ places, full = true }: { places: Place[]; full?: boolean }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const box = useRef<HTMLDivElement | null>(null);

  const region = REGION_SHAPES.find((r) => r.id === open) ?? null;

  const staysOf = (id: string) => places.filter((p) => regionOf(p.lat, p.lng) === id);
  const poiOf = (id: string) => POI.filter((p) => POI_REGION[p.id] === id);

  const inRegion = useMemo(
    () => (open ? { poi: poiOf(open), stays: staysOf(open) } : { poi: [] as Poi[], stays: [] as Place[] }),
    [open, places], // eslint-disable-line react-hooks/exhaustive-deps
  );

  /** Кадр: вся страна или одна область во весь размер. */
  const target = useMemo<Frame>(() => {
    if (!region) return FULL;
    const [l, tp, r, b] = region.bbox;
    const pad = Math.max((r - l), (b - tp)) * 0.08 + 10;
    const w = r - l + pad * 2;
    const h = b - tp + pad * 2;
    // держим пропорцию кадра, чтобы область не растягивало
    const ratio = MAP_VIEW.w / MAP_VIEW.h;
    const fw = Math.max(w, h * ratio);
    const fh = fw / ratio;
    return { x: (l + r) / 2 - fw / 2, y: (tp + b) / 2 - fh / 2, w: fw, h: fh };
  }, [region]);

  // Плавный наезд: кадр едет к выбранной области за ~0,7 с.
  const [frame, setFrame] = useState<Frame>(FULL);
  const cur = useRef<Frame>(FULL);
  useEffect(() => {
    const from = { ...cur.current };
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { cur.current = target; setFrame(target); return; }
    const t0 = performance.now();
    const dur = 720;
    let raf = 0;
    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const step = (now: number) => {
      const e = ease(Math.min(1, (now - t0) / dur));
      const f = {
        x: from.x + (target.x - from.x) * e,
        y: from.y + (target.y - from.y) * e,
        w: from.w + (target.w - from.w) * e,
        h: from.h + (target.h - from.h) * e,
      };
      if (e >= 1) { cur.current = target; setFrame(target); return; }
      cur.current = f;
      setFrame(f);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const k = MAP_VIEW.w / target.w;     // во сколько раз всё увеличено (итоговый кадр)
  const kNow = MAP_VIEW.w / frame.w;  // текущий, во время наезда
  const open_ = (id: string | null) => {
    setOpen(id);
    if (id) box.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  /** Раскладка подписей: ставим по очереди и пропускаем те, что перекрываются. */
  const labelled = useMemo(() => {
    if (!region) return [] as { p: Poi; side: number; show: boolean }[];
    const CH = 11 / k * 0.56;              // ширина знака
    const H = 13 / k;
    const boxes: [number, number, number, number][] = inRegion.stays.map((st) => {
      const x = mapX(st.lng), y = mapY(st.lat);
      return [x - 15 / k, y - 26 / k, x + 15 / k, y + 8 / k] as [number, number, number, number];
    });
    const hits = (b: [number, number, number, number]) =>
      boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
    // крупные объекты получают подпись первыми
    const order = [...inRegion.poi].sort((a, b) => RANK.indexOf(a.kind) - RANK.indexOf(b.kind));
    const out = order.map((p) => {
      const x = mapX(p.lng), y = mapY(p.lat);
      const w = pick(p.name, lang).length * CH;
      for (const side of [1, -1]) {
        const b: [number, number, number, number] = side > 0
          ? [x + 8 / k, y - H / 2, x + 8 / k + w, y + H / 2]
          : [x - 8 / k - w, y - H / 2, x - 8 / k, y + H / 2];
        if (!hits(b)) { boxes.push(b); return { p, side, show: true }; }
      }
      return { p, side: 1, show: false };
    });
    return out;
  }, [region, inRegion.poi, inRegion.stays, k, lang]);

  const found = [
    ...POI.filter((p) => !q || pick(p.name, lang).toLowerCase().includes(q.toLowerCase())),
  ].slice(0, 40);

  const statsOf = (id: string) => ({ stays: staysOf(id).length, poi: poiOf(id).length });

  return (
    <section>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_1fr]">
        {/* сцена: тёмная, как 3D-карта NOMAD */}
        <div ref={box} className="relative min-w-0 lg:min-h-[300px] overflow-hidden rounded-[24px] border border-[rgba(249,200,14,.18)] bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,.08),rgba(0,0,0,.18))] shadow-[0_24px_60px_rgba(110,8,24,.28)]">
          <svg
            viewBox={`${frame.x} ${frame.y} ${frame.w} ${frame.h}`}
            className="block h-auto w-full select-none lg:h-full"
            role="img"
            aria-label={t.common.regionsTitle}
          >
            {REGION_SHAPES.map((r) => {
              const other = open !== null && open !== r.id;
              const lit = hover === r.id || open === r.id;
              return (
                <path
                  key={r.id}
                  d={r.d}
                  fill={r.color}
                  stroke="#C8102E"
                  strokeWidth={1.6 / kNow}
                  strokeLinejoin="round"
                  className={open ? "" : "cursor-pointer"}
                  style={{
                    opacity: other ? 0 : open ? 1 : hover && !lit ? 0.55 : 0.95,
                    pointerEvents: other ? "none" : "auto",
                    filter: lit ? "brightness(1.08) drop-shadow(0 0 6px rgba(249,200,14,.35))" : "none",
                    transition: "opacity .45s ease, filter .25s ease",
                  }}
                  onMouseEnter={() => setHover(r.id)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => !open && open_(r.id)}
                />
              );
            })}

            <g fill="#9FD0EA" opacity={0.9} style={{ pointerEvents: "none" }}>
              {REGION_LAKES.filter((d) => !region || inBox(d, region.bbox)).map((d, i) => <path key={i} d={d} />)}
            </g>

            {!open && REGION_SHAPES.map((r) => (
              <text
                key={r.id}
                x={r.label[0]}
                y={r.label[1]}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill="#FFFFFF"
                stroke="rgba(110,8,24,.7)"
                strokeWidth={3}
                style={{ pointerEvents: "none", paintOrder: "stroke" }}
              >
                {pick(r.name, lang)}
              </text>
            ))}

            {region && frame === target && labelled.map(({ p, side, show }) => {
              const kind = POI_KINDS.find((x) => x.kind === p.kind)!;
              return (
                <g key={p.id} transform={`translate(${mapX(p.lng)} ${mapY(p.lat)})`} style={{ pointerEvents: "none" }}>
                  <circle r={5 / k} fill={kind.color} stroke="#FFFFFF" strokeWidth={1.8 / k} />
                  {show && (
                    <text
                      x={(side > 0 ? 9 : -9) / k}
                      y={4 / k}
                      textAnchor={side > 0 ? "start" : "end"}
                      fontSize={11 / k}
                      fontWeight={700}
                      fill="#FFFFFF"
                      stroke="rgba(110,8,24,.85)"
                      strokeWidth={3 / k}
                      style={{ paintOrder: "stroke" }}
                    >
                      {pick(p.name, lang)}
                    </text>
                  )}
                </g>
              );
            })}

            {region && frame === target && inRegion.stays.map((p) => (
              <g key={p.slug} transform={`translate(${mapX(p.lng)} ${mapY(p.lat)})`} style={{ pointerEvents: "none" }}>
                <g transform={`scale(${1 / k})`}>
                  <path d="M0 6 C-9 -6 -13 -12 -13 -17 A13 13 0 0 1 13 -17 C13 -12 9 -6 0 6 Z" fill="#C8102E" stroke="#FFFFFF" strokeWidth="1.6" />
                  <circle cx="0" cy="-17" r="4.5" fill="#FFFFFF" />
                </g>
              </g>
            ))}
          </svg>

          {open && (
            <button
              type="button"
              onClick={() => open_(null)}
              className="absolute left-3 top-3 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[rgba(110,8,24,.75)] px-4 text-[13px] font-semibold text-white backdrop-blur sm:left-4 sm:top-4"
            >
              <Icon name="back" size={15} strokeWidth={1.9} />
              {t.common.wholeCountry}
            </button>
          )}

          {!open && (
            <p className="pointer-events-none absolute bottom-3 left-4 m-0 rounded-full border border-white/10 bg-[rgba(110,8,24,.75)] px-3 py-1.5 text-[12px] text-white/75">
              {t.common.regionTap}
            </p>
          )}
        </div>

        {/* панель области: одинаковые отступы между всеми блоками */}
        <div className="flex min-w-0 flex-col gap-5 rounded-[24px] border border-[rgba(249,200,14,.18)] bg-white/[.06] backdrop-blur-sm p-6 text-white shadow-[0_24px_60px_rgba(110,8,24,.28)] sm:p-7">
          {region ? (
            <>
              <div className="flex flex-col gap-2">
                <span className="eyebrow eyebrow-light flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: region.color }} />
                  {t.common.region}
                </span>
                <h3 className="display m-0 text-[28px] leading-[1.1] text-white">{pick(region.name, lang)}</h3>
                <p className="m-0 text-[15px] leading-relaxed text-white/75">{pick(region.lead, lang)}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[14px] border border-white/10 bg-white/[.05] px-4 py-3">
                  <small className="block text-[12.5px] text-white/60">{t.nav.stays}</small>
                  <strong className="mt-0.5 block text-[22px] leading-tight">{inRegion.stays.length}</strong>
                </div>
                <div className="rounded-[14px] border border-white/10 bg-white/[.05] px-4 py-3">
                  <small className="block text-[12.5px] text-white/60">{t.common.mapPage}</small>
                  <strong className="mt-0.5 block text-[22px] leading-tight text-gold">{inRegion.poi.length}</strong>
                </div>
              </div>
              <p className="m-0 flex items-start gap-2.5 rounded-[14px] bg-white/[.04] px-4 py-3 text-[14px] leading-snug text-white/80">
                <span className="mt-[5px] h-2.5 w-2.5 flex-none rounded-full" style={{ background: region.color }} />
                {pick(WHY[region.id] ?? { ru: "", en: "", zh: "" }, lang)}
              </p>
              {inRegion.stays.length > 0 && (
                <ul className="m-0 grid min-w-0 list-none grid-cols-1 gap-2 p-0">
                  {inRegion.stays.slice(0, 3).map((p) => (
                    <li key={p.slug} className="min-w-0">
                      <Link href={`/place/${p.slug}/`} className="flex items-center justify-between gap-3 rounded-[14px] border border-white/[.08] bg-white/[.04] px-4 py-3 text-[14px] font-semibold text-white no-underline hover:border-[rgba(249,200,14,.4)]">
                        <span className="min-w-0 truncate">{pick(p.title, lang)}</span>
                        <span className="flex-none text-gold">${p.pricePerPersonUsd}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                <span className="eyebrow eyebrow-light">{t.common.regions}</span>
                <h3 className="display m-0 text-[26px] leading-[1.15] text-white">{t.common.regionTap}</h3>
              </div>
              <ul className="m-0 grid min-w-0 list-none grid-cols-1 gap-1 p-0">
                {REGION_SHAPES.map((r) => (
                  <li key={r.id} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => open_(r.id)}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-[12px] border-0 bg-transparent px-3 py-2.5 text-left text-[14px] text-white/75 hover:bg-white/[.06]"
                    >
                      <span className="h-3 w-3 flex-none rounded-full" style={{ background: r.color }} />
                      <strong className="w-[104px] flex-none font-semibold text-white">{pick(r.name, lang)}</strong>
                      <span className="min-w-0 truncate">{pick(WHY[r.id], lang)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="mt-auto flex flex-wrap gap-3">
            {region ? (
              <>
                <Link href="/stays/" className="pill pill-accent h-11 px-5 text-[14px]">{t.common.allStays}</Link>
                <button type="button" onClick={() => open_(null)} className="pill pill-light h-11 cursor-pointer px-5 text-[14px]">{t.common.wholeCountry}</button>
              </>
            ) : (
              <Link href="/map/" className="pill pill-accent h-11 px-5 text-[14px]">{t.common.mapPage}</Link>
            )}
          </div>
        </div>
      </div>

      {/* быстрые кнопки областей: карточки с цветом области и числом мест */}
      <ul className="-mx-5 m-0 mt-5 flex list-none gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-7">
        {REGION_SHAPES.map((r) => {
          const n = statsOf(r.id);
          const on = open === r.id;
          return (
            <li key={r.id} className="flex-none sm:flex-auto">
              <button
                type="button"
                onClick={() => open_(on ? null : r.id)}
                aria-pressed={on}
                className={`relative flex h-[60px] w-[150px] cursor-pointer items-center gap-3 overflow-hidden rounded-[16px] border pl-4 pr-3 text-left transition-colors sm:w-full ${
                  on
                    ? "border-[#F2B01E] bg-[#F2B01E] text-[#3A0A10]"
                    : "border-[rgba(127,110,100,.28)] bg-paper text-fg hover:border-[#F2B01E]"
                }`}
              >
                <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: r.color }} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold leading-tight">{pick(r.name, lang)}</span>
                  <span className={`block text-[12px] leading-tight ${on ? "text-[#3A0A10]/70" : "text-fg-subtle"}`}>{n.stays + n.poi} {t.common.pointsShort}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* что внутри области */}
      {!full ? null : region ? (
        <div className="mt-8 border-t border-rule pt-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[34rem]">
              <span className="eyebrow flex items-center gap-2.5">
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: region.color }} />
                {t.common.region}
              </span>
              <h3 className="display m-0 mt-3 text-[clamp(22px,3.4vw,34px)]">{pick(region.name, lang)}</h3>
              <p className="m-0 mt-3 text-[16px] leading-relaxed text-fg-muted">{pick(region.lead, lang)}</p>
            </div>
            <p className="m-0 text-[13px] text-fg-subtle">
              {t.common.found}: {inRegion.poi.length + inRegion.stays.length}
            </p>
          </div>

          {inRegion.stays.length > 0 && (
            <Group title={t.nav.stays} color="#C8102E">
              {inRegion.stays.map((p) => (
                <Card
                  key={p.slug}
                  href={`/place/${p.slug}/`}
                  top={pick(p.place, lang)}
                  title={pick(p.title, lang)}
                  note={`$${p.pricePerPersonUsd} · ${p.altitudeM} ${t.common.altitude}`}
                  cta={t.common.view}
                />
              ))}
            </Group>
          )}

          {POI_KINDS.map((k2) => {
            const list = inRegion.poi.filter((p) => p.kind === k2.kind);
            if (!list.length) return null;
            return (
              <Group key={k2.kind} title={pick(k2.label, lang)} color={k2.color}>
                {list.map((p) => (
                  <Card
                    key={p.id}
                    href={p.story ? `/stories/${p.story}/` : undefined}
                    title={pick(p.name, lang)}
                    note={p.note ? pick(p.note, lang) : undefined}
                    cta={p.story ? t.common.readMore : undefined}
                  />
                ))}
              </Group>
            );
          })}
        </div>
      ) : (
        /* пока область не выбрана — поиск по всем точкам */
        <div className="mt-8 border-t border-rule pt-6">
          <label htmlFor="rm-q" className="eyebrow">{t.common.mapSearch}</label>
          <input
            id="rm-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.common.mapSearch}
            className="mt-3 h-12 w-full rounded-full border border-rule-strong bg-paper px-5 text-[15px] outline-none focus:border-ink"
          />
          {q && (
            <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {found.map((p) => {
                const rid = POI_REGION[p.id];
                const r = REGION_SHAPES.find((x) => x.id === rid);
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => open_(rid)}
                      className="surface surface-hover flex w-full cursor-pointer items-center gap-3 rounded-xl p-3 text-left"
                    >
                      <span className="h-3 w-3 flex-none rounded-full" style={{ background: r?.color }} />
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold">{pick(p.name, lang)}</span>
                        {r && <span className="block text-[12px] text-fg-subtle">{pick(r.name, lang)}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
              {found.length === 0 && <li className="text-[14px] text-fg-subtle">{t.common.mapNothing}</li>}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

function Group({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <h4 className="eyebrow flex items-center gap-2">
        <span className="h-3 w-3 rounded-full" style={{ background: color }} />
        {title}
      </h4>
      <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>
    </div>
  );
}

function Card({ href, top, title, note, cta }: { href?: string; top?: string; title: string; note?: string; cta?: string }) {
  const body = (
    <>
      {top && <span className="text-[13px] text-fg-subtle">{top}</span>}
      <span className="text-[15px] font-semibold leading-snug">{title}</span>
      {note && <span className="mt-1 text-[13px] leading-snug text-fg-muted">{note}</span>}
      {cta && <span className="mt-2 text-[14px] font-semibold text-teal">{cta} →</span>}
    </>
  );
  return (
    <li>
      {href ? (
        <Link href={href} className="surface surface-hover flex h-full flex-col rounded-xl p-4 text-fg no-underline">
          {body}
        </Link>
      ) : (
        <div className="surface flex h-full flex-col rounded-xl p-4">{body}</div>
      )}
    </li>
  );
}

/** Попадает ли фигура в охват области (грубо, по первой точке). */
function inBox(d: string, b: [number, number, number, number]): boolean {
  const m = d.match(/M\s*(-?[\d.]+)[ ,](-?[\d.]+)/);
  if (!m) return true;
  const x = parseFloat(m[1]), y = parseFloat(m[2]);
  return x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
}

/** Область точки: сперва по расчёту, иначе по ближайшей подписи. */
function regionOf(lat: number, lng: number): string {
  const x = mapX(lng), y = mapY(lat);
  let best = REGION_SHAPES[0].id, dist = Infinity;
  for (const r of REGION_SHAPES) {
    const [l, t, rr, b] = r.bbox;
    const inside = x >= l && x <= rr && y >= t && y <= b;
    const d = (r.label[0] - x) ** 2 + (r.label[1] - y) ** 2 - (inside ? 1e5 : 0);
    if (d < dist) { dist = d; best = r.id; }
  }
  return best;
}
