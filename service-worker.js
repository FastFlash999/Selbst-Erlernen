const CACHE = "watchlist-v1"; // Name des Offline-Caches.
const DATEIEN = ["./", "./index.html", "./style.css", "./script.js", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"]; // App-Dateien für den Offline-Betrieb.
self.addEventListener("install", event => { // Speichert die App-Dateien bei der Installation.
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(DATEIEN))); // Meldet Fehler, falls Dateien nicht geladen werden.
  self.skipWaiting(); // Aktiviert die neue Version sofort.
}); // Beendet das Installationsereignis.
self.addEventListener("activate", event => { // Räumt alte App-Caches auf.
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))); // Entfernt vorherige Cache-Versionen.
  self.clients.claim(); // Übernimmt geöffnete App-Seiten.
}); // Beendet das Aktivierungsereignis.
self.addEventListener("fetch", event => { // Liefert gespeicherte Dateien auch offline aus.
  if (event.request.method === "GET" && new URL(event.request.url).origin === self.location.origin) event.respondWith(caches.match(event.request).then(response => response || fetch(event.request))); // Nutzt zuerst den Cache.
}); // Beendet das Abrufereignis.
