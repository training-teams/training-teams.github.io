// النسخة الجديدة من الموقع بتوصل أول ما تتفتح، والمحفوظة للطوارئ لو النت قطع
const CACHE = 'training-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request).then((r) => r || Response.error())));
});
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch (x) { /* فاضي */ }
  e.waitUntil(self.registration.showNotification(d.title || 'إدارة التدريب', { body: d.body || 'فيه جديد في السيستم', tag: d.tag || 'training', renotify: true, icon: 'icon-192.png', badge: 'badge.png', dir: 'rtl', lang: 'ar', data: { url: d.url || '' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data?.url || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (list) => {
    if (!list.length) return self.clients.openWindow('./' + url);
    await list[0].focus(); if (url) list[0].postMessage({ open: url });
  }));
});
