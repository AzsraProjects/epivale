// Le jeu marche hors ligne. En ligne, la page est toujours relue pour avoir la dernière version.
// Ce fichier ne touche jamais aux sauvegardes (elles sont dans localStorage).
const CACHE = 'epivale-v26-c4';
const FICHIERS = ['./', 'voxel/', 'voxel/logo-cubes.webp', 'three.min.js', 'logo.webp', 'lilita-one.woff2', 'manifest.webmanifest', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(l => Promise.all(l.filter(k => k.startsWith('epivale-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode === 'navigate') {
    e.respondWith(fetch(q, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(new URL(q.url).pathname, c))); }
      return r;
    }).catch(() => caches.match(new URL(q.url).pathname).then(r => r || caches.match('./'))));
  } else e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
