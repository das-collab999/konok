"use client";

import { useEffect, useState } from "react";
import { CONDITIONS, EMERGENCY, ETIQUETTE, MEALS, PACKING, PHRASES, TRANSPORT, type MealKind } from "@/data/guide";
import { pick, useLang } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import Link from "next/link";
import { PhotoSlot } from "@/components/PhotoSlot";
import { MEAL_PHOTO, TRANSPORT_PHOTO } from "@/data/photos";
import { storyForMeal } from "@/data/stories";
import { Medallion } from "@/components/ethno";
import { DrawIn, RevealItem } from "@/components/motion";
import { PageHead } from "@/components/PageHead";
import { EmbassyCard, FirstTimeToggle } from "@/components/Traveller";

const KINDS: MealKind[] = ["dinner", "breakfast", "snack", "drink"];
const IDS = ["food", "road", "conditions", "packing", "manners", "words", "help"] as const;
type Section = (typeof IDS)[number];

export function GuideClient() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<Section>("food");
  // Вкладки включаются только когда работает JavaScript: без него
  // страница остаётся одной длинной — весь текст всё равно доступен.
  const [tabs, setTabs] = useState(false);
  useEffect(() => setTabs(true), []);
  const show = (id: Section) => !tabs || tab === id;

  return (
    <>
      <PageHead eyebrow={t.guide.eyebrow} title={t.guide.title} sub={t.guide.sub} />

      {/* вкладки путеводителя: липнут под шапкой, листаются пальцем */}
      <nav aria-label={t.guide.eyebrow} className="sticky top-16 z-40 border-b border-rule bg-cream/95 backdrop-blur sm:top-[76px]">
        <ul className="m-0 flex list-none gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:mx-auto sm:max-w-[1220px] sm:px-10">
          {IDS.map((id) => (
            <li key={id} className="flex-none">
              <a
                href={`#${id}`}
                onClick={(e) => { if (tabs) { e.preventDefault(); setTab(id); window.scrollTo({ top: 0, behavior: "smooth" }); } }}
                aria-current={tabs && tab === id ? "page" : undefined}
                className={`inline-flex h-11 items-center whitespace-nowrap rounded-full border px-5 text-[14px] font-semibold no-underline transition-colors ${
                  tabs && tab === id ? "border-ink bg-ink text-white" : "border-rule bg-paper text-fg hover:border-teal"
                }`}
              >
                {t.guide.sections[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-[1220px] px-5 pt-5 sm:px-10">
        <FirstTimeToggle />
      </div>

      {/* -------------------------------------------------------- Кухня */}
      {show("food") && (
        <section id="food" className="mx-auto max-w-[1220px] scroll-mt-24 px-5 py-10 sm:py-16 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[30rem]">
              <span className="eyebrow">{t.guide.sections.food}</span>
              <h2 className="display m-0 mt-4 text-[clamp(22px,3.2vw,34px)]">{t.guide.foodTitle}</h2>
            </div>
            <p className="newbie m-0 max-w-[44ch] text-[15px] leading-relaxed text-fg-muted">{t.guide.foodSub}</p>
          </div>

          {KINDS.map((kind) => {
            const items = MEALS.filter((m) => m.kind === kind);
            if (!items.length) return null;
            return (
              <div key={kind} className="mt-12">
                <h3 className="eyebrow">{t.guide.kinds[kind]}</h3>
                <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((m) => (
                    <li key={m.title.ru} className="overflow-hidden surface">
                      <PhotoSlot name={MEAL_PHOTO[m.title.ru]} alt={pick(m.title, lang)} sizes="(max-width: 640px) 76vw, 380px" className="aspect-[3/2]" />
                      <div className="p-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h4 className="serif m-0 text-[18px]">{pick(m.title, lang)}</h4>
                          {m.vegetarian && (
                            <span className="rounded-full border border-moss px-2.5 py-0.5 text-[12px] text-moss">
                              {m.note ? pick(m.note, lang) : t.guide.noMeat}
                            </span>
                          )}
                        </div>
                        <p className="m-0 mt-2.5 text-[15px] leading-relaxed text-fg-muted">{pick(m.text, lang)}</p>
                        {storyForMeal(m.title.ru) && (
                          <Link
                            href={`/stories/${storyForMeal(m.title.ru)!.slug}/`}
                            className="mt-4 inline-flex h-11 items-center gap-2 text-[14px] font-semibold text-teal no-underline"
                          >
                            {t.common.readMore} →
                          </Link>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      )}

      {/* ------------------------------------------------------- Дорога */}
      {show("road") && (
        <section id="road" className="scroll-mt-24 bg-cream-2">
          <div className="mx-auto max-w-[1220px] px-5 py-10 sm:py-16 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-[30rem]">
                <span className="eyebrow">{t.guide.sections.road}</span>
                <h2 className="display m-0 mt-4 text-[clamp(22px,3.2vw,34px)]">{t.guide.roadTitle}</h2>
              </div>
              <p className="newbie m-0 max-w-[44ch] text-[15px] leading-relaxed text-fg-muted">{t.guide.roadSub}</p>
            </div>

            <ul className="m-0 mt-12 flex list-none flex-col p-0">
              {TRANSPORT.map((tr, i) => (
                <RevealItem key={tr.title.ru} delay={i * 70} className={`surface mb-3 grid grid-cols-1 gap-x-6 gap-y-3 p-5 ${TRANSPORT_PHOTO[tr.title.ru] ? "sm:grid-cols-[180px_1fr_auto]" : "sm:grid-cols-[56px_1fr_auto]"}`}>
                  {TRANSPORT_PHOTO[tr.title.ru] ? (
                    <PhotoSlot name={TRANSPORT_PHOTO[tr.title.ru]} alt={pick(tr.title, lang)} sizes="(max-width: 640px) 92vw, 180px" className="aspect-[3/2] w-full overflow-hidden rounded-xl sm:w-[180px]" />
                  ) : (
                    <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-teal-soft text-ink"><Icon name={tr.title.ru === "Верхом" ? "horse" : tr.title.ru === "Маршрутка" ? "jeep" : "car"} size={24} strokeWidth={1.6} /></span>
                  )}
                  <div>
                    <h3 className="serif m-0 text-[18px]">{pick(tr.title, lang)}</h3>
                    <p className="m-0 mt-2 max-w-[60ch] text-[15px] leading-relaxed text-fg-muted">{pick(tr.text, lang)}</p>
                    <p className="m-0 mt-2 text-[13px] text-fg-subtle">{t.guide.suits}: {pick(tr.best, lang)}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="serif text-[16px]">{pick(tr.price, lang)}</div>
                    <div className="mt-1 text-[13px] text-fg-subtle">{pick(tr.time, lang)}</div>
                  </div>
                </RevealItem>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ----------------------------------------------------- Условия */}
      {show("conditions") && (
        <section id="conditions" className="mx-auto max-w-[1220px] scroll-mt-24 px-5 py-10 sm:py-16 sm:px-10">
          <div className="max-w-[32rem]">
            <span className="eyebrow">{t.guide.sections.conditions}</span>
            <h2 className="display m-0 mt-4 text-[clamp(22px,3.2vw,34px)]">{t.guide.conditionsTitle}</h2>
          </div>
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {CONDITIONS.map((c) => (
              <li key={c.title.ru} className="surface flex flex-col gap-3 p-5 min-[420px]:flex-row min-[420px]:gap-4">
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-teal-soft text-ink"><Icon name="mount" size={22} strokeWidth={1.6} /></span>
                <div className="min-w-0">
                  <h3 className="serif m-0 text-[17px]">{pick(c.title, lang)}</h3>
                  <p className="m-0 mt-2 max-w-[56ch] text-[15px] leading-relaxed text-fg-muted">{pick(c.text, lang)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* --------------------------------------------------- Что взять */}
      {show("packing") && (
        <section id="packing" className="scroll-mt-24 border-y border-rule bg-paper">
          <div className="mx-auto flex max-w-[1220px] flex-wrap gap-12 px-5 py-10 sm:py-16 sm:px-10">
            <div className="flex-1 basis-[300px]">
              <span className="eyebrow">{t.guide.sections.packing}</span>
              <h2 className="display m-0 mt-4 max-w-[12ch] text-[clamp(21px,3.0vw,32px)]">{t.guide.packingTitle}</h2>
              <p className="newbie m-0 mt-5 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{t.guide.packingSub}</p>
            </div>
            <ul className="m-0 flex flex-1 basis-[380px] list-none flex-col p-0">
              {PACKING.map((item) => (
                <li key={item.ru} className="flex items-start gap-3 border-t border-rule py-3.5 text-[15px] last:border-b">
                  <Icon name="check" size={16} strokeWidth={2} className="mt-1 flex-none text-moss" />
                  {pick(item, lang)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------ В гостях */}
      {show("manners") && (
        <section id="manners" className="mx-auto max-w-[1220px] scroll-mt-24 px-5 py-10 sm:py-16 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[30rem]">
              <span className="eyebrow">{t.guide.sections.manners}</span>
              <h2 className="display m-0 mt-4 text-[clamp(22px,3.2vw,34px)]">{t.guide.mannersTitle}</h2>
            </div>
            <p className="newbie m-0 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{t.guide.mannersSub}</p>
          </div>
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {ETIQUETTE.map((e) => (
              <li key={e.title.ru} className="surface p-5">
                <h3 className="serif m-0 text-[17px]">{pick(e.title, lang)}</h3>
                <p className="m-0 mt-2 text-[15px] leading-relaxed text-fg-muted">{pick(e.text, lang)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* -------------------------------------------------------- Слова */}
      {show("words") && (
        <section id="words" className="scroll-mt-24 bg-cream-2">
          <div className="mx-auto max-w-[1220px] px-5 py-10 sm:py-16 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-[30rem]">
                <span className="eyebrow">{t.guide.sections.words}</span>
                <h2 className="display m-0 mt-4 text-[clamp(22px,3.2vw,34px)]">{t.guide.wordsTitle}</h2>
              </div>
              <p className="newbie m-0 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{t.guide.wordsSub}</p>
            </div>
            <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-x-10 gap-y-0 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {PHRASES.map((p) => (
                <li key={p.ky} className="flex items-baseline justify-between gap-4 border-t border-rule py-4">
                  <span className="serif text-[17px]">{p.ky}</span>
                  <span className="text-right text-[14px] text-fg-muted">{pick(p.ru, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------ Помощь */}
      {show("help") && (
        <section id="help" className="felt scroll-mt-24 bg-ink text-on-dark">
          <div className="mx-auto flex max-w-[1220px] flex-wrap gap-14 px-5 py-10 sm:py-16 sm:px-10">
            <div className="flex-1 basis-[320px]">
              <span className="eyebrow text-gold">{t.guide.sections.help}</span>
              <h2 className="display m-0 mt-4 max-w-[14ch] text-[clamp(21px,3.0vw,32px)] text-cream">{t.guide.helpTitle}</h2>
              <p className="m-0 mt-6 max-w-[48ch] text-[15px] leading-relaxed text-on-dark-muted">{t.guide.helpText}</p>
              <p className="newbie m-0 mt-5 max-w-[48ch] text-[15px] leading-relaxed text-on-dark-muted">{t.guide.helpText2}</p>
              <Link href="/bookings/" className="pill pill-light mt-8">{t.nav.bookings}</Link>
              <DrawIn duration={2000} className="mt-10 hidden sm:block">
                <Medallion id="help-med" size={180} color="#F9C80E" className="opacity-70" />
              </DrawIn>
            </div>

            <div className="flex flex-1 basis-[380px] flex-col gap-6">
            <EmbassyCard dark />
            <ul className="m-0 flex list-none flex-col p-0">
              {EMERGENCY.map((c, i) => (
                <RevealItem key={c.phone} delay={i * 80} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-rule-dark py-4 last:border-b">
                  <div className="min-w-0">
                    <div className="text-[15px] text-cream">{pick(c.title, lang)}</div>
                    {c.note && <div className="mt-1 text-[13px] text-on-dark-muted">{pick(c.note, lang)}</div>}
                  </div>
                  <a href={`tel:${c.phone}`} className="serif inline-flex h-11 items-center text-[22px] text-gold no-underline">{c.phone}</a>
                </RevealItem>
              ))}
            </ul>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
