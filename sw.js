const CACHE_NAME = 'east-europe-2027-v11';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles/tailwind.css?v=20261226',
  './styles/app.css?v=20261226',
  './data/travel-data.js?v=20261226',
  './data/pilgrimage-data.js?v=20261226',
  './js/app.js?v=20261226',
  './icon.svg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Navigation / HTML / Same-origin JS & CSS: Network-first bypassing stale mobile HTTP cache
  if (req.mode === 'navigate' || url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => {
            if (cached) return cached;
            if (req.mode === 'navigate') return caches.match('./index.html');
            return new Response('', { status: 404 });
          })
        )
    );
    return;
  }

  // External photos, fonts, map assets: Cache-first, populate cache when online
  const cacheableHosts = [
    'thumb.wikimedia.org',
    'upload.wikimedia.org',
    'cdn.jsdelivr.net',
    'unpkg.com'
  ];
  if (cacheableHosts.some((h) => url.hostname.endsWith(h))) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((res) => {
            if (res && (res.status === 200 || res.type === 'opaque')) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
      })
    );
  }
});
