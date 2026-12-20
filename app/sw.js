self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: e.data && e.data.text() }; }
  const cry = d.type !== 'seen';
  e.waitUntil(self.registration.showNotification(d.title || '토닥', {
    body: d.body || '',
    icon: '/todak-privacy/app/apple-touch-icon.png',
    tag: cry ? 'todak-cry' : 'todak-seen',
    renotify: true,
    requireInteraction: cry,
    vibrate: cry ? [1500, 400, 1500, 400, 1500] : [300],
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) if ('focus' in c) return c.focus();
    return clients.openWindow('/todak-privacy/app/');
  })());
});
