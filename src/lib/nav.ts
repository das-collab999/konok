"use client";

/**
 * Переходы по сайту — полной загрузкой страницы.
 *
 * Сайт лежит на GitHub Pages как набор готовых файлов. «Мягкие» переходы Next.js
 * подгружают служебные файлы .txt, и после обновления сайта Safari на iPhone
 * иногда показывал вместо страницы их сырой текст. Полный переход надёжен:
 * всегда открывается настоящая страница.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function go(path: string) {
  window.location.assign(BASE + path);
}

export function replaceTo(path: string) {
  window.location.replace(BASE + path);
}
