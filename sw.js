const CACHE_NAME = 'samuel-rivas-portfolio-v10';
const APP_SHELL = [
  './index.html?pwa=20261228-1',
  './styles.css?v=20261228-1',
  './script.js?v=20261228-1',
  './manifest.webmanifest',
  './assets/pwa-192.svg',
  './assets/pwa-512.svg',
  './assets/favicon.svg',
  './assets/qr-portafolio.svg',
  './assets/qr-portafolio.png'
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
      if (response && response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(() => caches.match(request).then(cached => cached || caches.match('./index.html?pwa=20261228-1'))));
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
