"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { POI, POI_KINDS, type PoiKind } from "@/data/poi";
import { POI_REGION, REGION_LAKES, REGION_SHAPES } from "@/data/regions";
import { MAP_VIEW, mapX, mapY } from "@/data/map-shapes";
import type { Place } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { Icon } from "./ui";

/**
 * Карта по областям.
 *
 * Семь областей, у каждой свой цвет. Нажатие разворачивает область:
 * карта подъезжает к ней, остальные уходят на второй план, а снизу
 * появляется, что там можно посмотреть.
 */
export function RegionMap({ places }: { places: Place[] }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  const region = REGION_SHAPES.find((r) => r.id === open) ?? null;

  // что показывать снизу, когда область раскрыта
  const inRegion = useMemo(() => {
    if (!open) return { poi: [], stays: [] as Place[] };
    return {
      poi: POI.filter((p) => POI_REGION[p.id] === open),
      stays: places.filter((p) => POI_REGION[`place-${p.slug}`] === open
        || nearestRegion(p.lat, p.lng) === open),
    };
  }, [open, places]);

  /** Подводим вид к области: масштаб и сдвиг считаем по её охвату. */
  const view = useMemo(() => {
    if (!region) return { k: 1, x: 0, y: 0 };
    const [l, tp, r, b] = region.bbox;
    const pad = 26;
    const k = Math.min(MAP_VIEW.w / (r - l + pad * 2), MAP_VIEW.h / (b - tp + pad * 2), 3.2);
    return { k, x: MAP_VIEW.w / 2 - ((l + r) / 2) * k, y: MAP_VIEW.h / 2 - ((tp + b) / 2) * k };
  }, [region]);

  const byKind = (kind: PoiKind) => inRegion.poi.filter((p) => p.kind === kind);

  return (
    <section>
      <div className="relative overflow-hidden rounded-2xl border border-rule bg-[#EFE8DA]">
        <svg
          viewBox={`0 0 ${MAP_VIEW.w} ${MAP_VIEW.h}`}
          className="block w-full select-none"
          role="img"
          aria-label={t.common.regionsTitle}
        >
          <g
            style={{
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
              transition: "transform .85s cubic-bezier(.3,.8,.3,1)",
            }}
          >
            {REGION_SHAPES.map((r) => {
              const dim = open !== null && open !== r.id;
              const lit = hover === r.id || open === r.id;
              return (
                <path
                  key={r.id}
                  d={r.d}
                  fill={r.color}
                  stroke="#F6F1E7"
                  strokeWidth={1.6 / view.k}
                  className="cursor-pointer"
                  style={{
                    opacity: dim ? 0.2 : lit ? 1 : 0.88,
                    transition: "opacity .4s ease",
                  }}
                  onMouseEnter={() => setHover(r.id)}
                  onMouseLeave={() => setHover(null)}
                  onClick={() => setOpen(open === r.id ? null : r.id)}
                />
              );
            })}

            <g fill="#8FB8D6" opacity={open ? 0.45 : 0.75} style={{ pointerEvents: "none" }}>
              {REGION_LAKES.map((d, i) => <path key={i} d={d} />)}
            </g>

            {/* точки появляются, когда область раскрыта */}
            {region && inRegion.poi.map((p) => (
              <g key={p.id} transform={`translate(${mapX(p.lng)} ${mapY(p.lat)})`} style={{ pointerEvents: "none" }}>
                <circle r={4 / view.k} fill="#FFFDF8" stroke="#16130F" strokeWidth={1.1 / view.k} />
              </g>
            ))}

            {/* подписи областей */}
            {REGION_SHAPES.map((r) => (
              <text
                key={r.id}
                x={r.label[0]}
                y={r.label[1]}
                textAnchor="middle"
                fontSize={(open === r.id ? 13 : 16) / view.k}
                fontWeight={600}
                fill="#FFFDF8"
                style={{
                  pointerEvents: "none",
                  opacity: open !== null && open !== r.id ? 0 : 1,
                  transition: "opacity .4s ease",
                  paintOrder: "stroke",
                }}
                stroke="rgba(22,19,15,.35)"
                strokeWidth={2.4 / view.k}
              >
                {pick(r.name, lang)}
              </text>
            ))}
          </g>
        </svg>

        {open && (
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="absolute left-4 top-4 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-rule-strong bg-paper/95 px-4 text-[13px] font-medium shadow-[0_2px_10px_rgba(22,19,15,.18)]"
          >
            <Icon name="back" size={15} strokeWidth={1.8} />
            {t.common.wholeCountry}
          </button>
        )}
      </div>

      {/* полоска областей: то же самое, но пальцем на телефоне */}
      <ul className="-mx-5 m-0 mt-4 flex list-none gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {REGION_SHAPES.map((r) => (
          <li key={r.id} className="flex-none">
            <button
              type="button"
              onClick={() => setOpen(open === r.id ? null : r.id)}
              aria-pressed={open === r.id}
              className={`flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13px] transition-colors ${
                open === r.id ? "border-ink bg-ink text-cream" : "border-rule-strong text-fg-muted hover:border-ink"
              }`}
            >
              <span className="h-3 w-3 flex-none rounded-full" style={{ background: r.color }} />
              {pick(r.name, lang)}
            </button>
          </li>
        ))}
      </ul>

      {/* что внутри области */}
      {region && (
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
            <div className="mt-8">
              <h4 className="eyebrow">{t.nav.stays}</h4>
              <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {inRegion.stays.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/place/${p.slug}/`}
                      className="surface surface-hover flex h-full flex-col gap-1 rounded-xl p-4 text-fg no-underline"
                    >
                      <span className="text-[13px] text-fg-subtle">{pick(p.place, lang)}</span>
                      <span className="text-[15px] font-semibold leading-snug">{pick(p.title, lang)}</span>
                      <span className="mt-1 text-[13px] text-fg-muted">${p.pricePerPersonUsd} · {p.altitudeM} {t.common.altitude}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {POI_KINDS.filter((k) => byKind(k.kind).length > 0).map((k) => (
            <div key={k.kind} className="mt-8">
              <h4 className="eyebrow flex items-center gap-2">
                <span className="h-3 w-3 rounded-full" style={{ background: k.color }} />
                {pick(k.label, lang)}
              </h4>
              <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {byKind(k.kind).map((p) => {
                  const body = (
                    <>
                      <span className="text-[15px] font-semibold leading-snug">{pick(p.name, lang)}</span>
                      {p.note && <span className="mt-1 text-[13px] leading-snug text-fg-muted">{pick(p.note, lang)}</span>}
                      {p.story && (
                        <span className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent">
                          {t.common.readMore} →
                        </span>
                      )}
                    </>
                  );
                  return (
                    <li key={p.id}>
                      {p.story ? (
                        <Link href={`/stories/${p.story}/`} className="surface surface-hover flex h-full flex-col rounded-xl p-4 text-fg no-underline">
                          {body}
                        </Link>
                      ) : (
                        <div className="surface flex h-full flex-col rounded-xl p-4">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** Запасной способ отнести место к области — по ближайшей подписи. */
function nearestRegion(lat: number, lng: number): string {
  const x = mapX(lng), y = mapY(lat);
  let best = REGION_SHAPES[0].id, dist = Infinity;
  for (const r of REGION_SHAPES) {
    const d = (r.label[0] - x) ** 2 + (r.label[1] - y) ** 2;
    if (d < dist) { dist = d; best = r.id; }
  }
  return best;
}
