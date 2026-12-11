import type { ReactNode } from "react";
import { EthnoBand, Medallion } from "@/components/ethno";

/**
 * Шапка внутренней страницы: красный блок с медальоном-орнаментом,
 * золотая подпись, крупный заголовок и снизу лента-кайма.
 */
export function PageHead({ eyebrow, title, sub, children, aside }: {
  eyebrow: string;
  title: string;
  sub?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <>
    <section className="pine-band relative overflow-hidden">
      <Medallion id="pagehead-med" size={520} color="#F9C80E" className="spin-slow pointer-events-none absolute -right-[160px] -top-[120px] opacity-[0.09]" />
      <div className="relative mx-auto grid w-full max-w-[1220px] items-end gap-8 px-5 pb-10 pt-12 sm:px-10 sm:pb-14 sm:pt-16 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <span className="eyebrow eyebrow-line m-0 !text-[#F8D98A]">{eyebrow}</span>
          <h1 className="display m-0 mt-3 max-w-[20ch] text-[clamp(30px,4.2vw,52px)] text-white">{title}</h1>
          {sub && <p className="m-0 mt-3 line-clamp-2 max-w-[56ch] text-[15.5px] leading-relaxed text-white/80">{sub}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
    <EthnoBand id="pagehead-band" />
    </>
  );
}
