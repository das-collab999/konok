"use client";

import { useMemo, useRef, useState } from "react";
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
export function RegionMap({ places }: { places: Place[] }) {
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
  const frame = useMemo(() => {
    if (!region) return { x: 0, y: 0, w: MAP_VIEW.w, h: MAP_VIEW.h };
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

  const k = MAP_VIEW.w / frame.w;      // во сколько раз всё увеличено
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

  return (
    <section>
      <div ref={box} className="relative overflow-hidden rounded-2xl border border-rule bg-[#EDE6D8]">
        <svg
          viewBox={`${frame.x} ${frame.y} ${frame.w} ${frame.h}`}
          className="block w-full select-none"
          style={{ transition: "none" }}
          role="img"
          aria-label={t.common.regionsTitle}
        >
          {/* сама страна — только когда область не выбрана */}
          {REGION_SHAPES.map((r) => {
            const hidden = open !== null && open !== r.id;
            if (hidden) return null;
            const lit = hover === r.id || open === r.id;
            return (
              <path
                key={r.id}
                d={r.d}
                fill={r.color}
                stroke="#F6F1E7"
                strokeWidth={1.8 / k}
                className={open ? "" : "cursor-pointer"}
                style={{ opacity: lit ? 1 : 0.9, transition: "opacity .35s ease" }}
                onMouseEnter={() => setHover(r.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => !open && open_(r.id)}
              />
            );
          })}

          {/* озёра: на общем виде все, в раскрытой области — только её */}
          <g fill="#8FB8D6" opacity={0.85} style={{ pointerEvents: "none" }}>
            {REGION_LAKES.filter((d) => !region || inBox(d, region.bbox)).map((d, i) => <path key={i} d={d} />)}
          </g>

          {/* подписи областей на общем виде */}
          {!open && REGION_SHAPES.map((r) => (
            <text
              key={r.id}
              x={r.label[0]}
              y={r.label[1]}
              textAnchor="middle"
              fontSize={15}
              fontWeight={600}
              fill="#FFFDF8"
              stroke="rgba(22,19,15,.4)"
              strokeWidth={2.6}
              style={{ pointerEvents: "none", paintOrder: "stroke" }}
            >
              {pick(r.name, lang)}
            </text>
          ))}

          {/* точки с названиями: подпись ставим, только если не налезает */}
          {region && labelled.map(({ p, side, show }) => {
            const kind = POI_KINDS.find((x) => x.kind === p.kind)!;
            return (
              <g key={p.id} transform={`translate(${mapX(p.lng)} ${mapY(p.lat)})`} style={{ pointerEvents: "none" }}>
                <circle r={5 / k} fill={kind.color} stroke="#FFFDF8" strokeWidth={1.8 / k} />
                {show && (
                  <text
                    x={(side > 0 ? 9 : -9) / k}
                    y={4 / k}
                    textAnchor={side > 0 ? "start" : "end"}
                    fontSize={11 / k}
                    fontWeight={600}
                    fill="#22292E"
                    stroke="#EFE7D7"
                    strokeWidth={3 / k}
                    style={{ paintOrder: "stroke" }}
                  >
                    {pick(p.name, lang)}
                  </text>
                )}
              </g>
            );
          })}

          {region && inRegion.stays.map((p) => (
            <g key={p.slug} transform={`translate(${mapX(p.lng)} ${mapY(p.lat)})`} style={{ pointerEvents: "none" }}>
              <g transform={`scale(${1 / k})`}>
                <path d="M0 6 C-9 -6 -13 -12 -13 -17 A13 13 0 0 1 13 -17 C13 -12 9 -6 0 6 Z" fill="#8E2420" stroke="#FFFDF8" strokeWidth="1.6" />
                <circle cx="0" cy="-17" r="4.5" fill="#FFFDF8" />
              </g>
            </g>
          ))}
        </svg>

        {open && (
          <button
            type="button"
            onClick={() => open_(null)}
            className="absolute left-3 top-3 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-rule-strong bg-paper/95 px-4 text-[13px] font-semibold shadow-[0_2px_10px_rgba(22,19,15,.2)] sm:left-4 sm:top-4"
          >
            <Icon name="back" size={15} strokeWidth={1.9} />
            {t.common.wholeCountry}
          </button>
        )}

        {!open && (
          <p className="pointer-events-none absolute bottom-3 left-1/2 m-0 -translate-x-1/2 rounded-full bg-ink/70 px-4 py-2 text-[12px] font-medium text-cream sm:bottom-4">
            {t.common.regionTap}
          </p>
        )}
      </div>

      {/* полоска областей */}
      <ul className="-mx-5 m-0 mt-4 flex list-none gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {REGION_SHAPES.map((r) => (
          <li key={r.id} className="flex-none">
            <button
              type="button"
              onClick={() => open_(open === r.id ? null : r.id)}
              aria-pressed={open === r.id}
              className={`flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13px] transition-colors ${
                open === r.id ? "border-ink bg-ink text-cream" : "border-rule-strong text-fg-muted hover:border-ink"
              }`}
            >
              <span className="h-3 w-3 flex-none rounded-full" style={{ background: r.color }} />
              {pick(r.name, lang)}
              <span className={open === r.id ? "text-cream/70" : "text-fg-subtle"}>
                {poiOf(r.id).length + staysOf(r.id).length}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* что внутри области */}
      {region ? (
        <div className="mt-8 border-t border-rule pt-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[34rem]">
              <span className="eyebrow flex items-center gap-2.5">
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: region.color }} />
                {t.common.region}
              </span>
              <h3 className="display m-0 mt-3 text-[clamp(26px,4vw,40px)]">{pick(region.name, lang)}</h3>
              <p className="m-0 mt-3 text-[16px] leading-relaxed text-fg-muted">{pick(region.lead, lang)}</p>
            </div>
            <p className="m-0 text-[13px] text-fg-subtle">
              {t.common.found}: {inRegion.poi.length + inRegion.stays.length}
            </p>
          </div>

          {inRegion.stays.length > 0 && (
            <Group title={t.nav.stays} color="#8E2420">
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
      {cta && <span className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">{cta} →</span>}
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
