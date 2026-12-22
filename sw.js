const CACHE_PREFIX = 'personal-planner-2027-';
const CACHE_NAME = `${CACHE_PREFIX}v21`;
const APP_SHELL = [
  './', './index.html', './themes.css', './design-system.css', './themes.js', './sound.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  'https://cdn.tailwindcss.com/3.4.17',
  'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(APP_SHELL.map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Only remove older caches owned by this planner; leave other apps' caches alone.
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh.ok) (await caches.open(CACHE_NAME)).put('./index.html', fresh.clone());
        return fresh;
      } catch (_) {
        return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) {
      // Revalidate third-party assets in the background when online.
      if (url.origin !== self.location.origin) {
        fetch(request).then(response => {
          if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
        }).catch(() => {});
      }
      return cached;
    }
    try {
      const fresh = await fetch(request);
      if (fresh.ok || fresh.type === 'opaque') await cache.put(request, fresh.clone());
      return fresh;
    } catch (_) { return Response.error(); }
  })());
});
