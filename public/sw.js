/**
 * Çevrimdışı çalışma için service worker.
 *
 * Strateji:
 *  - Sayfa gezintileri (navigation): önce ağ, olmazsa önbellekteki index.html.
 *    Böylece yeni sürüm yayınlandığında hemen görülür, internet yokken uygulama yine açılır.
 *  - Diğer aynı kaynaklı istekler (JS/CSS/ikon): önce önbellek, arkadan sessizce güncelle
 *    (stale-while-revalidate). Vite dosya adlarına içerik özeti koyduğu için bu güvenlidir.
 *
 * Uygulama verisi (ilerleme, eklenen sorular) localStorage'dadır; service worker ona dokunmaz.
 */

const CACHE = 'yds-yokdil-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./'))),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
