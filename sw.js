/* Versioned, conservative cache: fresh HTML first, static shell cache for repeat visits. */
const CACHE_NAME = "aziz-asool-shell-v3";
const SHELL_FILES = [
  "/",
  "/index.html",
  "/styles.css",
  "/brand-refresh.css",
  "/script.js",
  "/store-experience.js",
  "/image-effects.js",
  "/logo.svg",
  "/offline.html",
  "/assets/store-icon.svg",
  "/assets/gallery-electronics.svg",
  "/assets/gallery-fashion.svg",
  "/assets/gallery-home.svg",
  "/assets/gallery-accessories.svg",
  "/assets/gallery-sudanese-coffee.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("aziz-asool-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put("/index.html", copy));
          }
          return response;
        })
        .catch(async () => (await caches.match("/index.html")) || (await caches.match("/offline.html")))
    );
    return;
  }

  if (["style", "script", "image", "font"].includes(request.destination)) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
