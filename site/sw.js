/* Each release precaches one coherent shell. Keep the version in sync with version.mjs. */
const VERSION = '3.0.0';
const scope = self.registration.scope;
const prefix = 'crossflip:' + scope + ':';
const cacheName = prefix + VERSION;
const assets = [
  'index.html', 'styles.css', 'app.mjs', 'game.mjs', 'i18n.mjs', 'state.mjs', 'curriculum.mjs', 'learning.mjs', 'teacher-copy.mjs', 'version.mjs',
  'manifest.webmanifest', 'assets/unicorn.webp', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable.png',
];
const assetURLs = new Set(assets.map(path => new URL(path, scope).href));
const indexURL = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => (
    cache.addAll([...assetURLs].map(url => new Request(url, { cache: 'reload' })))
  )));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE' && event.source?.url.startsWith(scope)) {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  const key = request.mode === 'navigate' && (url.pathname === new URL(scope).pathname || url.pathname === new URL(indexURL).pathname)
    ? indexURL : assetURLs.has(url.href) ? url.href : null;
  if (!key) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) || fetch(request)));
});
