/* Lojong service worker: everything is cached on install, so the app opens offline.
   Pages are served from the cache at once and refreshed in the background;
   a new version appears on the next launch. Raise VERSION after changing any file. */
const VERSION = "lojong-v1";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./fonts/fonts.css",
  "./fonts/alegreya-sans-latin-400-italic.woff2",
  "./fonts/alegreya-sans-latin-400-normal.woff2",
  "./fonts/alegreya-sans-latin-500-normal.woff2",
  "./fonts/alegreya-sans-latin-ext-400-italic.woff2",
  "./fonts/alegreya-sans-latin-ext-400-normal.woff2",
  "./fonts/alegreya-sans-latin-ext-500-normal.woff2",
  "./fonts/alegreya-sans-sc-latin-500-normal.woff2",
  "./fonts/alegreya-sans-sc-latin-700-normal.woff2",
  "./fonts/alegreya-sans-sc-latin-ext-500-normal.woff2",
  "./fonts/alegreya-sans-sc-latin-ext-700-normal.woff2",
  "./fonts/noto-serif-tibetan-tibetan-400-normal.woff2",
  "./fonts/spectral-latin-300-italic.woff2",
  "./fonts/spectral-latin-300-normal.woff2",
  "./fonts/spectral-latin-400-italic.woff2",
  "./fonts/spectral-latin-400-normal.woff2",
  "./fonts/spectral-latin-ext-300-italic.woff2",
  "./fonts/spectral-latin-ext-300-normal.woff2",
  "./fonts/spectral-latin-ext-400-italic.woff2",
  "./fonts/spectral-latin-ext-400-normal.woff2",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const key = req.mode === "navigate" ? new URL("index.html", self.registration.scope).href : req;
  e.respondWith(caches.open(VERSION).then(cache =>
    cache.match(key, {ignoreSearch: req.mode === "navigate"}).then(hit => {
      const fresh = fetch(req).then(res => {
        if (res && res.ok && res.type === "basic") cache.put(key, res.clone());
        return res;
      }).catch(() => hit);
      if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
      return fresh;
    })
  ));
});
