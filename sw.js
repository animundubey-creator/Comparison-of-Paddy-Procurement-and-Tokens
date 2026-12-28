const CACHE_NAME = 'mungeli-kms-2026-27-v72';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { e.respondWith(fetch(e.request).catch(function () { return caches.match('./index.html'); })); });
