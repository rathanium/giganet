const CACHE = 'd2w-v1';
const ASSETS = ['./', './index.html', './style.css', './app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone();
    if (res.ok && new URL(e.request.url).origin === location.origin) caches.open(CACHE).then(c => c.put(e.request, copy));
    return res;
  }).catch(() => caches.match('./index.html'))));
});

// Notification taps: forward accept/decline to the open app, or open it.
self.addEventListener('notificationclick', e => {
  const gigId = e.notification.data && e.notification.data.gigId;
  const action = e.action || 'open';
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const msg = { type: 'gig-action', action, gigId };
    if (all.length) {
      all[0].postMessage(msg);
      if (action !== 'decline' && 'focus' in all[0]) return all[0].focus();
      return;
    }
    if (action !== 'decline') return self.clients.openWindow('./index.html?gig=' + encodeURIComponent(gigId || '') + '&act=' + action);
  })());
});
