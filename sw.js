/* Cache do app para abrir rápido e funcionar como aplicativo instalado.
   Os dados da barbearia continuam no Firebase (ou no aparelho, no modo de teste). */
const CACHE = 'barbearia-controle-v5';
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  // Firebase e APIs: sempre rede (dados ao vivo), sem cache.
  if (url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    // Página: tenta a rede primeiro (versão nova), cai para o cache sem internet.
    event.respondWith(fetch(event.request).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(
    caches.match(event.request).then(hit => hit || fetch(event.request).then(resp => {
      const copia = resp.clone();
      caches.open(CACHE).then(c => c.put(event.request, copia));
      return resp;
    }))
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
      for (const c of lista) { if ('focus' in c) return c.focus(); }
      return clients.openWindow('./');
    })
  );
});
