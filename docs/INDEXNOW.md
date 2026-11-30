# IndexNow release notification

After a release has passed the existing deployment gates and live readback,
notify IndexNow of pages modified since the release date (inclusive, UTC):

```sh
node scripts/indexnow-submit.mjs --since 2026-11-30 --dry-run --receipt output/indexnow/preview-20261130.json
node scripts/indexnow-submit.mjs --since 2026-11-30 --submit --receipt output/indexnow/submitted-20261130.json
```

Replace the date with the release date and use a fresh receipt filename each
run. Receipt paths are created exclusively before network activity; existing
receipts are preserved. There is no scheduler or daemon. A receipt means
notified only when its status is `ACCEPTED`; it never proves indexing. A 202
response means the request was received and key validation may still be pending.
Read each batch's HTTP status and attempts, especially after a partial failure.
`UNKNOWN`, an error, `NO_URLS`, or `DRY_RUN` does not establish notification.

The script reads the live sitemap index and its child sitemaps, filters to
`https://iamrobin.ai`, deduplicates URLs, and sends at most 10,000 per POST.
Missing/invalid lastmod values are excluded by `--since`. A date-only threshold
starts at midnight UTC; sitemap timestamps are compared as instants. If a page
has no lastmod, use an explicit URL after checking its live release:

```sh
node scripts/indexnow-submit.mjs --urls https://iamrobin.ai/about/ https://iamrobin.ai/research/ --dry-run
```

`--urls` accepts space-separated or comma-separated URLs, can be repeated, and
can include removed URLs absent from the sitemap. Exactly one selection mode
is required: `--since YYYY-MM-DD`, `--urls ...`, or `--all`. Use `--all` only for
a one-time initial notification after a verified live release. Submission always
requires `--submit --receipt PATH`; otherwise the script defaults to dry-run.
`--dry-run` and `--submit` cannot be combined.

The 32-hex public ownership key is defined in `scripts/indexnow-submit.mjs`
and stored verbatim in `public/<key>.txt`. It is public by design. The live
file must return HTTP 200, text/plain, and exactly the key before any submission.
Dry-run checks it too, but warns and continues if it is not deployed yet.
Requests time out after 30 seconds; POSTs retry 429/5xx at most twice with
one-second then two-second backoff. Other failures abort. Receipts record time,
selection count, first/last URL and per-batch status; failure receipts retain
attempt evidence. Keep operational receipts in ignored `output/indexnow/`.

`pnpm run verify:seo` runs offline IndexNow tests first and checks the built key
bytes and Worker response. The release suite includes this check. No tests make
network requests or submit notifications.

Protocol: [IndexNow documentation](https://www.indexnow.org/documentation).
