// Ne gère que les fichiers du menu : les jeux gardent leur propre service worker.
const PREFIX = 'menu-', CACHE = PREFIX + 'shell-11';
const SHELL = ['/', '/icon-codenames.png', '/icon-orapa.png', '/icon-skyjo.png', '/icon-yams.png', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || e.request.headers.has('range') || u.origin !== self.location.origin || !SHELL.includes(u.pathname)) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(u.pathname, copy)); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(u.pathname))));
});
