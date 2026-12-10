// Service worker. tools/build.js fills in __VERSION__ (a hash of the precached files) and __ASSETS__.
// Pages, scripts and data: network first (falls back to the cache after 5 seconds or when offline).
// Slide pictures: cache first (they never change). "Save slides offline" stores whole subjects in
// econ-slides-offline, which survives app updates; those requests carry x-offline-save so they are not stored twice.
const CACHE = 'econ-app-ce8931c3';
const OFFLINE = 'econ-slides-offline';
const ASSETS = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./assets/ess-slides/manifest.js?v=c63aee3d",
 "./assets/econ-slides/manifest.js?v=21c4f6e2",
 "./assets/biz-slides/manifest.js?v=55c2a555",
 "./assets/photos/manifest.js?v=2c5e751d",
 "./assets/data/stage1.js?v=4b3fba42",
 "./assets/data/math.js?v=29136f42",
 "./assets/data/calc.js?v=6cb5cae1",
 "./assets/data/study.js?v=87561988",
 "./assets/data/progress.js?v=952a51c0",
 "./assets/data/palette.js?v=89b17d73",
 "./assets/data/studio-plus.js?v=5f65af6e",
 "./assets/data/examples.js?v=da4f42fd",
 "./assets/data/videos.js?v=80fd44d6",
 "./assets/data/videos-teacher.js?v=5f93f8ff",
 "./assets/data/pack-figs.js?v=90404431",
 "./assets/data/reading.js?v=022ea1f4",
 "./assets/data/offline.js?v=fc78ffe9",
 "./assets/data/pack-b1.js?v=074ea7e5",
 "./assets/data/pack-b2.js?v=e4e60c82",
 "./assets/data/pack-b3.js?v=ed34f888",
 "./assets/data/pack-b4.js?v=2b583199",
 "./assets/data/pack-b5.js?v=26201d73",
 "./assets/data/pack-econ14.js?v=e3f247ec",
 "./assets/data/pack-econ2a.js?v=71edd4b0",
 "./assets/data/pack-econ2b.js?v=ff3c6887",
 "./assets/data/pack-econ2c.js?v=2e4dec5e",
 "./assets/data/pack-econ3.js?v=d215e83e",
 "./assets/data/pack-ess.js?v=415e64e6",
 "./assets/archify/ess-viewer.css",
 "./assets/archify/ess-viewer.js",
 "./assets/icons/icon-192.png",
 "./assets/icons/icon-512.png",
 "./assets/icons/icon-maskable-512.png",
 "./assets/icons/apple-touch-icon.png"
];
const NETWORK_TIMEOUT_MS = 5000;

self.addEventListener('install', (e) => {
  // cache: 'reload' skips the browser's HTTP cache, so a fresh deploy never precaches an old page.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((u) => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== OFFLINE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isSlide = (url) => /\/assets\/(econ|biz|ess)-slides\/.+\.webp$/.test(url.pathname);
const keep = (req, res) => {
  if (res && res.status === 200 && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
  return res;
};
const fromCache = (req) => caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true }));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (isSlide(url)) {
    const saving = req.headers.get('x-offline-save') === '1';
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => (saving ? res : keep(req, res))).catch(() => new Response('', { status: 503, statusText: 'Offline' })))
    );
    return;
  }

  // A server error (5xx) counts as a failed network: use the cached copy when there is one.
  const network = fetch(req).then((res) => (res.status >= 500 ? fromCache(req).then((hit) => hit || res) : keep(req, res)));
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), NETWORK_TIMEOUT_MS));
  e.respondWith(
    Promise.race([network.catch(() => null), timeout])
      .then((res) => res || fromCache(req).then((hit) => hit || network))
      .catch(() => fromCache(req).then((hit) => {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 503, statusText: 'Offline' });
      }))
  );
});
