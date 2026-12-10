"use client";

import { useState } from "react";
import { REGIONS } from "@/data/places";
import { pick, useLang } from "@/lib/i18n";
import { Icon, Tunduk, type IconName } from "@/components/ui";

import { RevealItem } from "@/components/motion";
import { PageHead } from "@/components/PageHead";

const field = "field";
const STEP_ICONS: IconName[] = ["chat", "check", "coin"];

export default function HostsPage() {
  const { lang, t } = useLang();
  const [status, setStatus] = useState<"new" | "yes" | "no">("new");
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHead eyebrow={t.hosts.eyebrow} title={t.hosts.title} sub={t.hosts.text} />

      <section className="py-14 sm:py-[84px]">
        <div className="mx-auto grid w-full max-w-[1220px] items-start gap-10 px-5 sm:px-10 lg:grid-cols-[1fr_minmax(320px,400px)] lg:gap-14">
          <div>
            <ol className="m-0 grid list-none gap-[18px] p-0">
              {t.hosts.steps.map((s, i) => (
                <RevealItem key={s.t} delay={i * 90} className="surface flex gap-4 p-[22px]">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-teal-soft text-ink">
                    <Icon name={STEP_ICONS[i]} size={20} strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="m-0 text-[17px] font-bold text-ink-2">{s.t}</h2>
                      <span className="text-[20px] font-bold leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="m-0 mt-2 text-[14.5px] leading-relaxed text-fg-muted">{s.d}</p>
                  </div>
                </RevealItem>
              ))}
            </ol>

            <p className="m-0 mt-5 text-[13px] text-fg-muted">{t.hosts.try}</p>
          </div>

          {/* Как это выглядит у хозяина */}
          <div className="panel mx-auto w-full max-w-[400px] overflow-hidden">
            <div className="flex items-center gap-3 border-b border-rule px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-cream">
                <Tunduk size={18} strokeWidth={1.4} />
              </span>
              <div className="min-w-0">
                <p className="m-0 text-[15px] font-medium">Конок бот</p>
                <p className="m-0 text-[12px] text-fg-subtle">Соң-Көл · Асеке-апа</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 bg-cream-2/60 px-4 py-5">
              <span className="eyebrow self-center">Бүгүн</span>

              <div className="max-w-[320px] self-start rounded-[4px_16px_16px_16px] bg-paper p-4">
                <p className="serif m-0 text-[17px]">Жаңы брондоо</p>
                <dl className="m-0 mt-3 flex flex-col">
                  {[["Конок", "Anna, Германия"], ["Күнү", "12–14-июль (2 түн)"], ["Адам саны", "2"], ["Кошумча", "ат сейили, трансфер"], ["Сизге түшөт", "8 900 сом"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-b border-rule py-1.5 text-[13px] last:border-b-0">
                      <dt className="m-0 text-fg-subtle">{k}</dt>
                      <dd className="m-0 text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="m-0 mt-3 text-[12px] leading-relaxed text-fg-subtle">
                  Конок картасы менен төлөдү. Акча келгенден кийин Элсомго түшөт.
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button" onClick={() => setStatus("yes")}
                    className={`h-11 flex-1 cursor-pointer rounded-full text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors ${status === "yes" ? "bg-teal" : "bg-ink hover:bg-teal"}`}
                  >
                    Кабыл алам
                  </button>
                  <button
                    type="button" onClick={() => setStatus("no")}
                    className="h-11 flex-1 cursor-pointer rounded-full border border-rule text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-ink"
                  >
                    Жок
                  </button>
                </div>
              </div>

              {status === "yes" && (
                <>
                  <div className="max-w-[260px] self-end rounded-[16px_4px_16px_16px] bg-ink px-4 py-2.5 text-[14px] text-cream">Кабыл алдым</div>
                  <div className="max-w-[320px] self-start rounded-[4px_16px_16px_16px] bg-paper p-4 text-[13px] leading-relaxed">
                    <p className="m-0 font-medium">Рахмат! Брондоо ырасталды.</p>
                    <p className="m-0 mt-1.5">Anna 12-июлда саат 15:00дө келет. Айдоочу Нурбек сиз менен байланышат.</p>
                  </div>
                </>
              )}

              {status === "no" && (
                <div className="max-w-[320px] self-start rounded-[4px_16px_16px_16px] bg-paper p-4 text-[13px]">
                  Түшүнүктүү. Конокко башка юрта сунуштайбыз.
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-rule px-4 py-4">
              {["Календарь", "Баалар", "Сүрөт кошуу", "Акчам"].map((b) => (
                <span key={b} className="rounded-full border border-rule-strong px-3.5 py-1.5 text-[12px] text-fg-muted">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="join" className="scroll-mt-24 px-5 pb-14 sm:px-10 sm:pb-[84px]">
       <div className="pine-card mx-auto grid w-full max-w-[1220px] gap-9 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
        <div>
        <span className="eyebrow eyebrow-light">{t.hosts.joinEyebrow}</span>
        <h2 className="display m-0 mt-2.5 max-w-[16ch] text-[clamp(32px,3.3vw,45px)] leading-[1.08] text-white">{t.hosts.joinTitle}</h2>
        <p className="m-0 mt-4 max-w-[54ch] text-[15.5px] leading-relaxed text-white/[.84]">{t.hosts.joinText}</p>
        </div>
        <div className="rounded-2xl bg-paper p-6 text-fg sm:p-7">

        {sent ? (
          <div role="status" className="flex items-start gap-4 rounded-[10px] border-l-[3px] border-teal bg-cream px-5 py-5">
            <Icon name="check" size={20} strokeWidth={2} className="mt-0.5 flex-none text-success" />
            <p className="m-0 text-[16px] leading-relaxed">
              {t.hosts.sent}
              <span className="mt-1 block text-[13px] text-fg-subtle">{t.hosts.sentNote}</span>
            </p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="h-name" className="text-[13.5px] font-bold text-ink-2">{t.hosts.yourName}</label>
                <input id="h-name" required className={field} autoComplete="name" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="h-phone" className="text-[13.5px] font-bold text-ink-2">{t.hosts.yourPhone}</label>
                <input id="h-phone" type="tel" required className={field} placeholder="+996 …" autoComplete="tel" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="h-region" className="text-[13.5px] font-bold text-ink-2">{t.hosts.region}</label>
                <select id="h-region" className={field}>
                  {REGIONS.filter((r) => r.key !== "all").map((r) => <option key={r.key}>{pick(r.label, lang)}</option>)}
                  <option>Ош</option><option>Талас</option><option>Баткен</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="h-type" className="text-[13.5px] font-bold text-ink-2">{t.hosts.whatYouHave}</label>
                <select id="h-type" className={field}>
                  {t.hosts.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" className="pill pill-accent w-full">{t.hosts.send}</button>
          </form>
        )}
        </div>
       </div>
      </section>
    </>
  );
}
