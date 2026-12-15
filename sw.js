/* Meu Controle Financeiro 2.0 — cache offline */
const CACHE_NAME = 'meu-controle-financeiro-v2-shell-2';
const BASE_URL = self.registration.scope;
const HOME_URL = new URL('./', BASE_URL).href;
const INDEX_URL = new URL('./index.html', BASE_URL).href;
const SHELL_URLS = [
  HOME_URL,
  INDEX_URL,
  new URL('./manifest.json', BASE_URL).href,
  new URL('./icons/icon-192.png', BASE_URL).href,
  new URL('./icons/icon-512.png', BASE_URL).href
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL_URLS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key =>
      key.startsWith('meu-controle-financeiro-v2-shell-') && key !== CACHE_NAME
    ).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(BASE_URL)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(INDEX_URL, response.clone());
        }
        return response;
      } catch(error) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match(INDEX_URL)) || (await cache.match(HOME_URL));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, {ignoreSearch:true});
    if (cached) {
      event.waitUntil(fetch(request).then(response => {
        if (response && response.ok) return cache.put(request, response.clone());
      }).catch(() => {}));
      return cached;
    }
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch(error) {
      return Response.error();
    }
  })());
});
