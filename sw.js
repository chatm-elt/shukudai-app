self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // 通信はそのままブラウザ標準の処理を通過させる（キャッシュによる不整合を防ぐ）
});
