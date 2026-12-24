/* Service worker SIM-HALAQAH (Vercel): menyimpan tampilan aplikasi & ikon agar cepat dibuka dan bisa dipasang di layar utama.
   Data selalu diambil langsung dari server Apps Script (tidak pernah disimpan di sini). */
const VERSI = 'simhalaqah-vc-2026-12-24b';
const BERKAS = ['/', '/manifest.webmanifest', '/logo.png', '/favicon.png', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(BERKAS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // panggilan data ke Google tidak disentuh
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const salin = r.clone(); caches.open(VERSI).then(c => c.put(e.request, salin)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('/'))));
});
