// v5.58: 줄어든 점검 대상 4344대에 맞춤. 네이쳐뷰 중복 3대 정리 / v5.57: 제외 대체 충전소를 고흥녹동주공아파트에서 송광3차아파트로 바꿈 / v5.56: 하반기 제외 대상 225대를 점검 명부에서 제외 / v5.55: 모든 거점의 충전기 번호와 사진 번호를 1번부터 시작 / v5.54: 모든 충전소 점검 화면에서 실제 대수 입력·입력값 합산 / v5.53: 거점별 실제 충전기 수 직접 입력 / v5.52: 완료된 거점을 나중에 나눠도 저장된 수량 자동 차감 / v5.51: 점검 대상 아닌 경남 창원 충전소 명부에서 제외 / v5.50: 설명서에 거점 나눔·수량 규칙 추가 / v5.49: 거점 합침 0대 완료 처리 / v5.48: 충전기 사진 번호를 충전기번호에 맞춤(2거점 4~6이면 충전기4.jpg~) / v5.47: 충전기 추가 안내문구 / v5.46: 충전기 추가로 늘린 만큼은 합계 허용 / v5.45: 충전소 전체대수 명부 고정(거점 추가=원거점에서 나눔만, 합계 초과 저장 차단) / v5.44: 거점 나누기 시 원거점 자동 차감·저장 전 충전기수 확인·명부초과 경고 / v5.43: 진행현황 시트 기준(대기·새 기록만 폰 합산) / v5.42: 결과보고서 국소폴더·스캔제거·통합일지전체다운 / v5.41 계량기 영문
const SW_VER = '5.58';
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
