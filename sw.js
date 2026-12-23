// Service worker. tools/build.js fills in __VERSION__ (a hash of the precached files) and __ASSETS__.
// Pages, scripts and data: network first (falls back to the cache after 5 seconds or when offline).
// Slide pictures: cache first (they never change). "Save slides offline" stores whole subjects in
// econ-slides-offline, which survives app updates; those requests carry x-offline-save so they are not stored twice.
const CACHE = 'econ-app-3ab29bb1';
const OFFLINE = 'econ-slides-offline';
// Google Fonts (Manrope, Inter) live on another origin. They are kept in their own cache, which survives app
// updates, so the app keeps its typefaces with no connection.
const FONTS = 'econ-fonts';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
// The stylesheet the app links to (tools/build.js copies it from src/econ-app.html).
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap";
const ASSETS = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./assets/ess-slides/manifest.js?v=36e8dfe2",
 "./assets/data/ess-und.js?v=30d54343",
 "./assets/econ-slides/manifest.js?v=21c4f6e2",
 "./assets/biz-slides/manifest.js?v=bbaf8e5a",
 "./assets/photos/manifest.js?v=2c5e751d",
 "./assets/data/stage1.js?v=0b513343",
 "./assets/data/math.js?v=29136f42",
 "./assets/data/calc.js?v=2a5260ae",
 "./assets/data/drill.js?v=bf7a8f58",
 "./assets/data/papers.js?v=f543bb17",
 "./assets/data/study.js?v=ba0fc699",
 "./assets/data/progress.js?v=87575337",
 "./assets/data/tracker.js?v=0cd198ab",
 "./assets/data/plan.js?v=2cf2cd8b",
 "./assets/data/palette.js?v=d7b5b4ea",
 "./assets/data/studio-plus.js?v=55c6c420",
 "./assets/data/examples.js?v=7ed372e2",
 "./assets/data/more-examples.js?v=d2962a4c",
 "./assets/data/videos.js?v=af26b1ff",
 "./assets/data/videos-teacher.js?v=5f93f8ff",
 "./assets/data/pack-figs.js?v=04da86b9",
 "./assets/data/reading.js?v=89369b8f",
 "./assets/data/offline.js?v=1ef03dbc",
 "./assets/data/pack-b1.js?v=074ea7e5",
 "./assets/data/pack-b2.js?v=2810cfb2",
 "./assets/data/pack-b3.js?v=ed34f888",
 "./assets/data/pack-b4.js?v=2b583199",
 "./assets/data/pack-b5.js?v=a7f15706",
 "./assets/data/pack-econ14.js?v=e3f247ec",
 "./assets/data/pack-econ2a.js?v=71edd4b0",
 "./assets/data/pack-econ2b.js?v=ff3c6887",
 "./assets/data/pack-econ2c.js?v=2e4dec5e",
 "./assets/data/pack-econ3.js?v=d215e83e",
 "./assets/data/pack-ess.js?v=415e64e6",
 "./assets/archify/ess-viewer.css",
 "./assets/archify/ess-viewer.js",
 "./assets/archify/carbon-cycle.html",
 "./assets/archify/climate-biomes.html",
 "./assets/archify/ecosystems-sampling.html",
 "./assets/archify/energy-biomass.html",
 "./assets/archify/evs-model.html",
 "./assets/archify/sustainability-models.html",
 "./assets/archify/systems-feedback.html",
 "./assets/archify/zonation-succession.html",
 "./assets/icons/icon-192.png",
 "./assets/icons/icon-512.png",
 "./assets/icons/icon-maskable-512.png",
 "./assets/icons/apple-touch-icon.png"
];
const NETWORK_TIMEOUT_MS = 5000;

self.addEventListener('install', (e) => {
  // cache: 'reload' skips the browser's HTTP cache, so a fresh deploy never precaches an old page.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((u) => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
  // Best effort: fetch the font stylesheet and every font file it names now, so the first offline visit already
  // has the right typefaces (including the Vietnamese subsets). A failure here never blocks the install.
  e.waitUntil(warmFonts().catch(() => {}));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== OFFLINE && k !== FONTS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isSlide = (url) => /\/assets\/(econ|biz|ess)-slides\/.+\.webp$/.test(url.pathname);
const keep = (req, res) => {
  if (res && res.status === 200 && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
  return res;
};
const fromCache = (req) => caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true }));

// Fonts: the cached copy first (font files never change at a given URL), refreshed in the background. The
// stylesheet link has no crossorigin attribute, so its response is opaque (status 0): store that too.
function warmFonts() {
  if (!/^https:\/\/fonts\.googleapis\.com\//.test(FONT_CSS)) return Promise.resolve();
  return caches.open(FONTS).then((c) => fetch(FONT_CSS).then((res) => {
    if (!res.ok) return null;
    return res.clone().text().then((css) => {
      const files = (css.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g) || []).map((m) => m.slice(4, -1));
      return Promise.all([c.put(FONT_CSS, res)].concat(files.map((f) => fetch(f).then((r) => (r.ok ? c.put(f, r) : null)).catch(() => null))));
    });
  }));
}
const fontFetch = (req) => caches.open(FONTS).then((c) => c.match(req, { ignoreVary: true }).then((hit) => {
  const net = fetch(req).then((res) => { if (res && (res.ok || (res.type === 'opaque' && !hit))) c.put(req, res.clone()).catch(() => {}); return res; });
  if (hit) { net.catch(() => {}); return hit; }
  return net.catch(() => new Response('', { status: 503, statusText: 'Offline' }));
}));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(fontFetch(req)); return; }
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
        // Only a top-level page falls back to the app shell; an iframe (the ESS diagrams) must not load the app inside itself.
        if (req.mode === 'navigate' && req.destination === 'document') return caches.match('./index.html');
        return new Response('', { status: 503, statusText: 'Offline' });
      }))
  );
});
