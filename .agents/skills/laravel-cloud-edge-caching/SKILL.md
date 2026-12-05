---
name: laravel-cloud-edge-caching
description: Makes a Laravel for Rust + Inertia app's pages cacheable on Laravel Cloud's edge network so a scale-to-zero environment can stay asleep. Use when pages show cf-cache-status BYPASS or MISS, when bots or traffic keep waking a hibernating app, when changing Cache-Control, sessions, cookies or Vary headers, when adding Inertia navigation to an edge-cached site, or when deciding how a new route or deploy interacts with the edge cache.
---

# Edge caching on Laravel Cloud

This site serves every page from Laravel Cloud's edge (`cf-cache-status: HIT`), so the app instance, which scales to zero after 5 idle minutes, only wakes on a cache miss. Everything here was verified against production. Treat a claim marked *unverified* as a guess to test, not a fact.

## How the edge behaves (verified)

Laravel Cloud's edge is Cloudflare. Responses show `server: cloudflare` and a `cf-cache-status` header.

- **The app's `Cache-Control` decides what's cached.** Extensionless HTML pages, JSON, XML and text responses all cache once they send `public` with `s-maxage`. Without a `Cache-Control` header, a dynamic response is `BYPASS` (never stored), even a 404.
- **`Set-Cookie` from the app prevents caching.** Laravel Rust's `web` group sets `ben_bjurstrom_session` and an `XSRF-TOKEN` on every response, which kept every page at `BYPASS`. Cloudflare's own `__cf_bm` bot cookie is added by the edge and does *not* block caching.
- **The cache key is the URL, including the query string, and nothing else.** The edge ignores request headers: a request with `X-Inertia: true` to a cached URL got the cached HTML. Never rely on `Vary` to keep two representations of one URL apart. Give each representation its own URL instead.
- **`Vary: X-Inertia` causes `BYPASS`,** and Inertia sends it on every response by default.
- **Static files** in `public/` (by extension) skip the app's `web` middleware entirely. The edge gives them `public, max-age=31536000, immutable` by itself, so don't put a page `Cache-Control` on them.
- **Purging:** "Purge edge cache on deploy" (`uses_purge_edge_cache_on_deploy`) is on by default. Every push to the deploy branch deploys and clears the edge, so long edge lifetimes are safe for content that only changes by deploy.
- **The cache is per data center.** After a purge, the first visitor through each region misses once.
- **The edge firewall** with `block_path` on answers common probe paths itself (`/wp-admin`, `/wp-login.php`, `/xmlrpc.php`, `/.env`, `/.git/config`, `/phpmyadmin`, `/admin.php`, `/wp-content/...`). Those responses have no `cf-cache-status` and never reach the app.
- **The browser integrity check** injects `/cdn-cgi/challenge-platform/...` scripts into pages. They come from the edge, not the app.

## The recipe

Only do this for a site where every visitor sees the same page: no sessions, logins, forms or per-user content.

1. **Remove the cookie-setting middleware** in `src/app.rs`. Without them nothing sets `Set-Cookie`, and CSRF protection is unnecessary with no forms:
   ```rust
   middleware
       .remove::<EncryptCookies>()          // laravel::cookie
       .remove::<StartSession>()            // laravel::session
       .remove::<PreventRequestForgery>();  // laravel::http::middleware
   ```
   Also drop any `.without_middleware::<PreventRequestForgery>()` left on routes.
2. **Send an edge-only header:** `public, must-revalidate, max-age=0, s-maxage=2592000`. `s-maxage` applies only to shared caches. `max-age=0, must-revalidate` means browsers never reuse a page without asking the edge, so a deploy is visible right away and nobody keeps HTML that points at deleted asset hashes. The owner requires edge caching only, never browser caching.
3. **Give Inertia's page data its own URL.** Inertia fetches JSON from the same URL as the HTML page, telling them apart with `X-Inertia`. The edge ignores that header, so the client adds `?_inertia=<asset version>` to every Inertia request (`resources/js/app.tsx`):
   ```ts
   http.onRequest((config) => {
       if (!config.headers?.['X-Inertia']) return config;
       const version = config.headers['X-Inertia-Version'];
       const url = new URL(config.url, window.location.origin);
       url.searchParams.set('_inertia', typeof version === 'string' ? version : '');
       return { ...config, url: url.href };
   });
   ```
   Using the asset version as the value ties cached JSON to one frontend build. After a deploy, an old tab misses the cache, gets the server's 409, and reloads onto the new build.
4. **Handle that URL on the server** with one `web` middleware, `edge_cacheable` in `src/http/middleware/mod.rs`, appended *before* the Inertia middleware:
   - remove `_inertia` from the query string, and **also replace axum's `OriginalUri` extension**, because `Request::uri()` prefers it. Missing this leaks `?_inertia=` into the page's `url` (the address bar) *and* into the 409's `x-inertia-location`, which causes an endless reload loop for stale tabs.
   - force `x-inertia: true` on that URL, so it never serves HTML that the edge would then cache at the JSON's URL. Without a matching version header it returns a 409, which isn't cached.
   - send `private, no-store` for an `X-Inertia` request to a bare URL, and for partial reloads (`x-inertia-partial-component`), so JSON can never be cached at an HTML URL.
   - remove `X-Inertia` from `Vary` on everything else.
   - set the edge-only header on GET and HEAD responses that are 2xx **or 404**, and only when no `Cache-Control` is already present.
5. **Cache 404s too.** Bots repeat the same probe lists. A cached 404 answers the repeats at the edge, and a deploy purge clears a 404 for a slug that later gets published. Bots walking many *unique* paths still wake the app once per new path. Only the edge firewall's rate limiting or bot categories stop that, and bot categories risk blocking the AI crawlers this site wants.

Keep the whole cache policy in that one middleware, with one constant. Don't split it between it and the framework's `CacheHeaders`. `CacheHeaders` only touches 2xx responses and only fills in a missing `Cache-Control`.

## Verifying

Request each URL twice. The first should say `MISS` and the second `HIT`. `BYPASS` means something is blocking caching: a cookie, a missing or private `Cache-Control`, or `Vary`.

```shell
for p in / /articles /some-article /llms.txt /prezet_sitemap.xml /some-article.md /config.json; do
  a=$(curl -s -o /dev/null -D - https://benbjurstrom.com$p | grep -i '^cf-cache-status' | tr -d '\r')
  b=$(curl -s -o /dev/null -D - https://benbjurstrom.com$p | grep -i '^cf-cache-status' | tr -d '\r')
  echo "$p  $a -> $b"
done
```

- **Page data:** take `version` from the page JSON in `<script data-page>`, then request `/<path>?_inertia=<version>` with `X-Inertia: true` and `X-Inertia-Version: <version>`. It should become a `HIT` with `content-type: application/json`, and its `url` should have no `_inertia`.
- **Separate entries:** the bare URL must still return HTML afterwards, which shows the two are cached apart.
- **Did a request reach the app?** Read the environment's access logs (Laravel Cloud MCP `get-environment-logs` with `type: access` for the exact time window). Edge hits and firewall blocks don't appear there. Cloud's `kube-probe` requests to `/up` are internal health checks, not traffic.
- **Real navigation:** drive headless Chrome over the DevTools protocol (`--remote-debugging-port`, Node's global `WebSocket`). Click an internal link, then confirm the XHR went to `?_inertia=…`, `location` is clean, and no exceptions occurred.
- **Tests:** `tests/edge_cache.rs` pins all of this. Header assertions are `assert_header`, `assert_header_contains` and `assert_header_missing`. Get the asset version with `response.assert_inertia().page().version`.

## Don't

- Don't add anything that sets a cookie on page responses (sessions, flash, CSRF, auth) without moving those routes out of the cached path.
- Don't serve different responses at one URL depending on a request header. The edge serves whatever it cached first.
- Don't set `Cache-Control` on files in `public/`; the edge's extension rules handle them.
- Don't use plain `public, max-age=…` for pages: that lets browsers keep stale HTML.

## Related Laravel Cloud facts learned on this app

- **Inertia SSR** only runs when the app instance has `uses_inertia_ssr: true` (MCP `update-instance`); it isn't inferred from the repository. Without it, the framework logs "the Inertia SSR server is unreachable; rendering on the client". The build command must include `npm run build:ssr`.
- **Host checking:** in production, Laravel Rust returns **400** for any `Host` other than `APP_URL`'s. Cloud injects `APP_URL` from the primary domain, so after adding or changing a domain, `set-primary-domain` and redeploy, or the domain returns 400.
- **DNS:** a domain registered with Cloudflare Registrar can't use Laravel Cloud's nameservers. Keep DNS on Cloudflare and use DNS-only (grey-cloud) CNAMEs to `to.laravel.cloud` (`cloudflare_strategy: dns`).
- **Push-to-deploy:** every push to `main` deploys, which is also how the edge gets purged.
