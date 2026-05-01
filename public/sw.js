self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

// A basic fetch handler is REQUIRED for the browser to show the "Install" option.
self.addEventListener('fetch', (event) => {
  // We can leave this empty or implement basic caching.
  // For now, we just pass through to keep it simple.
  event.respondWith(fetch(event.request));
});
