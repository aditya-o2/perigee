// Offline support. Always tries the network first so updates arrive straight
// away, and falls back to the saved copy when offline. Only the app's own files
// are handled; requests to Anthropic never pass through here.
const CACHE = 'perigee-v1';
const FILES = [
  './', 'index.html', 'styles.css', 'app.js', 'sample.js', 'manifest.json',
  'vendor/react.production.min.js', 'vendor/react-dom.production.min.js',
  'vendor/fonts/public-sans-latin-wght-normal.woff2', 'vendor/fonts/public-sans-latin-ext-wght-normal.woff2',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Only clear out this app's own old caches (it used to be called Orbit): other projects can share this address.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => /^(perigee|good-terms|orbit)-/.test(k) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })
      .then((hit) => hit || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
