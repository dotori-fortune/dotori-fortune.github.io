// 판을 바꾸면 VERSION 을 올려 옛 캐시를 지운다.
const VERSION = "v2";
const CACHE = `dotori-${VERSION}`;
const SHELL = [
  "./",
  "friends.js",
  "manifest.webmanifest",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
];
// 글꼴은 주소가 바뀌지 않아 한 번 받으면 캐시에서 쓴다. 랭킹·카카오는 늘 네트워크로 간다.
const FONT_HOST = "cdn.jsdelivr.net";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("dotori-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function fromNetwork(req, key = req) {
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") (await caches.open(CACHE)).put(key, res.clone());
  return res;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // 온라인이면 늘 새 판을 받고, 끊겼을 때만 저장해 둔 화면을 연다.
  if (req.mode === "navigate") {
    e.respondWith(fromNetwork(req, "./").catch(() => caches.match("./")));
    return;
  }

  if (url.origin === location.origin) {
    e.respondWith(fromNetwork(req).catch(() => caches.match(req)));
    return;
  }

  if (url.hostname === FONT_HOST) {
    e.respondWith(caches.match(req).then((hit) => hit || fromNetwork(req)));
  }
});
