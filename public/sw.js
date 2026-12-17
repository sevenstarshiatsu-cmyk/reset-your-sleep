// Keeps a copy of the companion on the device, so it opens at 3am with the
// phone in flight mode. Pages: fresh from the network when there is one,
// the saved copy when there is not. Photos, audio and build files: the saved
// copy first. Nothing is sent anywhere; this only stores what was loaded.
const CACHE = 'rys-v3';
const PRECACHE = ['/wind-down', '/night', '/log', '/', '/zones.json', '/icon-192.png', '/audio/wind-down-2.mp3'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('/wind-down'))),
    );
    return;
  }

  if (/^\/(_next\/static|_next\/image|img|audio|icon)/.test(url.pathname) || url.pathname === '/zones.json') {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});
