// keeps the toy working offline. The page itself is fetched fresh first, the rest comes from the cache
const V = "big-key-6d43321d", FILES = ["./", "lib/three.module.js", "lib/three.core.js", "lib/addons/environments/RoomEnvironment.js", "lib/addons/geometries/RoundedBoxGeometry.js", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("big-key-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const keep = (q, r) => { if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(V).then(x => x.put(q, c)); } return r; };
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return;
  if (e.request.mode === "navigate") e.respondWith(fetch(e.request).then(r => keep("./", r)).catch(() => caches.match("./")));
  else e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => keep(e.request, r)))); });
