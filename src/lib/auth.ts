"use client";

/**
 * Регистрация и вход — демо-режим.
 *
 * Аккаунты и сессия хранятся в памяти браузера (localStorage), поэтому
 * работают без сервера, на GitHub Pages. Пароль хранится не открытым текстом,
 * а как SHA-256. Когда подключим Supabase, эти функции заменятся на
 * supabase.auth — страницы кабинетов менять не придётся.
 */

import { useCallback, useEffect, useState } from "react";

export type Role = "guest" | "host" | "curator" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  /** Хозяин: какими местами владеет (slug). */
  places?: string[];
  /** Куратор: какие семьи (места) за ним закреплены. */
  families?: string[];
  pass: string;
  createdAt: string;
};

const USERS = "konok-users-v2";
const SESSION = "konok-session";
const EVENT = "konok-auth";

export const ROLE_LABEL: Record<Role, { ru: string; en: string; zh: string }> = {
  guest: { ru: "Турист", en: "Traveller", zh: "游客" },
  host: { ru: "Хозяин юрты", en: "Yurt host", zh: "毡房主人" },
  curator: { ru: "Куратор", en: "Curator", zh: "协调员" },
  admin: { ru: "Администратор", en: "Administrator", zh: "管理员" },
};

/** Демо-аккаунты: пароль у всех одинаковый — konok2027. */
export const DEMO_PASS = "konok2027";
const DEMO: Omit<User, "pass" | "createdAt">[] = [
  { id: "u-admin", name: "Админ Конока", email: "admin@konok.kg", role: "admin" },
  { id: "u-curator", name: "Айгуль", email: "aigul@konok.kg", phone: "+996 700 11 22 33", role: "curator", families: ["sonkul-aseke", "tash-rabat", "jety-oguz", "karakol-archa"] },
  { id: "u-curator2", name: "Нурлан", email: "nurlan@konok.kg", phone: "+996 555 44 55 66", role: "curator", families: ["tamga", "chon-kemin", "arslanbob"] },
  // Демо-хозяин видит все места, чтобы на показе любая бронь дошла до кабинета хозяина
  { id: "u-host", name: "Асеке", email: "aseke@konok.kg", phone: "+996 772 10 20 30", role: "host", places: ["sonkul-aseke", "tash-rabat", "jety-oguz", "tamga", "karakol-archa", "chon-kemin", "arslanbob"] },
  { id: "u-guest", name: "Лена", email: "lena@mail.kz", phone: "+7 701 123 45 67", role: "guest" },
];

async function hash(s: string): Promise<string> {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return "plain:" + s;
  }
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  try { window.dispatchEvent(new Event(EVENT)); } catch {}
}

/** Создаёт демо-аккаунты при первом открытии. */
async function seed(): Promise<User[]> {
  const list = read<User[]>(USERS, []);
  if (list.some((u) => u.id === "u-admin")) {
    // старые демо-данные: у хозяина было одно место — даём все, как в DEMO
    const host = DEMO.find((u) => u.id === "u-host")!;
    const i = list.findIndex((u) => u.id === "u-host");
    if (i >= 0 && (list[i].places?.length ?? 0) < (host.places?.length ?? 0)) {
      list[i] = { ...list[i], places: host.places };
      write(USERS, list);
    }
    return list;
  }
  const pass = await hash(DEMO_PASS);
  const now = new Date().toISOString();
  const seeded = [...DEMO.map((u) => ({ ...u, pass, createdAt: now })), ...list];
  write(USERS, seeded);
  return seeded;
}

export async function listUsers(): Promise<User[]> {
  return seed();
}

export function saveUsers(list: User[]) {
  write(USERS, list);
}

export function currentUser(): User | null {
  const id = read<string | null>(SESSION, null);
  if (!id) return null;
  return read<User[]>(USERS, []).find((u) => u.id === id) ?? null;
}

export async function login(email: string, password: string): Promise<User | null> {
  const users = await seed();
  const h = await hash(password);
  const u = users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.pass === h);
  if (!u) return null;
  write(SESSION, u.id);
  return u;
}

/** Вход в один клик для показа жюри. */
export async function loginDemo(role: Role): Promise<User | null> {
  const users = await seed();
  const u = users.find((x) => x.role === role && x.id.startsWith("u-"));
  if (!u) return null;
  write(SESSION, u.id);
  return u;
}

export async function register(data: { name: string; email: string; phone?: string; password: string; role: "guest" | "host"; place?: string }): Promise<{ user?: User; error?: "exists" }> {
  const users = await seed();
  if (users.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase())) return { error: "exists" };
  const user: User = {
    id: "u" + Date.now().toString(36),
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone?.trim(),
    role: data.role,
    places: data.role === "host" && data.place ? [data.place] : undefined,
    pass: await hash(data.password),
    createdAt: new Date().toISOString(),
  };
  write(USERS, [...users, user]);
  write(SESSION, user.id);
  return { user };
}

export function logout() {
  write(SESSION, null);
}

/** Текущий пользователь, обновляется при входе и выходе в любой вкладке. */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const refresh = useCallback(() => setUser(currentUser()), []);
  useEffect(() => {
    seed().then(() => { refresh(); setReady(true); });
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);
  return { user, ready };
}

/** Админ добавляет куратора или другого сотрудника. Пароль по умолчанию — konok2027. */
export async function createUser(data: { name: string; email: string; phone?: string; role: Role; password?: string }): Promise<{ user?: User; error?: "exists" }> {
  const users = await seed();
  if (users.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase())) return { error: "exists" };
  const user: User = {
    id: "u" + Date.now().toString(36),
    name: data.name.trim(),
    email: data.email.trim(),
    phone: data.phone?.trim(),
    role: data.role,
    families: data.role === "curator" ? [] : undefined,
    places: data.role === "host" ? [] : undefined,
    pass: await hash(data.password || DEMO_PASS),
    createdAt: new Date().toISOString(),
  };
  write(USERS, [...users, user]);
  return { user };
}
