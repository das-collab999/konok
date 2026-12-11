// Офлайн-режим: страницы, которые гость уже открывал, работают без интернета.
// Это важно в горах — на Сон-Куле и в Таш-Рабате связи нет совсем.
//
// Но страницы сайта берём сначала из сети, а кэш держим как запасной вариант.
// Иначе после обновления сайта телефон упрямо показывает вчерашнюю версию:
// именно из-за этого обновления «не доезжали» до гостя.
const CACHE = "konok-v4";

/** Сколько ждём сеть, прежде чем показать сохранённую страницу. */
const NET_TIMEOUT = 12000;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

/** Сеть вперёд, кэш — подстраховка без интернета. */
async function pageFirstNetwork(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, reject) => setTimeout(() => reject(new Error("slow")), NET_TIMEOUT)),
    ]);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    const hit = await cache.match(req);
    if (hit) return hit;
    // Ничего не сохранено — для страницы отдаём главную, что есть под рукой.
    if (req.mode === "navigate") {
      const any = await cache.match(new URL("./", self.location).pathname);
      if (any) return any;
    }
    throw new Error("offline");
  }
}

/** Файлы с хэшем в имени не меняются — их можно отдавать из кэша сразу. */
async function assetStaleWhileRevalidate(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  const net = fetch(req)
    .then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    })
    .catch(() => hit);
  return hit || net;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // служебные файлы переходов Next.js (.txt) не трогаем и не кэшируем
  if (url.pathname.endsWith(".txt") || url.searchParams.has("_rsc")) return;

  // Только файлы сборки с хэшем в имени (/_next/static/) никогда не меняются —
  // их отдаём из кэша. Всё остальное (страницы, данные переходов, фото, иконки)
  // берём из сети, чтобы после обновления сайта сразу была новая версия.
  const hashed = url.pathname.includes("/_next/static/");
  event.respondWith(hashed ? assetStaleWhileRevalidate(req) : pageFirstNetwork(req));
});
