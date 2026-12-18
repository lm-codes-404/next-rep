/* =====================================================================
   NEXT/REP - Service Worker
   Cache iniziale di app, catalogo, icone e font; immagini img/ al volo.
   Strategia: prima la cache, poi aggiorna dalla rete in background.
   ===================================================================== */

const CACHE_VERSION = "v0.7.0";
const CACHE_NAME = "next-rep-" + CACHE_VERSION;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./esercizi.json",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./fonts/inter-latin.woff2",
  "./fonts/unbounded-latin.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: "no-cache" }).then((response) => {
            if (!response || !response.ok) {
              throw new Error("Errore pre-cache: " + url);
            }
            return cache.put(url, response);
          })
        )
      )
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("next-rep-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cachedResponse) => {
        const networkFetch = fetch(req.url, { cache: "no-cache" })
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
              cache.put(req, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch(() => null);

        if (cachedResponse) {
          event.waitUntil(networkFetch);
          return cachedResponse;
        }

        return networkFetch.then((networkResponse) => {
          if (networkResponse) return networkResponse;
          if (req.mode === "navigate") {
            return cache.match("./index.html");
          }
          return new Response("Offline", { status: 503, statusText: "Offline" });
        });
      })
    )
  );
});