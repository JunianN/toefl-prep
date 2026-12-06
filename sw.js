// Service worker: situs tetap bisa dibuka tanpa internet.
// Strategi "network first": saat online selalu ambil versi terbaru (dan simpan salinannya),
// saat offline atau jaringan terlalu lambat pakai salinan terakhir.
const CACHE = 'toefl-prep-v1';
const ASSETS = [
  './', './index.html', './css/style.css', './js/data.js', './js/app.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'
];
const SLOW_MS = 4000;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const fromCache = () => caches.match(req, { ignoreSearch: true })
    .then((r) => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
  const fromNet = fetch(req).then((res) => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  });
  e.respondWith(new Promise((resolve, reject) => {
    let done = false;
    const finish = (r) => { if (!done && r) { done = true; resolve(r); } };
    // Jaringan lambat: pakai salinan dulu kalau ada; kalau tidak ada, tetap tunggu jaringan
    const timer = setTimeout(() => fromCache().then(finish), SLOW_MS);
    fromNet.then((r) => { clearTimeout(timer); finish(r); })
      .catch(() => { clearTimeout(timer); fromCache().then((r) => (r ? finish(r) : done || reject(new Error('offline')))); });
  }));
});
