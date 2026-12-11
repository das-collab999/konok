"use client";

import { useEffect, useState } from "react";
import { GALLERY } from "@/data/photos";
import { Photo } from "./Photo";

/** Галерея снимков: полоса миниатюр и просмотр на весь экран. */
export function Gallery({ id, alt, className = "" }: { id: string; alt: string; className?: string }) {
  const list = GALLERY[id] ?? [];
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open, list.length]);

  if (list.length < 2) return null;

  return (
    <>
      <ul className={`-mx-5 m-0 flex list-none gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 ${className}`}>
        {list.map((n, i) => (
          <li key={n} className="flex-none">
            <button type="button" onClick={() => setOpen(i)} aria-label={`${alt} — ${i + 1}`} className="block w-[42vw] cursor-zoom-in overflow-hidden rounded-[14px] border-0 p-0 sm:w-full">
              <Photo name={n} alt={`${alt} — ${i + 1}`} sizes="(max-width: 640px) 42vw, 280px" className="block aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
            <Photo name={list[open]} alt={`${alt} — ${open + 1}`} sizes="100vw" className="mx-auto block max-h-[80vh] w-auto max-w-full rounded-[12px] object-contain" />
            <div className="mt-3 flex items-center justify-between text-white">
              <button type="button" onClick={() => setOpen((open - 1 + list.length) % list.length)} className="h-11 w-11 cursor-pointer rounded-full border border-white/25 bg-transparent text-[20px] text-white" aria-label="←">‹</button>
              <span className="text-[14px] text-white/70">{open + 1} / {list.length}</span>
              <button type="button" onClick={() => setOpen((open + 1) % list.length)} className="h-11 w-11 cursor-pointer rounded-full border border-white/25 bg-transparent text-[20px] text-white" aria-label="→">›</button>
            </div>
            <button type="button" onClick={() => setOpen(null)} className="absolute -top-2 right-0 h-11 w-11 cursor-pointer rounded-full border-0 bg-white/15 text-[22px] text-white" aria-label="×">×</button>
          </div>
        </div>
      )}
    </>
  );
}
