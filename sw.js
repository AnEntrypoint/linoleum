const SHELL_CACHE = "linoleum-shell-v6";
const SHARE_CACHE = "linoleum-share";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg", "icons/apple-touch-icon.png", "vendor/babel.min.js", "vendor/webjsx/webjsx.mjs", "vendor/webjsx/dist/constants.mjs", "vendor/webjsx/dist/createElement.mjs", "vendor/webjsx/dist/types.mjs", "vendor/webjsx/dist/utils.mjs", "vendor/rnnoise/rnnoise-sync.js", "vendor/rnnoise/RnnoiseProcessor.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("linoleum-shell-") && k !== SHELL_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const scope = new URL("./", self.registration.scope);
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (event.request.method === "POST" && url.pathname === scope.pathname) {
    event.respondWith(receiveShare(event.request, scope.href));
    return;
  }
  if (event.request.method === "GET") {
    event.respondWith(networkFirst(event.request, scope.href));
  }
});

async function networkFirst(request, scopeHref) {
  const cache = await caches.open(SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response.ok && response.status === 200) cache.put(request, response.clone());
    return response;
  } catch (err) {
    const cached = (await cache.match(request, { ignoreSearch: true })) || (await cache.match(scopeHref + "index.html"));
    if (cached) return cached;
    throw err;
  }
}

async function receiveShare(request, scopeHref) {
  const form = await request.formData();
  const videos = form.getAll("media").filter((item) => item instanceof File);
  await caches.delete(SHARE_CACHE);
  const store = await caches.open(SHARE_CACHE);
  for (let i = 0; i < videos.length; i++) {
    const file = videos[i];
    await store.put(
      scopeHref + "shared/" + i,
      new Response(file, { headers: { "Content-Type": file.type || "video/mp4", "X-File-Name": encodeURIComponent(file.name) } })
    );
  }
  const text = [form.get("title"), form.get("text"), form.get("url")].filter(Boolean).join("\n");
  await store.put(
    scopeHref + "shared/meta.json",
    new Response(JSON.stringify({ count: videos.length, text }), { headers: { "Content-Type": "application/json" } })
  );
  return Response.redirect(scopeHref + "?share=1", 303);
}
