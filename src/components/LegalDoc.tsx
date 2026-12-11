"use client";

import { useLang } from "@/lib/i18n";
import { PageHead } from "@/components/PageHead";

export type Sec = { h: [string, string]; p: [string, string][] };

/** Юридический документ: русский текст, английский — для иностранцев (китайский берёт английский). */
export function LegalDoc({ eyebrow, title, sub, secs }: { eyebrow: [string, string]; title: [string, string]; sub: [string, string]; secs: Sec[] }) {
  const { lang } = useLang();
  const i = lang === "en" || lang === "zh" ? 1 : 0;
  return (
    <>
      <PageHead eyebrow={eyebrow[i]} title={title[i]} sub={sub[i]} />
      <article className="mx-auto max-w-[820px] px-5 py-10 sm:px-10 sm:py-14">
        <p className="m-0 mb-8 rounded-[14px] bg-[#FFF4D6] px-4 py-3 text-[14px] text-[#7A4A00]">
          {i ? "Draft for the pilot, December 2026. Reviewed by the team's lawyers; it is not a public offer yet." : "Проект документа для пилота, декабрь 2026. Его проверяют юристы команды; это ещё не публичная оферта."}
        </p>
        {secs.map((s, k) => (
          <section key={k} className="mb-8">
            <h2 className="display m-0 text-[22px] text-ink-2">{k + 1}. {s.h[i]}</h2>
            <ul className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
              {s.p.map((x, j) => (
                <li key={j} className="flex gap-3 text-[15.5px] leading-relaxed text-fg-muted">
                  <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-[#C8102E]" />
                  <span>{x[i]}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    </>
  );
}
