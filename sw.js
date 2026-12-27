/* Legt die App beim ersten Öffnen auf dem Gerät ab, danach startet sie ohne Internet.
   Nach einer Änderung an index.html die Nummer erhöhen. */
const CACHE = 'rezepte-offline-1';
const DATEIEN = ['./', 'index.html', 'manifest.json', 'icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('rezepte-offline-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(r.mode === 'navigate' ? 'index.html' : r, { ignoreSearch: true }))
    .then(t => t || fetch(r)));
});
