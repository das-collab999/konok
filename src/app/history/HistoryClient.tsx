"use client";

import Link from "next/link";
import { CUSTOMS, ERAS } from "@/data/history";
import { pick, useLang } from "@/lib/i18n";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Photo, hasPhoto } from "@/components/Photo";
import { CUSTOM_PHOTO, ERA_PHOTO } from "@/data/photos";

import { Reveal, RevealItem } from "@/components/motion";
import { PageHead } from "@/components/PageHead";
import { MOTIFS, Motif, type MotifName } from "@/components/ethno";

export function HistoryClient() {
  const { lang, t } = useLang();

  return (
    <>
      <PageHead eyebrow={t.common.history} title={t.common.historyTitle} sub={t.common.historySub} />

      {/* ───────────────────────────── лента времени */}
      <section className="mx-auto max-w-[1220px] px-5 py-9 sm:py-14 sm:px-10">
        <ol className="m-0 flex list-none flex-col p-0">
          {ERAS.map((e, i) => (
            <RevealItem key={e.id} delay={i * 60} className="surface mb-4 grid grid-cols-1 gap-x-8 gap-y-3 p-5 sm:grid-cols-[170px_1fr] sm:p-7">
              <div>
                <span className="serif block text-[16px] text-accent">{pick(e.when, lang)}</span>
                <span className="mt-1 block text-[12px] uppercase tracking-[0.14em] text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="min-w-0">
                {hasPhoto(ERA_PHOTO[e.id]) && (
                  <Photo
                    name={ERA_PHOTO[e.id]} alt={pick(e.title, lang)}
                    sizes="(max-width: 640px) 90vw, 560px"
                    priority={i === 0}
                    className="mb-5 block aspect-[3/2] w-full max-w-[560px] object-cover"
                  />
                )}
                <h2 className="serif m-0 text-[22px]">{pick(e.title, lang)}</h2>
                <p className="m-0 mt-3 max-w-[70ch] text-[16px] leading-relaxed text-fg-muted">{pick(e.text, lang)}</p>
                {e.see && (
                  <p className="m-0 mt-3 text-[14px] text-fg-subtle">
                    {t.common.whatToSee}: <span className="text-fg">{pick(e.see, lang)}</span>
                    {e.story && (
                      <>
                        {" · "}
                        <Link href={`/stories/${e.story}/`} className="inline-flex h-11 items-center text-accent no-underline hover:underline">{t.common.readMore} →</Link>
                      </>
                    )}
                  </p>
                )}
              </div>
            </RevealItem>
          ))}
        </ol>
      </section>

      {/* ───────────────────────────── живая культура */}
      <section id="culture" className="scroll-mt-24 border-y border-rule bg-cream-2">
        <div className="mx-auto max-w-[1220px] px-5 py-9 sm:py-14 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[30rem]">
              <span className="eyebrow">{t.common.culture}</span>
              <h2 className="display m-0 mt-4 text-[clamp(21px,3.0vw,32px)]">{t.common.culture}</h2>
            </div>
            <p className="m-0 max-w-[42ch] text-[15px] leading-relaxed text-fg-muted">{t.common.cultureSub}</p>
          </div>

          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMS.map((c, i) => (
              <RevealItem key={c.id} delay={i * 70} className="overflow-hidden surface">
                <PhotoSlot name={CUSTOM_PHOTO[c.id]} alt={pick(c.title, lang)} sizes="(max-width: 640px) 90vw, 380px" className="aspect-[3/2]" />
                <div className="p-5">
                  <h3 className="serif m-0 text-[18px]">{pick(c.title, lang)}</h3>
                  <p className="m-0 mt-2.5 text-[15px] leading-relaxed text-fg-muted">{pick(c.text, lang)}</p>
                  {c.story && (
                    <Link href={`/stories/${c.story}/`} className="mt-4 inline-flex h-11 items-center gap-2 text-[14px] font-semibold text-teal no-underline">
                      {t.common.readMore} →
                    </Link>
                  )}
                </div>
              </RevealItem>
            ))}
          </ul>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-[1220px] px-5 py-9 sm:py-14 sm:px-10">
          <div className="flex flex-wrap gap-3">
            <Link href="/stories/" className="pill pill-solid">{t.common.allStories}</Link>
            <Link href="/map/" className="pill pill-ghost">{t.common.mapPage}</Link>
            <Link href="/guide/" className="pill pill-ghost">{t.nav.guide}</Link>
          </div>
        </section>
      </Reveal>
      {/* орнаменты: язык, на котором говорит войлок */}
      <section className="bg-cream-2 py-14 sm:py-[84px]">
        <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-10">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">{t.home.motifsEyebrow}</span>
              <h2 className="display m-0 mt-2.5 text-[clamp(27px,3.0vw,40px)] text-ink-2">{t.home.motifsTitle}</h2>
            </div>
            <p className="m-0 max-w-[470px] text-[15.5px] leading-relaxed text-fg-muted">{t.home.motifsSub}</p>
          </div>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 sm:gap-[18px] lg:grid-cols-6">
            {(["kochkor", "bugu", "itkuyruk", "kyial", "gul", "tumar"] as MotifName[]).map((name) => (
              <li key={name} className="surface p-5 text-center">
                <Motif name={name} size={96} className="mx-auto h-auto w-[72px] text-ink sm:w-[88px]" />
                <h3 className="display m-0 mt-3 text-[18px]">{MOTIFS[name].label}</h3>
                <p className="m-0 mt-1.5 text-[13px] leading-relaxed text-fg-muted">{pick(MOTIFS[name].meaning, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
