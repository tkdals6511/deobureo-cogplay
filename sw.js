const CACHE_NAME = "deobureo-cogplay-v3";
const FILES_TO_CACHE = [
  "./index.html",
  "./manifest.json",
  "./icon-192.svg",
  "./icon-512.svg",
  "./deobureo_memory_game_v7.html",
  "./deobureo_attention_game_v4.html",
  "./deobureo_sequence_game_v2.html",
  "./deobureo_word_game_v6.html",
  "./deobureo_orientation_game_v2.html",
  "./deobureo_calc_game_v2.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // 같은 출처(same-origin)의 새 파일이 있다면 캐시에 추가해 다음 오프라인 사용에 대비
        if (event.request.method === "GET" && response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
    })
  );
});
