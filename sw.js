/* Keeps a full copy of the app on the phone so it opens without internet.
   Change CACHE whenever any file changes, otherwise phones keep the old copy. */
const CACHE = 'masarifi-2.4-bcab5b2e';
const FILES = [
  './',
  'fonts.css',
  'fonts/f1.woff2',
  'fonts/f10.woff2',
  'fonts/f11.woff2',
  'fonts/f12.woff2',
  'fonts/f13.woff2',
  'fonts/f14.woff2',
  'fonts/f15.woff2',
  'fonts/f16.woff2',
  'fonts/f17.woff2',
  'fonts/f18.woff2',
  'fonts/f19.woff2',
  'fonts/f2.woff2',
  'fonts/f3.woff2',
  'fonts/f4.woff2',
  'fonts/f5.woff2',
  'fonts/f6.woff2',
  'fonts/f7.woff2',
  'fonts/f8.woff2',
  'fonts/f9.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'manifest.webmanifest',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('masarifi-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(r.mode === 'navigate' ? './' : r, {ignoreSearch: true}))
    .then(hit => hit || fetch(r)));
});
