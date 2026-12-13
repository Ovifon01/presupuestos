// La app de aire se ha mudado a https://ovifon01.github.io/aire/ (13/12/2026).
// Este service worker solo borra la instalación antigua de /presupuestos/aire/ y manda a la dirección nueva.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    await caches.delete('ovifon-aire-1.0');
    await self.registration.unregister();
    const ventanas = await self.clients.matchAll({ type: 'window' });
    ventanas.forEach(v => v.navigate('https://ovifon01.github.io/aire/'));
  })());
});
