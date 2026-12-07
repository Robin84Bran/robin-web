# iamrobin.ai observability standard

Updated: 2026-08-23 HKT

## Purpose

Observe whether public ideas are being found and read without constructing a
visitor identity graph. The production system uses only Cloudflare-native Free
plan surfaces and keeps the publishing path static-first.

## Allowed signals

1. Cloudflare Web Analytics: top page paths, referrer hosts, and device class.
2. Cloudflare AI Crawl Control: crawler/operator totals, most-crawled paths,
   response status, robots.txt health, and robots violations.
3. Worker exceptions needed to diagnose a broken public release.

These signals are reviewed as monthly aggregates. Query strings, cookies,
visitor IDs, exact IP addresses, full user-agent strings for human traffic,
session replay, custom events, advertising pixels, and cross-site profiles are
outside the observability contract.

## Production mechanism

- Cloudflare automatically injects the Web Analytics beacon on public HTML.
  The Worker leaves the response body intact. The beacon submits to
  `https://iamrobin.ai/cdn-cgi/rum`.
- The Content Security Policy permits Cloudflare's script host and same-origin
  collection. Arcade HTML opts out of edge injection with `no-transform` and
  excludes the beacon script host from its policy.
- `wrangler.jsonc` leaves Worker error logging available while disabling
  request-by-request invocation logs.
- AI Crawl Control remains the crawler source of truth. No second crawler log,
  database, cookie, or fingerprinting layer is created.

## Monthly visibility snapshot

The monthly publishing review accepts an optional normalized Cloudflare
snapshot before or after its existing three Telegram responses:

```text
node bin/monthly-review.mjs visibility-ingest --month YYYY-MM --snapshot cloudflare-visibility.json
```

The snapshot contains only the six allowed aggregate views: top pages,
referrers, device mix, AI crawlers, crawled paths, and robots violations.
Missing dashboard evidence remains `NA`. Ingestion is hash-idempotent and every
changed snapshot creates append-only versioned evidence. A completed publishing
review receives a new version rather than overwriting its earlier scorecard.

## Verification

`pnpm run release:check` verifies the beacon, CSP endpoints, disabled invocation
logs, absence of visitor-identifier collection code, the production build, SEO,
robots.txt, sitemap, and structured data. Public release verification must also
confirm:

- A normal browser receives exactly one Cloudflare beacon on eligible pages
  and none in the arcade.
- A normal page visit sends a same-origin RUM POST and receives HTTP 204.
  For aggregate counts, verify the separate Cloudflare Web Analytics view.
- `/robots.txt` returns 200 with the declared content signals.
- Cloudflare AI Crawl Control exposes crawler and path metrics plus robots
  health/violations.
- Web Analytics begins receiving prospective visits; historical data is not
  backfilled.
