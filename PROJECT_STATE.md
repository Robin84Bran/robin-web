# iamrobin.ai — current website checkpoint

## Latest proposed revision

2026-11-30.1, `codex/navigation-calendar-20261127`: shared headings for all eight
doors, clearer Identity/About roles, editorial calendars together in Ouroboros,
and the original Books/Portfolio interfaces in Binary. Meaning retains Diary
and Bran Lab. See [version history](docs/WEBSITE_VERSIONS.md).

## Authority and status

Robin reviewed and explicitly approved the refined 2026-11-30.1 version for
publication on 30 November. Release now proceeds through the existing protected
gates, including iPhone navigation, live pages and link verification. Article sources, canonical routes and weekly publishing workflows remain
unchanged. Original Books and Portfolio routes remain available.

Current published content is integrated from
`e3d39deb19b2445fd95b81f9cdf7f7242629735c`. Earlier previews remain in Git history.

## Verification and continuation

All eight headings match in font, size, spacing, weight and exact position at
desktop/tablet/phone sizes. The original biography editions and Books/Portfolio
interfaces are preserved. The unified calendar retains every previous archive
entry. Legacy room/category links and interactive controls pass browser checks.
The full local release suite and production dependency audit passed; the final
article return-navigation adjustment is checked by build and SEO readback. Follow exact-head verify, protected PR/main,
Workers Builds and committed live-byte checks. Preserve unrelated ingress work.


## Proposed SEO metadata revision — 2026-11-30

Branch `codex/seo-daily-descriptions` derives daily briefing/action descriptions
from each edition's date and first two headlines at build time, shares them
across meta/social/Article JSON-LD, disambiguates Chinese metadata titles and
uses the flow date for action-flow metadata titles. Legacy diary language is
inferred from visible text; published source files remain untouched.

Local sitemap audit: 1,764 URLs; excess duplicate descriptions 388 → 0,
duplicate titles 10 → 0, diary `lang="und"` 8 → 0. All 824 briefing/action
editions meet language-specific description limits and meta/OG/schema parity.
The same duplicate reductions hold on the 1,756 URLs in Claude's live baseline.
Required install/build/SEO/privacy/robots checks pass; build includes metadata
regressions. Evidence: ignored `output/seo/` in this task clone; reproducible
with `python3 scripts/audit-seo-metadata.py --output output/seo/audit.json --check`.

Review handoff only: Robin's delegated task explicitly prohibits merge and
deploy. Claude owns independent review and the later authorized release path.
No production, Cloudflare, DNS, search-console or external distribution changes.
