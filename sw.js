/* وِرد - service worker: الصفحة والأصول تعمل بدون إنترنت */
const CACHE_NAME = "werd-shell-v5";

const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.webmanifest",
  "./assets/favicon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-512-maskable.png",
  "./assets/fonts/cairo-arabic.woff2",
  "./assets/fonts/cairo-latin.woff2",
  "./assets/fonts/amiri-400-arabic.woff2",
  "./assets/fonts/amiri-400-latin.woff2",
  "./assets/fonts/amiri-700-arabic.woff2",
  "./assets/fonts/amiri-700-latin.woff2"
];

const INDEX_URL = new URL("index.html", self.location.href).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // cache:"reload" يتجاوز كاش المتصفح نفسه حتى تصل النسخة الجديدة فورًا
    await cache.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
    // أي صفحة مفتوحة تُحدَّث مرة واحدة حتى تظهر النسخة الجديدة
    const pages = await self.clients.matchAll({ type: "window" });
    for (const page of pages) {
      try { await page.navigate(page.url); } catch (err) {}
    }
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // صفحات التنقل: الشبكة أولًا حتى تصل التحديثات، والنسخة المحفوظة عند انقطاع الشبكة
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request, { cache: "no-store" });
        const cache = await caches.open(CACHE_NAME);
        cache.put(INDEX_URL, fresh.clone());
        return fresh;
      } catch (err) {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(INDEX_URL);
        if (cached) return cached;
        const root = await cache.match(new URL("./", self.location.href).href);
        return root || Response.error();
      }
    })());
    return;
  }

  // بقية الأصول: من الكاش أولًا، ثم الشبكة مع حفظها
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok && fresh.type === "basic") cache.put(request, fresh.clone());
      return fresh;
    } catch (err) {
      return cached || Response.error();
    }
  })());
});
