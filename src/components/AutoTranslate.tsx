"use client";

import { useEffect, useState } from "react";

/**
 * Перевод на языки, которых нет на сайте, — встроенным переводчиком Google.
 *
 * Старая ссылка translate.google.com/translate?u=… больше не работает
 * («Can't translate this page»), поэтому переводим прямо на странице:
 * ставим куки googtrans и подгружаем виджет Google. Гость остаётся на
 * нашем сайте, вход в кабинет и брони не теряются.
 */

const COOKIE = "googtrans";

function readTarget(): string | null {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

function setCookie(value: string | null) {
  const host = location.hostname;
  const exp = value ? "" : "; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  const v = value ?? "";
  document.cookie = `${COOKIE}=${v}; path=/${exp}`;
  document.cookie = `${COOKIE}=${v}; path=/; domain=${host}${exp}`;
  const parts = host.split(".");
  if (parts.length > 2) document.cookie = `${COOKIE}=${v}; path=/; domain=.${parts.slice(-2).join(".")}${exp}`;
}

/** Включает перевод на язык code и перезагружает страницу. */
export function startAutoTranslate(code: string) {
  setCookie(`/auto/${code}`);
  location.reload();
}

export function stopAutoTranslate() {
  setCookie(null);
  location.reload();
}

/**
 * React и переводчик Google оба меняют страницу; без этой «прокладки»
 * React иногда падает, когда узел уже заменён переводом.
 */
function patchDom() {
  const w = window as unknown as { __konokPatched?: boolean };
  if (w.__konokPatched) return;
  w.__konokPatched = true;
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insert.call(this, node, null) as T;
    return insert.call(this, node, ref) as T;
  };
}

export function AutoTranslate() {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    const code = readTarget();
    if (!code) return;
    setTarget(code);
    patchDom();
    const w = window as unknown as { konokGT?: () => void; google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } } };
    w.konokGT = () => {
      try { new w.google!.translate.TranslateElement({ pageLanguage: "auto", autoDisplay: false }, "konok-gt"); } catch {}
    };
    if (!document.getElementById("konok-gt-js")) {
      const s = document.createElement("script");
      s.id = "konok-gt-js";
      s.src = "https://translate.google.com/translate_a/element.js?cb=konokGT";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  if (!target) return null;
  return (
    <>
      <div id="konok-gt" className="hidden" />
      <div className="notranslate fixed bottom-[96px] left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-[#14100F] py-1.5 pl-4 pr-1.5 text-[13px] text-white shadow-[0_10px_30px_rgba(0,0,0,.3)] lg:bottom-6">
        <span>Google Translate · {target.toUpperCase()}</span>
        <button type="button" onClick={stopAutoTranslate} className="h-8 cursor-pointer rounded-full border-0 bg-[#F2B01E] px-3 text-[13px] font-semibold text-[#14100F]">
          Original
        </button>
      </div>
    </>
  );
}
