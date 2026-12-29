self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// Selalu ambil dari internet supaya tim dapat versi terbaru
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request.url, { cache: 'no-store' }).catch(() => new Response('Tidak ada koneksi internet.', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })));
  }
});
