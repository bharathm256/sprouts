/* Offline support. After changing ANY file, bump VERSION so tablets pick up the new copy. */
const VERSION = 'sprouts-v23';
const FILES = [
  './', 'index.html', 'privacy.html', 'manifest.webmanifest', 'css/app.css',
  'js/core.js', 'data/curriculum.js', 'data/word-problems.js', 'data/spelling.js', 'data/science.js', 'js/generators.js', 'js/spelling.js', 'js/science.js', 'js/subjects.js', 'data/journey.js', 'data/shop.js', 'js/journey.js', 'js/avatar.js', 'js/detective.js',
  'js/visuals.js', 'data/skins.js', 'js/logic.js', 'js/store.js', 'js/worksheets.js', 'js/drive.js', 'js/fx.js', 'js/app.js',
  'fonts/baloo2-800.woff2', 'fonts/nunito.woff2', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
