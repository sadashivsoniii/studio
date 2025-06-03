// Basic service worker for PWA installation and to enable offline capabilities eventually.
// This SW is intentionally kept simple for now.

const CACHE_NAME = 'neighborly-cache-v1';
const urlsToCache = [
  '/',
  // Add other important assets here that should be cached, e.g., core CSS, JS.
  // For a full PWA, you'd list key assets.
  // For now, we'll keep it minimal to enable installation.
];

self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  // Perform install steps
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching app shell');
        return cache.addAll(urlsToCache);
      })
      .then(() => {
        self.skipWaiting(); // Activate worker immediately
      })
  );
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  // Claim clients immediately
  event.waitUntil(self.clients.claim());

  // Clean up old caches
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Deleting old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  // For now, just use a network-first strategy.
  // More sophisticated caching can be added later for offline support.
  event.respondWith(
    fetch(event.request).catch(() => {
      // If network fails, and it's a navigation request, try to serve the offline page or a fallback.
      // For now, this basic handler is often enough to make the app installable if an `install` event handler exists.
      // return caches.match(event.request); // Example: try to serve from cache if network fails
    })
  );
});
