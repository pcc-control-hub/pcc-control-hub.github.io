/* PCC service worker KILL SWITCH. Used only by scripts/win-rollback-pages.bat: it is published AS sw.js so every installed copy
 * replaces the working worker with this one, which deletes all PCC caches, unregisters itself and reloads open windows.
 * No fetch handler: all requests go to the network. Never deployed by win-pages.bat. */
'use strict';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var ks = await caches.keys();
    await Promise.all(ks.filter(function (k) { return k.indexOf('pcc-') === 0; }).map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(function (c) { try { c.navigate(c.url); } catch (x) {} });
  })());
});
