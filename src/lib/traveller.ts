"use client";

/**
 * Профиль путешественника: откуда гость и впервые ли он в Кыргызстане.
 * Спрашиваем один раз. Страна — чтобы в SOS и путеводителе сразу было
 * посольство. «Уже бывал» — чтобы не показывать опытным гостям тексты для новичков.
 */

import { useCallback, useEffect, useState } from "react";

export type Traveller = { country?: string; firstTime?: boolean; answered?: boolean };

const KEY = "konok-traveller";
const EVENT = "konok-traveller";

export function readTraveller(): Traveller {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}") as Traveller; } catch { return {}; }
}

export function saveTraveller(t: Traveller) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...readTraveller(), ...t })); } catch {}
  applyTravellerClass();
  try { window.dispatchEvent(new Event(EVENT)); } catch {}
}

/** Класс на <html>: для опытных гостей прячем блоки с классом .newbie. */
export function applyTravellerClass() {
  try { document.documentElement.classList.toggle("traveller-exp", readTraveller().firstTime === false); } catch {}
}

export function useTraveller() {
  const [t, setT] = useState<Traveller>({});
  const sync = useCallback(() => setT(readTraveller()), []);
  useEffect(() => {
    sync();
    applyTravellerClass();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener("storage", sync); };
  }, [sync]);
  return t;
}
