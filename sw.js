
 // Veyra PWA: cache dos arquivos do aplicativo
const CACHE = 'veyra-static-v26';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-180.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    Promise.all([
      caches.keys().then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith('veyra-static-') &&
              key !== CACHE
            )
            .map(key => caches.delete(key))
        )
      ),
      self.clients.claim()
    ])
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;

  if (
    req.method !== 'GET' ||
    new URL(req.url).origin !== self.location.origin
  ) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res =>
          res.ok ? res : Promise.reject('offline')
        )
        .catch(() => caches.match('./index.html'))
    );
  } else {
    event.respondWith(
      caches.match(req)
        .then(cached => cached || fetch(req))
    );
  }
});
