// v5.35: 호기·전압·zip 시나리오 자동검증(앱자동점검) / v5.34 대상칩·380자동
const SW_VER = '5.35';
const CACHE = 'ev-shell-' + SW_VER;
const PRECACHE = [
    '/ev-/',
    '/ev-/index.html',
    '/ev-/station_data.js?v=' + SW_VER,
    '/ev-/station_data.js',
    '/ev-/seed_prior_completed.js?v=' + SW_VER,
    '/ev-/seed_prior_completed.js',
    '/ev-/station_flags.js?v=' + SW_VER,
    '/ev-/station_flags.js',
    '/ev-/manifest.json?v=' + SW_VER,
    '/ev-/manifest.json',
    '/ev-/version.json',
    '/ev-/icon-192.png',
    '/ev-/icon-512.png',
    '/ev-/sw.js?v=' + SW_VER
];

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await Promise.all(PRECACHE.map(async (url) => {
            try {
                await cache.add(new Request(url, { cache: 'reload' }));
            } catch (err) {
                // optional asset — keep install going
            }
        }));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
        await self.clients.claim();
    })());
});

function isVersionProbe(url) {
    return url.pathname.endsWith('version.json') || url.pathname.endsWith('sw.js');
}

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    const sameOrigin = url.origin === self.location.origin;

    // Always try network for version/sw so updates still arrive when online
    if (sameOrigin && isVersionProbe(url)) {
        event.respondWith(
            fetch(new Request(req.url, { cache: 'reload', credentials: req.credentials }))
                .catch(() => caches.match(req))
        );
        return;
    }

    // App shell + same-origin: network first, cache fallback (works offline after first open)
    if (sameOrigin) {
        event.respondWith((async () => {
            try {
                const fresh = await fetch(req);
                if (fresh && fresh.ok) {
                    const cache = await caches.open(CACHE);
                    cache.put(req, fresh.clone());
                    // also store bare path variants used by links
                    if (url.pathname.endsWith('index.html') || url.pathname.endsWith('/')) {
                        cache.put('/ev-/index.html', fresh.clone());
                        cache.put('/ev-/', fresh.clone());
                    }
                }
                return fresh;
            } catch (err) {
                const cached = await caches.match(req)
                    || await caches.match(url.pathname)
                    || (url.pathname.endsWith('.html') || url.pathname.endsWith('/')
                        ? await caches.match('/ev-/index.html')
                        : null);
                if (cached) return cached;
                throw err;
            }
        })());
        return;
    }

    // CDN (leaflet 등): cache if previously loaded, else network
    event.respondWith(
        fetch(req).then(async (res) => {
            try {
                if (res && res.ok) {
                    const cache = await caches.open(CACHE);
                    cache.put(req, res.clone());
                }
            } catch (err) {}
            return res;
        }).catch(() => caches.match(req))
    );
});
