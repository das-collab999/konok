"use client";

import Link from "next/link";
import { STORIES } from "@/data/stories";
import { pick, useLang } from "@/lib/i18n";
import { Art } from "@/components/art";

import { PhotoSlot } from "@/components/PhotoSlot";
import { STORY_PHOTO } from "@/data/photos";
import { PageHead } from "@/components/PageHead";

export function StoriesIndex() {
  const { lang, t } = useLang();
  const dishes = STORIES.filter((s) => s.kind === "dish");
  const places = STORIES.filter((s) => s.kind === "place");
  const customs = STORIES.filter((s) => s.kind === "custom");

  const card = (slug: string, art: Parameters<typeof Art>[0]["name"], title: string, lead: string, first = false) => (
    <li key={slug} className="overflow-hidden surface">
      <Link href={`/stories/${slug}/`} className="block text-fg no-underline">
        <PhotoSlot name={STORY_PHOTO[slug]} alt={title} sizes="(max-width: 640px) 90vw, 380px" className="aspect-[3/2]" priority={first} />
        <div className="p-5">
          <h3 className="serif m-0 text-[18px]">{title}</h3>
          <p className="m-0 mt-2.5 text-[15px] leading-relaxed text-fg-muted">{lead}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-teal">
            {t.common.readMore} →
          </span>
        </div>
      </Link>
    </li>
  );

  return (
    <>
      <PageHead eyebrow={t.common.stories} title={t.common.storiesTitle} sub={t.common.storiesSub} />

      <section className="mx-auto max-w-[1220px] px-5 py-10 sm:py-16 sm:px-10">
        <span className="eyebrow">{t.common.customs}</span>
        <h2 className="display m-0 mt-4 text-[clamp(21px,2.9vw,30px)]">{t.common.customsTitle}</h2>
        <p className="m-0 mt-3 max-w-[62ch] text-[16px] leading-relaxed text-fg-muted">{t.common.customsSub}</p>
        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {customs.map((s, i) => card(s.slug, s.art, pick(s.title, lang), pick(s.lead, lang), i === 0))}
        </ul>
      </section>

      <section className="border-t border-rule bg-cream-2">
      <div className="mx-auto max-w-[1220px] px-5 py-10 sm:py-16 sm:px-10">
        <span className="eyebrow">{t.guide.sections.food}</span>
        <h2 className="display m-0 mt-4 text-[clamp(21px,2.9vw,30px)]">{t.guide.foodTitle}</h2>
        <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((s) => card(s.slug, s.art, pick(s.title, lang), pick(s.lead, lang)))}
        </ul>
      </div>
      </section>

      <section className="border-t border-rule">
        <div className="mx-auto max-w-[1220px] px-5 py-10 sm:py-16 sm:px-10">
          <span className="eyebrow">{t.common.aboutPlace}</span>
          <h2 className="display m-0 mt-4 text-[clamp(21px,2.9vw,30px)]">{t.common.mapTitle}</h2>
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {places.map((s) => card(s.slug, s.art, pick(s.title, lang), pick(s.lead, lang)))}
          </ul>
        </div>
      </section>
    </>
  );
}
