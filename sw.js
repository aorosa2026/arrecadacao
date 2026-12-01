// Service worker mínimo: permite instalar a app. Não guarda dados em cache (os dados ficam só no Google).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
