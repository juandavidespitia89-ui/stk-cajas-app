self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('stk-app').then(cache => {
      return cache.addAll(['index.html']);
    })
  );
});
