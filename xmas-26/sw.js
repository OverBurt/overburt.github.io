// Service worker "di pulizia" al vecchio indirizzo: chi aveva installato il gioco da qui ha ancora il vecchio
// service worker. Il browser scarica questo al posto del vecchio, che svuota la cache, si disinstalla e
// porta le schede aperte al nuovo indirizzo del gioco.
const NUOVO = 'https://overmob.github.io/xmas-26/';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) await caches.delete(k);
      await self.registration.unregister();
      for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(NUOVO);
    })(),
  );
});
