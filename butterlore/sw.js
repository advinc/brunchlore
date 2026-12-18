/* Butterlore offline cache. Stores the app's own files on this device so it works without a connection. */
const CACHE = 'butterlore-v1';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'icon-192.png', 'manifest.webmanifest', '/assets/fonts/inter-latin.woff2', '/assets/fonts/space-grotesk-700-latin.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('butterlore-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !(u.pathname.startsWith('/butterlore/') || u.pathname.startsWith('/assets/fonts/'))) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); if (r.ok) caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
