import type { ReactNode } from "react";

/**
 * Шапка внутренней страницы в стиле NOMAD: тёмный хвойный блок,
 * мятная подпись с линией, крупный заголовок Cormorant, пояснение.
 */
export function PageHead({ eyebrow, title, sub, children, aside }: {
  eyebrow: string;
  title: string;
  sub?: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="pine-band relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1220px] items-end gap-8 px-5 pb-10 pt-12 sm:px-10 sm:pb-14 sm:pt-16 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <span className="eyebrow eyebrow-line m-0 !text-[#8ee3d9]">{eyebrow}</span>
          <h1 className="display m-0 mt-3 max-w-[18ch] text-[clamp(38px,5vw,64px)] leading-[1.04] text-white">{title}</h1>
          {sub && <p className="m-0 mt-4 max-w-[62ch] text-[16.5px] leading-relaxed text-white/80">{sub}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
