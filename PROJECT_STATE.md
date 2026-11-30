# iamrobin.ai — current website checkpoint

## Workflow story — approved publication, 30 November 2026

Latest refinement: Robin requested an actual flowchart in place of the two text
rows. The local preview now uses a linked, responsive SVG with process boxes,
arrows, the research return loop and an Open Council meeting point. No new
script dependency or change to content/workflows. Robin reviewed the refined
flowchart and explicitly approved the page and homepage footer for publication.

Robin requested a story-mode Workflow webpage, one or two illustrations, links
to the automated areas, direct PDF discovery and a tiny homepage footer link.
The local branch `codex/workflow-story-20261130` starts at current protected
main `c316415efd47937170fc89967ee5ca7916debff0`. Approved preview source is
`ef4ff356ad0972d54ce86810ea121ca4e4d8ce36`; release uses the existing protected
PR/verify/main/Workers Builds gates and live page/link verification.

One original illustration and a static linked map introduce six chapters.
The PDF shelf derives from existing English Special/story records; no PDF,
article, experiment or scheduler is changed. Workflow appears beside GitHub
and LinkedIn on all four home editions. The new route is registered in the
existing sitemap, SEO count/indexing and machine-readable guide.

Native Claude connectivity is verified: the owner completed sign-in, preflight
passed, and an actual text-only response returned `claude-opus-5-5`. The original
limited outline review is private. This does not certify a completed research
job or replace scientific protocol/results/page review.

Next: complete the approved protected release and verify exact live bytes,
diagram links, all four homepage footers and published PDFs. Preserve existing
content, automations, current main additions, unrelated files and private previews.

## Automation map and Research handoff — 30 November 2026

Owner requested a full website automation map and a backend Claude Opus 5.5
handoff after each newly verified weekly playable experiment. The diagram and
schedule inventory live in [AUTOMATION_MAP.md](docs/AUTOMATION_MAP.md), linked
from README. Existing daily/M/W/F/game/Council cadences and historical COMPLETE
jobs remain unchanged; no scheduler was added and Diary remains paused.

New source-bound research jobs use the existing worker and a subscription-only,
text-only Claude review adapter. Protocol agreement, frozen evidence, the
programme's USD 40 stop line, genuine model-bound reviews, connected learning
paths and protected public release proof are completion gates. No solo fallback
can impersonate Claude. Native provider connectivity has since passed the
text-only Opus 5.5 check; an end-to-end new Research job remains UNKNOWN until
its real scientific and publication gates pass. Account/session diagnostics remain private. Offline tests cover
failure/retry/receipt boundaries; they do not certify model participation.

The approved 2026-11-30.1 layout is already live through merged PR #366,
`0c37113a6b2f8828d2cd2df003f2ac6d0a8b5da0`, with successful protected checks,
Workers Build and live readback. This follow-up changes documentation and the
prospective research handoff, preserving all current public page content.

## Last published page revision

2026-11-30.1, `codex/navigation-calendar-20261127`: shared headings for all eight
doors, clearer Identity/About roles, editorial calendars together in Ouroboros,
and the original Books/Portfolio interfaces in Binary. Meaning retains Diary
and Bran Lab. See [version history](docs/WEBSITE_VERSIONS.md).

## Authority and status

Robin reviewed and explicitly approved the refined 2026-11-30.1 version for
publication on 30 November. PR #366 merged; required checks, Workers Build,
iPhone-size navigation, live pages and link verification passed. Article sources, canonical routes and weekly publishing workflows remain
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


## Proposed flagship SEO revision — 2026-11-30

Branch `codex/seo-flagship-links` adds question-led flagship links on Intelligence
and conditional Related work navigation outside Ouroboros article bodies. Only
explicit infrastructure/data-center or multi-agent/swarm topics match; broad AI
labels do not. Both flagships now link to About; the existing shared footer
already supplies LinkedIn/GitHub contact routes. Homepage skipped because no
existing slot fits without changing approved copy/layout; built HTML is identical.

Local dist audit (1,764 sitemap pages): AIDC 101 inbound pages 3 → 541;
Swarm Lab 25 → 51. Sitemap dates reuse the rendered collection updated/date
metadata (action flows use their source updated/date); three reviewed static
hub dates are fixed at 2026-11-30. Lastmod present on 1,697 URLs, 103 distinct
dates; remaining URLs omit it. No build-time stamping. llms.txt flagship questions
are generated from robot-welcome.json. Reproduce counts with
`python3 scripts/audit-flagship-links.py output/seo-flagship/audit.json` after build.

Full `release:check` passed locally. New topic/date regression tests pass;
desktop 1440px and phone 390px render checks show no horizontal overflow.
Visible additions are the quiet hub links, contextual post-article links and
About links. No article sources changed. Local evidence is in ignored
`output/seo-flagship/` in this clone. Merge/deploy expressly held by delegation;
Claude owns independent exact-head review and release. No accounts, Cloudflare,
DNS, IndexNow, or external distribution actions.


## Flagship SEO review follow-up — 2026-11-30

Claude's findings 1 and 2 on PR #381 are addressed on the same branch.
Related-work matching now accepts only the edition's title and section headlines
(or structured action titles), excluding all tags, keywords and central-judgment
prose. Numbered signal categories are stripped and bare AI-infrastructure terms
no longer match. Heading and both link labels are authored in en/zh-Hans/zh-Hant/ja;
the component receives the publication's language.

Revised local audit: 1,764 sitemap pages, AIDC 101 inbound 66 (was 541),
Swarm Lab inbound 50 (was 51). The November 28 briefing and action flow no
longer receive contextual links. The audit now reports every English contextual
source URL and its matching rendered headline using the production matcher:
`python3 scripts/audit-flagship-links.py output/seo-flagship/review-audit-final.json`.
There are 16 English AIDC contextual source pages and 11 English Swarm pages.
Other existing editorial/hub links remain outside this conditional matcher.

Topic, boilerplate-exclusion and four-language regressions pass. Full release
validation and hosted exact-head verify are recorded in the external task results
handoff. No content sources, sitemap-date logic, homepage, llms entries, hub links
or styling changed in this follow-up. Merge/deploy remain expressly held;
Claude owns independent review and subsequent release authority.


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

## Proposed IndexNow notification support — 2026-11-30

Branch `codex/seo-indexnow` adds a public 32-hex ownership key, plain-text Worker
serving, built-key SEO verification, and a dependency-free opt-in submission CLI.
See [INDEXNOW.md](docs/INDEXNOW.md) for the post-release routine. Eight offline
tests cover sitemap selection, explicit submission gates, key verification,
10,000-URL batching, 200/202 acceptance, bounded retries and receipt preservation.
The initial live `--all --dry-run` selected 1,764 canonical URLs; the undeployed
key returned HTTP 404 as expected. `--since 2026-11-30 --dry-run` selected
zero URLs with qualifying live lastmod values; this does not establish that no
pages changed. No notification was sent. Missing lastmod
values remain excluded from date selection. Operational receipts are ignored
under `output/indexnow/` in the task clone.

Full local `npx -y pnpm@11.19.0 run release:check` passed on 30 November,
including the new offline tests and built-key Worker checks.

Robin's delegated scope ends at a pushed PR and results report: do not merge,
deploy or submit. Claude owns independent review and subsequent release closure.
Preserve the parallel flagship-link, sitemap-lastmod and llms.txt work.
