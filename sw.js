//service worker minimo: no guarda archivos ni cambia nada, deja todo pasar directo a internet.
//solo existe para que chrome en android reconozca la pagina como app instalable.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
