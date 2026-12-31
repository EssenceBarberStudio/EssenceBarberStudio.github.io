self.addEventListener('push', e => e.waitUntil(self.registration.showNotification('ESSENCE', {body: e.data ? e.data.text() : ''})));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('barbero.html')); });
