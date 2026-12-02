// Service worker : permet d'ouvrir l'application sans réseau.
// Après une modification des fichiers, augmentez le numéro de VERSION.
const VERSION = "gdr-controles-v1";
const FILES = [
  "./", "index.html", "config.js", "manifest.webmanifest",
  "vendor/jspdf.umd.min.js", "vendor/jspdf.plugin.autotable.min.js", "vendor/jszip.min.js",
  "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js",
  "fonts/ss3-400.woff2", "fonts/ss3-600.woff2", "fonts/ss3-700.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png", "icons/favicon.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Firebase et le reste passent directement
  const fresh = req.mode === "navigate" || /\/(index\.html|config\.js)?$/.test(url.pathname) || url.pathname.endsWith("config.js");
  if (fresh) {
    // Réseau d'abord (pour recevoir les mises à jour), sinon copie locale
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { const copy = n.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return n; })));
  }
});
