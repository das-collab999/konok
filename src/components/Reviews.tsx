"use client";

import { pick, useLang } from "@/lib/i18n";
import type { Review } from "@/data/reviews";

/** Звёзды рейтинга: закрашенные и пустые. */
export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill={i <= Math.round(value) ? "#E3A010" : "#EADDCB"} />
        </svg>
      ))}
    </span>
  );
}

/** Карточки отзывов с пометкой, что это примеры для демо. */
export function Reviews({ items, showPlace }: { items: Review[]; showPlace?: (slug: string) => string }) {
  const { lang, t } = useLang();
  if (!items.length) return null;
  return (
    <div>
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
        {items.map((r, i) => (
          <li key={i} className="surface flex flex-col p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <Stars value={r.rating} />
              <span className="text-[13px] text-fg-subtle">{pick(r.when, lang)} 2026</span>
            </div>
            <p className="m-0 mt-3 flex-1 text-[15.5px] leading-relaxed text-fg">«{pick(r.text, lang)}»</p>
            <div className="mt-4 flex items-center gap-3 border-t border-rule pt-3">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-teal-soft text-[15px] font-bold text-ink">{r.name[0]}</span>
              <span className="min-w-0 leading-tight">
                <strong className="block text-[15px] text-ink-2">{r.name}</strong>
                <span className="text-[13px] text-fg-muted">{pick(r.from, lang)}{showPlace ? ` · ${showPlace(r.place)}` : ""}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-4 text-[13px] text-fg-subtle">{t.common.reviewsDemo}</p>
    </div>
  );
}
