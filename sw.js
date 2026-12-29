const CACHE_NAME = 'osaka-trip-2027-v4';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
const CDN_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'unpkg.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(APP_SHELL);
        }).then(function () {
            return self.skipWaiting();
        })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(
                keys.filter(function (key) {
                    return key !== CACHE_NAME;
                }).map(function (key) {
                    return caches.delete(key);
                })
            );
        }).then(function () {
            return self.clients.claim();
        })
    );
});

self.addEventListener('fetch', function (event) {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try {
        url = new URL(req.url);
    } catch (err) {
        return;
    }

    const isSameOrigin = url.origin === self.location.origin;
    const isCdn = CDN_HOSTS.includes(url.hostname);
    const isNavigate = req.mode === 'navigate' || (isSameOrigin && (url.pathname === '/' || url.pathname.endsWith('/index.html')));

    if (isNavigate) {
        event.respondWith(
            fetch(req).then(function (response) {
                if (response && response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(function (cache) {
                        cache.put('./index.html', copy);
                    });
                }
                return response;
            }).catch(function () {
                return caches.match('./index.html').then(function (cached) {
                    return cached || caches.match('./');
                });
            })
        );
        return;
    }

    if (isSameOrigin || isCdn) {
        event.respondWith(
            caches.match(req).then(function (cached) {
                const networkFetch = fetch(req).then(function (response) {
                    if (response && (response.ok || response.type === 'opaque')) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then(function (cache) {
                            cache.put(req, copy);
                        });
                    }
                    return response;
                }).catch(function () {
                    return cached;
                });
                return cached || networkFetch;
            })
        );
    }
});
