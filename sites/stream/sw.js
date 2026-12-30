// The stream app's service worker. It's only here so the app has something to
// show when there's no internet; it caches nothing. The page, the login and
// the video always come from the network, so a signed-out or stale copy is never shown.

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.mode !== "navigate" || request.method !== "GET") return; // video, heartbeats, the login form
  event.respondWith(fetch(request).catch(() => offline()));
});

function offline() {
  return new Response(
    `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0b1f1a"><title>a light for you</title>
<style>
  html, body { margin: 0; height: 100%; background: radial-gradient(ellipse at 50% 20%, #111b2e 0%, #0b1f1a 65%, #060f0c 100%); }
  main { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px 20px; text-align: center; font-family: Georgia, serif; }
  h1 { font-weight: 500; font-size: 28px; color: #f2efe4; margin: 0 0 8px; }
  p { font-style: italic; color: #4e7a5e; margin: 0 0 24px; }
  button { font: 500 16px system-ui, sans-serif; color: #0b1f1a; background: #f5c24c; border: 0; border-radius: 10px; padding: 12px 18px; }
</style></head><body><main>
  <h1>the lights are out</h1>
  <p>looks like you're offline. i'll be here when you're back</p>
  <button onclick="location.reload()">try again</button>
</main></body></html>`,
    { status: 503, headers: { "content-type": "text/html; charset=utf-8" } }
  );
}
