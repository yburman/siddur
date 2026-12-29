// Keeps the whole book on the device. Written by build/swgen.py: run it after any change.
const VERSION = 'siddur-7cb4a7303014';
const FILES = ["./", "css/siddur.css", "data/ash.json", "data/em.json", "data/psalms.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "js/app.js", "js/arch.js", "js/cal.js", "js/guides.js", "js/notes.js", "js/parsha.js", "js/parts.js", "js/poses.js", "js/psalmnotes.js", "js/readings.js", "js/rules.js", "js/service.js", "js/speed.js", "js/translit.js", "js/zones.js", "manifest.webmanifest"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('siddur-') && k !== VERSION && k !== 'siddur-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) {
    e.respondWith(caches.open('siddur-fonts').then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    }));
  } else if (u.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
  }
});
