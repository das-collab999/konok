"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function TravelClient() {
  const { lang, t } = useLang();
  const tx = (ru: string, en: string) => (lang === "en" || lang === "zh" ? en : ru);
  const items = [
    { href: "/stays/", icon: "bed", photo: "kn-sonkul-aseke-2", title: t.nav.stays, text: tx("Юрты и гостевые дома с честным описанием быта", "Yurts and guesthouses, honestly described") },
    { href: "/map/", icon: "map", photo: "kn-son-kul-1", title: t.common.mapPage, text: tx("Семь областей: где жить и что посмотреть", "Seven regions: where to stay and what to see") },
    { href: "/guide/", icon: "guide", photo: "kn-dastorkon-1", title: t.nav.guide, text: tx("Еда, дорога, связь и что взять с собой", "Food, roads, signal and what to pack") },
    { href: "/trip/", icon: "trip", photo: "kn-tash-rabat-place-1", title: t.nav.trip, text: tx("Готовые маршруты и бюджет поездки", "Ready-made routes and a trip budget") },
  ];
  return (
    <>
      <PageHead eyebrow={tx("Путешествие", "Travel")} title={tx("С чего начнём?", "Where shall we start?")} />
      <section className="py-10 sm:py-14">
        <ul className="mx-auto m-0 grid w-full max-w-[1220px] list-none grid-cols-1 gap-5 px-5 sm:grid-cols-2 sm:px-10">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="group relative block overflow-hidden rounded-[24px] text-white no-underline shadow-[0_18px_44px_rgba(94,10,18,.16)]">
                <Photo name={i.photo} alt={i.title} sizes="(max-width: 640px) 100vw, 600px" className="block aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,.7)_100%)]" />
                <span className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-none items-center justify-center rounded-[14px] bg-[#C8102E]"
                  >
                    <span className="block h-[24px] w-[24px] bg-[#F9C80E]" style={{ WebkitMask: `url(${BASE}/icons/tab-${i.icon}.png) center/contain no-repeat`, mask: `url(${BASE}/icons/tab-${i.icon}.png) center/contain no-repeat` }} />
                  </span>
                  <span className="min-w-0">
                    <strong className="display block text-[24px] leading-tight">{i.title}</strong>
                    <span className="block text-[14.5px] text-white/85">{i.text}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
