const CACHE = "cebimdeki-eskplus-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./sw.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./assets/eskisehir-yili-2026.webp",
  "./assets/v2.css",
  "./assets/v2.js",
  "./assets/v3.js",
  "./assets/v4.js",
  "./assets/v5.js",
  "./assets/v5.css",
  "./assets/transit.json",
  "./assets/leaflet/leaflet.js",
  "./assets/leaflet/leaflet.css",
  "./assets/qrcode.js",
  "./assets/fonts/fonts.css",
  "./assets/fonts/fraunces-latin-1.woff2",
  "./assets/fonts/fraunces-latin-ext-0.woff2",
  "./assets/fonts/manrope-latin-3.woff2",
  "./assets/fonts/manrope-latin-ext-2.woff2",
  "./assets/img/adalar.webp",
  "./assets/img/askadasi.webp",
  "./assets/img/devrim.webp",
  "./assets/img/estram.webp",
  "./assets/img/gar.webp",
  "./assets/img/gondol.webp",
  "./assets/img/haller.webp",
  "./assets/img/kanlikavak.webp",
  "./assets/img/kentpark.webp",
  "./assets/img/kentpark2.webp",
  "./assets/img/koprubasi.webp",
  "./assets/img/masal.webp",
  "./assets/img/odunpazari.webp",
  "./assets/img/odunpazari2.webp",
  "./assets/img/otogar.webp",
  "./assets/img/porsuk.webp",
  "./assets/img/porsuk2.webp",
  "./assets/img/resadiye.webp",
  "./assets/img/sazova.webp",
  "./assets/img/sazova2.webp",
  "./assets/img/simit.webp",
  "./assets/img/tram.webp",
  "./assets/img/wax.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("cebimdeki-eskplus-") && k !== CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;

  const url = new URL(e.request.url);
  // Ignore cross-origin (fonts.googleapis, gstatic, etc.) — don't break SW
  if (url.origin !== self.location.origin) return;

  const isHTML =
    e.request.mode === "navigate" ||
    (e.request.headers.get("accept") || "").includes("text/html") ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html");

  // HTML / navigation: network-first so updates still show
  if (isHTML) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(e.request).then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Icons / assets / manifest / SW: cache-first, then network + cache
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) {
        // stale-while-revalidate for non-critical freshness
        fetch(e.request)
          .then((res) => {
            if (res && res.ok) {
              caches.open(CACHE).then((c) => c.put(e.request, res.clone())).catch(() => {});
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
    })
  );
});
