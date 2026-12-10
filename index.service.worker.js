// Self-destructing Service Worker: clears stale Godot PWA caches and unregisters itself.
self.addEventListener('install', (event) => {
	self.skipWaiting();
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys()
			.then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
			.then(() => self.clients.claim())
			.then(() => self.registration.unregister())
	);
});

self.addEventListener('fetch', () => {
	// Pass every request straight through to the network.
});
