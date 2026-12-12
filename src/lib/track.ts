"use client";

import { useEffect, useState } from "react";

/**
 * Последняя точка туриста. С его согласия сайт раз в 30 минут сохраняет,
 * где он был, — куратор и хозяин видят последнее известное место,
 * даже если потом телефон сел и SOS нажать не успели.
 * Ограничение браузера: точка отправляется, пока сайт открыт на телефоне.
 * В приложении это будет работать в фоне.
 */
export const TRACK_EVERY_MIN = 30;
const KEY = "konok-track";
const EVENT = "konok-track";

export type TrackPoint = { lat: number; lng: number; acc: number; ts: number };
export type Track = { userId: string; userName: string; phone?: string; slug?: string; on: boolean; points: TrackPoint[] };

export function readTracks(): Record<string, Track> {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "{}"); } catch { return {}; }
}
function save(all: Record<string, Track>) {
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch {}
  try { window.dispatchEvent(new Event(EVENT)); } catch {}
}

export function setTracking(u: { userId: string; userName: string; phone?: string; slug?: string }, on: boolean) {
  const all = readTracks();
  all[u.userId] = { ...(all[u.userId] ?? { points: [] }), ...u, on };
  save(all);
}

export function addPoint(userId: string, p: TrackPoint) {
  const all = readTracks();
  const t = all[userId];
  if (!t) return;
  t.points = [p, ...(t.points ?? [])].slice(0, 20);
  save(all);
}

/** Берёт координаты один раз. */
export function locateOnce(): Promise<TrackPoint | null> {
  return new Promise((res) => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) return res(null);
    navigator.geolocation.getCurrentPosition(
      (p) => res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy), ts: Date.now() }),
      () => res(null),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  });
}

export function useTracks() {
  const [all, setAll] = useState<Record<string, Track>>({});
  useEffect(() => {
    const r = () => setAll(readTracks());
    r();
    window.addEventListener(EVENT, r);
    window.addEventListener("storage", r);
    return () => { window.removeEventListener(EVENT, r); window.removeEventListener("storage", r); };
  }, []);
  return all;
}

export const ago = (ts: number, ru: boolean) => {
  const m = Math.max(0, Math.round((Date.now() - ts) / 60000));
  if (m < 1) return ru ? "только что" : "just now";
  if (m < 60) return ru ? `${m} мин назад` : `${m} min ago`;
  const h = Math.floor(m / 60);
  return ru ? `${h} ч ${m % 60} мин назад` : `${h} h ${m % 60} min ago`;
};
