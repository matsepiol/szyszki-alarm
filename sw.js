self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let data = {};
  try { data = e.data.json(); } catch { }
  // iPhones withdraw the permission when a message shows nothing, so always show something
  e.waitUntil(self.registration.showNotification(data.title || 'Alarm', {body: data.body || 'Sprawdź kamerę.', icon: 'icon-180.png', tag: data.tag || 'alarm', renotify: true, data}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const [open] = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    if (!open) return self.clients.openWindow('./#' + encodeURIComponent(JSON.stringify(e.notification.data)));
    open.postMessage(e.notification.data);
    return open.focus();
  })());
});
