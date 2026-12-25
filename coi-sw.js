// Cross-origin isolation for a static host that cannot send headers (GitHub Pages): this service worker adds
// Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: credentialless to the game's own
// responses, so the speech workers can run ONNX on several threads. Cross-origin requests (model downloads, fonts,
// PeerJS) pass straight through; `credentialless` loads them without cookies. The approach of
// gzuidhof/coi-serviceworker (MIT); this file is our own. Registered by src/coi.ts.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
  e.respondWith(
    fetch(r).then((res) => {
      if (res.status === 0 || res.type === 'opaqueredirect') return res;
      const h = new Headers(res.headers);
      h.set('Cross-Origin-Embedder-Policy', 'credentialless');
      h.set('Cross-Origin-Opener-Policy', 'same-origin');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    }),
  );
});
