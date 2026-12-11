"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LANGS, useLang, type Lang } from "@/lib/i18n";
import { Icon } from "./ui";
import { startAutoTranslate, stopAutoTranslate } from "./AutoTranslate";

/**
 * Выбор языка.
 *
 * Кнопка открывает окно со списком и поиском: набрал «espa» — нашёл
 * испанский. Переведённые языки идут первыми и помечены; остальные
 * открываются через перевод браузера — это честнее, чем показывать
 * пятьдесят наполовину переведённых интерфейсов.
 */

/** Языки, для которых есть перевод браузера. Самоназвание — как его ищут. */
const BROWSER_LANGS: { code: string; native: string; name: string }[] = [
  { code: "de", native: "Deutsch", name: "German Deutsch немецкий" },
  { code: "fr", native: "Français", name: "French Francais французский" },
  { code: "es", native: "Español", name: "Spanish Espanol испанский" },
  { code: "it", native: "Italiano", name: "Italian итальянский" },
  { code: "pt", native: "Português", name: "Portuguese Portugues португальский" },
  { code: "nl", native: "Nederlands", name: "Dutch голландский" },
  { code: "pl", native: "Polski", name: "Polish польский" },
  { code: "cs", native: "Čeština", name: "Czech Cestina чешский" },
  { code: "sv", native: "Svenska", name: "Swedish шведский" },
  { code: "no", native: "Norsk", name: "Norwegian норвежский" },
  { code: "da", native: "Dansk", name: "Danish датский" },
  { code: "fi", native: "Suomi", name: "Finnish финский" },
  { code: "el", native: "Ελληνικά", name: "Greek греческий" },
  { code: "tr", native: "Türkçe", name: "Turkish Turkce турецкий" },
  { code: "ar", native: "العربية", name: "Arabic арабский" },
  { code: "he", native: "עברית", name: "Hebrew иврит" },
  { code: "fa", native: "فارسی", name: "Persian Farsi персидский" },
  { code: "hi", native: "हिन्दी", name: "Hindi хинди" },
  { code: "bn", native: "বাংলা", name: "Bengali бенгальский" },
  { code: "ur", native: "اردو", name: "Urdu урду" },
  { code: "ja", native: "日本語", name: "Japanese японский" },
  { code: "ko", native: "한국어", name: "Korean корейский" },
  { code: "th", native: "ไทย", name: "Thai тайский" },
  { code: "vi", native: "Tiếng Việt", name: "Vietnamese вьетнамский" },
  { code: "id", native: "Bahasa Indonesia", name: "Indonesian индонезийский" },
  { code: "ms", native: "Bahasa Melayu", name: "Malay малайский" },
  { code: "kk", native: "Қазақша", name: "Kazakh казахский" },
  { code: "uz", native: "Oʻzbekcha", name: "Uzbek узбекский" },
  { code: "tg", native: "Тоҷикӣ", name: "Tajik таджикский" },
  { code: "tk", native: "Türkmençe", name: "Turkmen туркменский" },
  { code: "az", native: "Azərbaycanca", name: "Azerbaijani азербайджанский" },
  { code: "hy", native: "Հայերեն", name: "Armenian армянский" },
  { code: "ka", native: "ქართული", name: "Georgian грузинский" },
  { code: "uk", native: "Українська", name: "Ukrainian украинский" },
  { code: "be", native: "Беларуская", name: "Belarusian белорусский" },
  { code: "ro", native: "Română", name: "Romanian румынский" },
  { code: "hu", native: "Magyar", name: "Hungarian венгерский" },
  { code: "bg", native: "Български", name: "Bulgarian болгарский" },
  { code: "sr", native: "Српски", name: "Serbian сербский" },
  { code: "hr", native: "Hrvatski", name: "Croatian хорватский" },
  { code: "sk", native: "Slovenčina", name: "Slovak словацкий" },
  { code: "sl", native: "Slovenščina", name: "Slovenian словенский" },
  { code: "lt", native: "Lietuvių", name: "Lithuanian литовский" },
  { code: "lv", native: "Latviešu", name: "Latvian латышский" },
  { code: "et", native: "Eesti", name: "Estonian эстонский" },
  { code: "sw", native: "Kiswahili", name: "Swahili суахили" },
  { code: "mn", native: "Монгол", name: "Mongolian монгольский" },
  { code: "ne", native: "नेपाली", name: "Nepali непальский" },
  { code: "ta", native: "தமிழ்", name: "Tamil тамильский" },
  { code: "fil", native: "Filipino", name: "Filipino Tagalog филиппинский" },
];

export function LangPicker() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const dialog = useRef<HTMLDivElement | null>(null);
  const input = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (dialog.current && !dialog.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    const id = setTimeout(() => input.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
      clearTimeout(id);
    };
  }, [open]);

  const needle = q.trim().toLowerCase();
  const ours = useMemo(
    () => LANGS.filter((l) => !needle || `${l.native} ${l.name} ${l.code}`.toLowerCase().includes(needle)),
    [needle],
  );
  const others = useMemo(
    () => BROWSER_LANGS.filter((l) => !needle || `${l.native} ${l.name} ${l.code}`.toLowerCase().includes(needle)),
    [needle],
  );

  const current = LANGS.find((l) => l.code === lang) ?? LANGS[1];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => { setOpen((v) => !v); setQ(""); }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="chip h-11 gap-2 px-3.5 sm:px-4"
      >
        <Icon name="chat" size={15} strokeWidth={1.7} />
        <span className="font-semibold">{current.label}</span>
        <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d={open ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
        </svg>
      </button>

      {open && (
        <div
          ref={dialog}
          role="dialog"
          aria-label={t.common.language}
          className="panel fixed inset-x-4 top-[72px] z-[60] max-h-[70vh] overflow-hidden sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+10px)] sm:w-[340px]"
        >
          <div className="border-b border-rule p-3">
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.common.langSearch}
              className="field h-11"
              aria-label={t.common.langSearch}
            />
          </div>

          <div className="max-h-[52vh] overflow-y-auto p-2 sm:max-h-[380px]">
            {ours.length > 0 && (
              <>
                <p className="eyebrow m-0 px-2 pb-1.5 pt-2">{t.common.langFull}</p>
                {ours.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => { setLang(l.code as Lang); setOpen(false); if (/googtrans=/.test(document.cookie)) stopAutoTranslate(); }}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] transition-colors hover:bg-cream-2 ${
                      lang === l.code ? "bg-cream-2 font-semibold" : ""
                    }`}
                  >
                    <span>{l.native}</span>
                    {lang === l.code && <Icon name="check" size={15} strokeWidth={2.4} className="text-accent" />}
                  </button>
                ))}
              </>
            )}

            {others.length > 0 && (
              <>
                <p className="eyebrow m-0 px-2 pb-1.5 pt-4">{t.common.langMore}</p>
                <p className="m-0 px-3 pb-2 text-[12px] leading-snug text-fg-subtle">{t.common.langHint}</p>
                {others.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => { setOpen(false); startAutoTranslate(l.code); }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-0 bg-transparent px-3 py-2.5 text-left text-[15px] text-fg transition-colors hover:bg-cream-2"
                  >
                    <span>{l.native}</span>
                    <Icon name="arrow" size={14} strokeWidth={1.8} className="text-fg-subtle" />
                  </button>
                ))}
              </>
            )}

            {ours.length === 0 && others.length === 0 && (
              <p className="m-0 px-3 py-6 text-center text-[14px] text-fg-subtle">{t.common.mapNothing}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
