const CACHE_NAME = 'samuel-rivas-portfolio-v4';
const APP_SHELL = [
  './index.html',
  './tarjeta.html?pwa=20261220-6',
  './styles.css?v=20261220-5',
  './script.js?v=20261220-pwa',
  './tarjeta.css?v=card-20261220-6',
  './tarjeta.js',
  './manifest.webmanifest',
  './assets/pwa-192.svg',
  './assets/pwa-512.svg',
  './assets/favicon.svg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('samuel-rivas-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, {cache: 'no-store'}).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then(cached => cached || caches.match('./tarjeta.html?pwa=20261220-6'))));
    return;
  }
  event.respondWith(caches.match(request).then(cached => {
    const update = fetch(request, {cache: 'no-store'}).then(response => {
      if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(() => cached);
    return cached || update;
  }));
});
