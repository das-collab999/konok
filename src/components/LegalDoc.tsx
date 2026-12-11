"use client";

import { useLang } from "@/lib/i18n";
import { EthnoBand } from "@/components/ethno";

/** Раздел документа: заголовок и пункты (номера 1.1, 1.2 … ставятся сами). */
export type Sec = { h: [string, string]; p: [string, string][] };

/** Официальный документ: шапка по центру, пункты с номерами, русский и английский (китайский берёт английский). */
export function LegalDoc({ kind, title, secs }: { kind: [string, string]; title: [string, string]; secs: Sec[] }) {
  const { lang } = useLang();
  const i = lang === "en" || lang === "zh" ? 1 : 0;
  return (
    <>
      <EthnoBand id="legal-band" />
      <article className="mx-auto w-full max-w-[780px] px-5 pb-16 pt-10 sm:px-10 sm:pt-14">
        <header className="text-center">
          <p className="m-0 text-[12.5px] font-bold uppercase tracking-[0.18em] text-[#C8102E]">{kind[i]}</p>
          <h1 className="display m-0 mx-auto mt-3 max-w-[22ch] text-[clamp(24px,4vw,36px)] leading-tight text-ink-2">{title[i]}</h1>
          <p className="m-0 mt-4 text-[14px] text-fg-subtle">{i ? "Bishkek · Version of 11 December 2026" : "г. Бишкек · Редакция от 11 декабря 2026 г."}</p>
          <div className="mx-auto mt-6 h-px w-24 bg-[#C8102E]/40" />
        </header>

        <div className="mt-10 rounded-[22px] border border-rule bg-paper px-5 py-7 shadow-[0_14px_36px_rgba(94,10,18,.06)] sm:px-10 sm:py-10">
          {secs.map((s, k) => (
            <section key={k} className={k ? "mt-8" : ""}>
              <h2 className="m-0 text-[17px] font-bold uppercase tracking-[0.04em] text-ink-2">{k + 1}. {s.h[i]}</h2>
              <ol className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
                {s.p.map((x, j) => (
                  <li key={j} className="grid grid-cols-[42px_1fr] text-[15px] leading-[1.65] text-fg [hyphens:auto]">
                    <span className="font-semibold text-fg-subtle">{k + 1}.{j + 1}</span>
                    <span>{x[i]}</span>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <p className="m-0 mt-6 text-center text-[13px] leading-relaxed text-fg-subtle">
          {i
            ? "Version for the pilot launch. The operator's legal details will be published after the legal entity is registered."
            : "Редакция для пилотного запуска. Реквизиты оператора будут опубликованы после регистрации юридического лица."}
        </p>
      </article>
    </>
  );
}
