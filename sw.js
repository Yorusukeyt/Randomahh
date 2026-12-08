// Self-destructing service worker: clears old caches, unregisters itself,
// and reloads open tabs so visitors get the latest index.html.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});

// Never serve anything from cache while this worker is active.
self.addEventListener('fetch', () => {});
