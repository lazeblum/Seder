const V = 'seder5787-v1';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png',
  './fonts/assistant-hebrew-400-normal.woff2',
  './fonts/assistant-hebrew-600-normal.woff2',
  './fonts/assistant-hebrew-700-normal.woff2',
  './fonts/assistant-latin-400-normal.woff2',
  './fonts/assistant-latin-600-normal.woff2',
  './fonts/assistant-latin-700-normal.woff2',
  './fonts/frank-ruhl-libre-hebrew-700-normal.woff2',
  './fonts/frank-ruhl-libre-hebrew-900-normal.woff2',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
