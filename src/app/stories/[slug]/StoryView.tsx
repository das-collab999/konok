"use client";

import Link from "next/link";
import { STORIES, type Story } from "@/data/stories";
import { pick, useLang } from "@/lib/i18n";
import { PhotoSlot } from "@/components/PhotoSlot";
import { STORY_PHOTO } from "@/data/photos";
import { Icon } from "@/components/ui";

import { Reveal } from "@/components/motion";
import { Gallery } from "@/components/Gallery";

export function StoryView({ story }: { story: Story }) {
  const { lang, t } = useLang();
  const others = STORIES.filter((s) => s.slug !== story.slug && s.kind === story.kind).slice(0, 3);

  return (
    <article className="mx-auto max-w-[1220px] px-5 pb-10 pt-6 sm:px-10">
      <nav aria-label="breadcrumbs" className="flex items-center gap-2 text-[13px] text-fg-subtle">
        <Link href="/" className="inline-flex h-11 items-center text-fg-muted no-underline hover:text-fg">{t.nav.home}</Link>
        <span>·</span>
        <Link href="/stories/" className="inline-flex h-11 items-center text-fg-muted no-underline hover:text-fg">{t.common.stories}</Link>
        <span>·</span>
        <span className="truncate">{pick(story.title, lang)}</span>
      </nav>

      <header className="mt-6 grid items-center gap-10 border-b border-rule pb-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="eyebrow">{story.kind === "dish" ? t.common.aboutDish : story.kind === "custom" ? t.common.aboutCustom : t.common.aboutPlace}</span>
          <h1 className="display m-0 mt-4 max-w-[16ch] text-[clamp(25px,4.2vw,44px)]">{pick(story.title, lang)}</h1>
          <p className="m-0 mt-6 max-w-[54ch] text-[17px] leading-relaxed text-fg-muted">{pick(story.lead, lang)}</p>

          <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-10 gap-y-4 p-0">
            {story.facts.map((f) => (
              <li key={f.k.ru}>
                <span className="block text-[12px] uppercase tracking-[0.14em] text-fg-subtle">{pick(f.k, lang)}</span>
                <span className="serif mt-1 block text-[17px]">{pick(f.v, lang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <PhotoSlot
          name={STORY_PHOTO[story.slug]} alt={pick(story.title, lang)} priority
          sizes="(max-width: 1024px) 100vw, 760px"
          className="aspect-[3/2] border border-rule"
        />
      </header>

      <Gallery id={`story:${story.slug}`} alt={pick(story.title, lang)} className="mt-8" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_300px]">
        <div className="max-w-[70ch]">
          {story.blocks.map((b, i) => (
            <Reveal key={b.h.ru} delay={i * 60}>
              <section className="border-t border-rule py-8 first:border-t-0 first:pt-0">
                <span className="eyebrow flex items-center gap-2.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="serif m-0 mt-3 text-[22px]">{pick(b.h, lang)}</h2>
                <p className="m-0 mt-4 text-[17px] leading-relaxed text-fg-muted">{pick(b.p, lang)}</p>
              </section>
            </Reveal>
          ))}

          <div className="mt-6 flex flex-wrap gap-3 border-t border-rule pt-8">
            {story.kind === "dish" ? (
              <Link href="/guide/#food" className="pill pill-ghost">{t.guide.sections.food}</Link>
            ) : story.kind === "custom" ? (
              <Link href="/history/" className="pill pill-ghost">{t.common.history}</Link>
            ) : (
              <Link href="/stays/" className="pill pill-ghost">{t.nav.stays}</Link>
            )}
            <Link href="/stories/" className="pill pill-ghost">{t.common.allStories}</Link>
          </div>
        </div>

        {/* другие рассказы */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">{t.common.stories}</span>
          <ul className="m-0 mt-4 flex list-none flex-col p-0">
            {others.map((s) => (
              <li key={s.slug} className="border-t border-rule last:border-b">
                <Link href={`/stories/${s.slug}/`} className="flex items-center gap-4 py-4 text-fg no-underline">
                  <PhotoSlot name={STORY_PHOTO[s.slug]} alt={pick(s.title, lang)} sizes="84px" className="h-[56px] w-[84px] flex-none" />
                  <span className="min-w-0">
                    <span className="serif block text-[16px]">{pick(s.title, lang)}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-accent">
                      {t.common.readMore} <Icon name="arrow" size={13} strokeWidth={1.8} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
