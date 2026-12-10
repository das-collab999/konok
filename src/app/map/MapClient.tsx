"use client";

import Link from "next/link";
import type { Place } from "@/data/places";
import { useLang } from "@/lib/i18n";
import { RegionMap } from "@/components/RegionMap";
import { PageHead } from "@/components/PageHead";

export function MapClient({ places }: { places: Place[] }) {
  const { t } = useLang();
  return (
    <>
      <PageHead eyebrow={t.common.mapPage} title={t.common.mapTitle} sub={t.common.mapSub} />

      {/* карта по областям */}
      <section className="mx-auto max-w-[1220px] px-5 py-10 sm:px-10">
        <div className="max-w-[40rem]">
          <span className="eyebrow">{t.common.regions}</span>
          <h2 className="display m-0 mt-3 text-[clamp(25px,3.6vw,38px)]">{t.common.regionsTitle}</h2>
          <p className="m-0 mt-3 text-[16px] leading-relaxed text-fg-muted">{t.common.regionsSub}</p>
        </div>
        <div className="mt-7">
          <RegionMap places={places} />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/stays/" className="pill pill-solid">{t.common.allStays}</Link>
          <Link href="/stories/" className="pill pill-ghost">{t.common.allStories}</Link>
          <Link href="/guide/" className="pill pill-ghost">{t.nav.guide}</Link>
        </div>
      </section>
    </>
  );
}
