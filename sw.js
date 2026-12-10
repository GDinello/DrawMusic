/* DrawMusic service worker: the app works offline after the first visit.
   The page itself is fetched fresh when online (so updates arrive) and from the cache when offline.
   The engraver, fonts and instrument sounds go to their own cache, which updates never clear,
   so they stay available offline once downloaded (also with "Make available offline" in the app). */
const VERSION = 'drawmusic-v47';
const RUNTIME_CACHE = 'drawmusic-runtime';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const RUNTIME = /(cdn\.jsdelivr\.net|verovio\.org|fonts\.googleapis\.com|fonts\.gstatic\.com|gleitz\.github\.io)/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

/* keep what older versions downloaded: move engraver, fonts and sounds into the lasting cache, then drop old app copies */
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = await caches.open(RUNTIME_CACHE);
    for (const k of await caches.keys()) {
      if (k === VERSION || k === RUNTIME_CACHE) continue;
      try {
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          if (RUNTIME.test(new URL(req.url).host) && !(await keep.match(req))) { const r = await old.match(req); if (r) await keep.put(req, r); }
        }
      } catch (err) {}
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname))) {
    e.respondWith(fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  if (RUNTIME.test(url.host)) {
    e.respondWith(caches.open(RUNTIME_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') c.put(req, r.clone());
      return r;
    }))));
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return r;
    })));
  }
});
