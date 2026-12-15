// Offline-Modus: App, Rechenbibliothek und Stationsdaten werden zwischengespeichert.
// Version erhöhen, wenn sich Daten oder Bibliothek ändern.
const V = 'gezeiten-v3';
const CORE = ['./', 'index.html', 'manifest.json', 'manifest-en.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'vendor/tide-predictor.min.js', 'data/index.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Wetter, Suche: immer online
  const isPage = e.request.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/');
  if (isPage) {
    // Seite: zuerst Netz (für Updates), sonst Zwischenspeicher
    e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else {
    // Daten und Bibliothek: zuerst Zwischenspeicher, Stationskacheln werden beim ersten Abruf gespeichert
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      if (res.ok) { const k = res.clone(); caches.open(V).then(c => c.put(e.request, k)); }
      return res;
    })));
  }
});
