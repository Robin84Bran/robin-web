# Website version history

Keep this tracker append-only. Every future website upgrade adds a dated version
record here in the same source branch: what changed, the baseline or parent,
review/approval status, pull request, and verified deployment receipt when released.
Keep reviewed source and this record in the local RobinOS2 website worktree and
on the existing GitHub repository. Preserve Git history and earlier records.
A preview record establishes a reviewable revision; a release record establishes
only the production state supported by its actual receipts.

## 2026-11-27.1 — Homepage narrative and discovery (preview)

- Status: **PREVIEW — awaiting Robin's review; production deployment held**.
- Branch: `codex/homepage-20261127`.
- Baseline main commit: `70747c319a8e800b4e30f954ac8c7f561738c901`.
- GitHub profile: `https://github.com/robin84bran`; shared profile references agree.
- Move the existing “Read About Robin” link into the opening name/portrait section.
- Replace Now with Robin's supplied English and Simplified Chinese editions;
  retain the Chinese literary title and closing emphasis, and provide a faithful
  Traditional Chinese rendering through the existing owner-copy language layer.
- Keep the existing Past section, eight doors, portrait, motion, routes and
  automatic Japanese display-translation behavior.
- Formatting repairs: normalize pasted spacing, decode HTML paste artifacts,
  repair `https:/www.isuntv.com` to `https://www.isuntv.com`.
- Let the longer Now story use a readable column below the existing illustration.
- Previous source remains recoverable from the baseline and the commits below.
- Production approval, merge, Workers Build and live receipt: **pending**.

## Earlier homepage revisions — imported from existing Git history

These entries record existing source history, rather than new release claims.
Their full immutable revisions remain in Git locally and on GitHub. The rest of
the website's historical upgrades remain in the repository's existing commit
history and the original README sections; this tracker preserves both.

| Date | Source revision | Existing change |
| --- | --- | --- |
| 2026-11-11 | [0084555](https://github.com/Robin84Bran/robin-web/commit/0084555b3609b9b002a04cd499f362def4b85771) | Build private Intelligence library and connected Research programme |
| 2026-09-30 | [dfa4b5d](https://github.com/Robin84Bran/robin-web/commit/dfa4b5dacf301c13e3b751eda1aa4489d602a4ab) | Publish owner-approved Chinese homepage copy with same-page language support |
| 2026-09-25 | [6fdafe3](https://github.com/Robin84Bran/robin-web/commit/6fdafe3027a037522c5f108e714c351d883a66fc) | Refine homepage Now copy and add five-paragraph Past (#51) |
| 2026-09-24 | [13257cf](https://github.com/Robin84Bran/robin-web/commit/13257cf30a7eff3395540d1fa6164bfd8b8bd1c2) | Refresh homepage around entrepreneurship and current iSunTV work (#38) |
| 2026-08-30 | [bee6833](https://github.com/Robin84Bran/robin-web/commit/bee6833e7dda8f2aebb11ca032f03a2fc7b8a498) | Refine homepage Ouroboros portrait dial |
| 2026-08-30 | [3c6d70f](https://github.com/Robin84Bran/robin-web/commit/3c6d70fe2c8fcc3531b3286ba75a465570681a5b) | Refine English mobile homepage identity spacing |
| 2026-08-29 | [f604775](https://github.com/Robin84Bran/robin-web/commit/f604775dc8feeb59fd002414d7daaa30c7bedb89) | Refine English mobile homepage composition |
| 2026-08-29 | [dcebff6](https://github.com/Robin84Bran/robin-web/commit/dcebff698ec32cf9b1b176ac8409f52b713427f5) | Publish multilingual Network and finish SEO cleanup |
| 2026-08-28 | [d3fbca6](https://github.com/Robin84Bran/robin-web/commit/d3fbca68fbfd3cfa203d8cbdd2440bb872ef7356) | Refine identity loop and sakura motion |
| 2026-08-28 | [34beefc](https://github.com/Robin84Bran/robin-web/commit/34beefc8ebea775829868e5b700893e11294b939) | Refine identity portrait and Ouroboros journey |
| 2026-08-28 | [43e00f4](https://github.com/Robin84Bran/robin-web/commit/43e00f488013401d5e3581776e2b19902e035ae5) | Restore multilingual identity and SEO |
| 2026-08-24 | [e1bc3e8](https://github.com/Robin84Bran/robin-web/commit/e1bc3e8403e3799580b0a2a4bfc66cc67ff4f04c) | Organize Binary Blog lanes and automate pipeline visibility |
| 2026-08-22 | [6ff1496](https://github.com/Robin84Bran/robin-web/commit/6ff1496c6c5d160f7f454734d9a38bdcdb5ca523) | Add Meaning diary intake surface and mobile polish |
| 2026-08-22 | [7ae923d](https://github.com/Robin84Bran/robin-web/commit/7ae923d16b6ea9c074242db64746fa6ff197f868) | Publish Aug 22 Ouroboros and authored blog editions |
| 2026-08-21 | [a79831c](https://github.com/Robin84Bran/robin-web/commit/a79831c85069c9bf1cc916c912116323d929fdd3) | Make Portfolio orbits vertical on mobile |
| 2026-08-21 | [b532d17](https://github.com/Robin84Bran/robin-web/commit/b532d1726326ed768145ba2f99cd7f3d6f837294) | Add Ouroboros daily action flows |
| 2026-08-21 | [7b20e6e](https://github.com/Robin84Bran/robin-web/commit/7b20e6e5e3fe9eb79cb5782c0e482bc3d859e79b) | Refine Ouroboros archive and publisher typography |
| 2026-08-20 | [cf237f7](https://github.com/Robin84Bran/robin-web/commit/cf237f7ff57de5e9f423b3299ff4bbfc2d577a2a) | Release iamrobin.ai Website v2 |


## 2026-11-27.2 — Approved regular-weight homepage and Japanese edition

- Owner approved the preview and requested production deployment on November 27.
- Prior preview source: `1c79d921cad8da37ab255bf8b05cac0780d80c14` (record .1 retained).
- PR: https://github.com/Robin84Bran/robin-web/pull/365.
- All homepage text uses regular weight in English, both Chinese editions and Japanese;
  destination links remain links. Earlier Now emphasis tags are removed.
- Japanese Now uses Robin's supplied seven-paragraph text, including its full ending.
  Remove only the pasted bold markers around たい and normalize pasted spacing.
- The Japanese native homepage uses the shared layout and owner-copy language packet;
  the globe preserves the supplied text during same-page language changes.
- English and Chinese narrative wording remains the approved version.
- Existing public routes, weekly experiments and Open Council workflows stay intact.
- Production release follows required verify, protected merge, Workers Builds and
  exact live-source checks. The verified release event is recorded separately.


## 2026-11-27.3 — Eight doors and editorial calendars (private preview)

- Status: **PREVIEW — production deployment held for Robin's review**.
- Branch: `codex/navigation-calendar-20261127`.
- Baseline: `71473e79e884f097eaf2acc5e8a3ba069b83f596` (homepage .2).
- Primary navigation becomes Home · I A M R O B I N, with accessible full door names.
- Meaning gains 03 Books and 04 Portfolio using the original components, copy,
  images and interactions; original `/books/` and `/portfolio/` routes remain.
- Official TideiSun and iSunTV profile links are limited to About and Identity.
- All four homepage editions link consciousness to Intelligence and include the
  media, news, dive and mall destinations; regular typography is preserved.
- Binary and Ouroboros use a shared, dependency-free month calendar with category
  filters, a selected-day reading list and a complete static archive. Future
  Binary pipeline items remain separate and folded. Binary closes with 04 Play.
- Existing publication sources, article routes, weekly workflows and approvals
  are unchanged. New editions populate the calendars from existing collections.
- Historical source remains recoverable from the baseline and earlier commits.
- Production approval, protected merge, Workers Build and live verification:
  **pending; no deployment performed for this preview**.
## 2026-11-28 — BTC Cycle Hypothesis

- Owner approved the revised private preview for publication on November 28.
- Baseline: `e1e91297bec50d0c53e4905cac554bda2e81eb6d`.
- Adds the study to Asymmetry → Crypto immediately after BTC Probability Atlas.
- Preserves the approved article, original reproduced figures, calculator and
  published references. Private working documents are not included.
- Production release follows the protected merge and Workers Builds pipeline.


## 2026-11-30.1 — One door heading, clearer rooms (private preview)

- Status: **PRIVATE PREVIEW — awaiting review of these refinements**.
- Robin approved the November 27 preview's visual direction, then requested
  uniform headings, clearer Identity/About roles and a revised room arrangement.
- All eight door landing pages share `DoorHeading`: the same serif face, title
  size/weight/spacing, top offset, numbered marker and faded door letter.
- Identity remains the illustrated introduction; About retains the full biography.
  Reciprocal reading links, separate canonicals and shared Person schema identity
  clarify the relationship. All existing biography editions remain intact.
- Ouroboros unifies the daily publications and Build/Invest/Joy stories in one
  calendar; The Second Hand closes this editorial room. Existing article URLs,
  source collections, generation logic, approvals and weekly workflows remain.
- Binary houses the original Books and Portfolio components. Meaning retains
  Diary and Bran Lab. The original `/books/` and `/portfolio/` rooms remain.
- Legacy editorial fragment links and previous Meaning collection links continue
  to reach their intended content. The machine-readable site guide follows the
  same room map.
- Current published content through `e3d39deb19b2445fd95b81f9cdf7f7242629735c`
  is integrated. Prior preview revisions remain recoverable in Git and in the
  private review archive. Production deployment remains held.


### Owner approval — 30 November 2026

Robin reviewed and approved version 2026-11-30.1 for publication, including the
shared eight-door headings and revised room arrangement. Reviewed source:
`0cc5b7ed6518931ad6b00e9d6aef0096c5edea75`. The release preserves all content,
article URLs and publishing workflows. Final checks include typical iPhone
navigation widths, protected GitHub verify, Workers Builds and live page/link
readback. This approval authorizes the release; actual deployment evidence is
recorded separately after verification.

### Verified publication — 30 November 2026

PR #366 merged as `0c37113a6b2f8828d2cd2df003f2ac6d0a8b5da0`.
Required verify and Workers Build `98a89310-6177-4e96-921e-753e8d5dbfab`
passed. Live verification matched 531 pages/linked files and 61 fragments;
39 mobile page/viewport checks at 375/390/430 px and 52 live functional
assertions passed. All 400 earlier archive entries remain in the combined
413-entry calendar. The private receipt and merged PR retain exact evidence.

## 2026-11-30.2 — Automation map and Claude-led Research handoff

Owner requested a complete workflow drawing and a backend Claude Opus 5.5
handoff after each newly verified weekly experiment. README now links the
dated schedule inventory, Mermaid map and explicit paused/missing triggers.
The existing research job gains genuine agenda/protocol/results/page reviews,
subscription preflight, model pinning, bounded rounds, ambiguity protection,
the existing USD 40 study stop line and verified learning-path/public-release
completion gates. Historical COMPLETE jobs, source evidence and all existing
cadences remain unchanged. No new scheduler or public page design.

Offline tests and protected checks verify the implementation; they do not
establish live Claude participation or completion of an empirical study.
Actual runtime authentication, generation and final receipts remain separate.

## 2026-11-30.3 — The Workflow story (private preview)

- Status: **OWNER APPROVED — protected publication in progress.**
- Source baseline: `c316415efd47937170fc89967ee5ca7916debff0`.
- New `/workflow/` story: one original watercolor illustration, two linked
  workflow paths, six chapters, the operating rhythms and a source-driven PDF
  shelf. Existing published PDF assets and article bodies remain intact.
- A quiet Workflow footer link joins GitHub and LinkedIn on all four homepage
  editions; the eight-door navigation and existing footer links are preserved.
- Register the single new route in the existing sitemap, SEO and machine-readable
  site guide. Preserve the exact route-count and indexing checks.
- Native Claude Code sign-in and an actual `claude-opus-5-5` text-only connection
  review were verified. This establishes model connectivity; a completed new
  scientific research loop remains a separate evidence milestone.
- Preview and test receipts remain in the private review workspace. Publication
  still requires owner approval, protected verify/main, Workers Builds and live checks.

### Flowchart refinement — 30 November 2026, private

At Robin's request, replace the two text rows with an actual linked SVG flowchart:
process boxes, connecting arrows, a research feedback loop and dotted idea
connections into Open Council. Desktop and phone layouts preserve the same
relationships. The story, links, PDFs, footer and workflows remain unchanged.

### Publication approval — 30 November 2026

Robin reviewed the actual flowchart and approved publishing the Workflow page
and homepage footer link. Approved source: `ef4ff356ad0972d54ce86810ea121ca4e4d8ce36`.
Release must preserve all existing content and automations, pass protected
verification, and verify live pages, links, PDFs and phone layouts. Actual
postdeployment evidence is recorded in the merged PR and private release receipt.

## 2026-12-02.1 — U.S.–Asia supply-chain workbench

- Robin explicitly approved deployment on December 2, following private review.
- Parent website revision: `e930ac0c6b9144615511e91426193c9e95b44623`.
- Branch: `codex/supply-chain-asia-release-20261202`.
- 323 nodes, 282 capability records, 13 separately modeled capital/project records.
- Combined geography, capability colors, selected matrices, documented-coverage
  portraits, shock scenarios, candidate substitutes, bridge ledger and walkthrough.
- Frozen research data unchanged. Preserve both August and December historical
  editions, including the newer policy note. Archive metadata is adjusted only
  in build output; source content remains byte-identical.
- No private review or local research snapshots published. Current public guide
  makes cutoff dates, historical video, incomplete coverage and financial limits explicit.
- Local browser regression: 112 checks, desktop/mobile, light/dark, all 323 diagrams.
- Reviewed source validation: 2,194 checks. Public data/archive hash regression added.
- Final PR/build/live status is recorded in the release PR and private receipt;
  this entry does not itself establish deployment.

### Public mobile integration follow-up

After PR #393 merged, the final phone screenshot exposed overlap between the
site-wide language control and the map's dated eyebrow. Reserve 3rem on phones
in the expansion-only stylesheet. No research, graph, archived assets or desktop
layout changes. This is release integration, not another research increment.


## 2026-12-02 — A Seat for Warren, approved multilingual Diary

- Owner approved the private draft and explicitly requested publication with two
  sentence edits, the original PAIC note as a closing executive summary, Gemini’s
  supplied Simplified Chinese, and a reviewed Traditional Chinese rendering.
- Retain the eleven credited portraits, original illustration, 2026 timeline,
  closing source notes and portrait licenses. English is the canonical edition;
  the three pages carry reciprocal language navigation and metadata.
- Scope the gallery and timeline styling to this entry. Preserve other Diary
  texts, existing content, publication workflows and production settings.
- Diary automation remains PAUSED. Private dialogue and source archives stay out
  of the public repository. Reviewed article and artwork hashes are recorded in
  `docs/releases/diary-warren-20261202.json`.
- Full local release checks, dependency audit, AIDC tests and desktop/phone checks
  passed. Protected PR, deployment and live verification follow; this entry does
  not claim production completion before those receipts.

- Protected release PR: https://github.com/Robin84Bran/robin-web/pull/400.


## 2026-12-02 — Knowledge Sphere homepage (private preview)

- Teddy’s documentation-only design handoff, PR #405, is merged. Baseline:
  `5d1c5ede3b706d438054f816f5235c84ce570f2d`.
- Working implementation: `codex/knowledge-sphere-20261202`. Status:
  **PRIVATE PREVIEW — new homepage deployment awaits Robin’s approval**.
- Add a true spherical-coordinate/perspective site map in the second homepage
  section, with native Canvas drawing, readable DOM labels, domain filters,
  local search, selection/open links, drag/touch, zoom, reset and pause/resume.
- Generate a bounded, public-only graph from existing registries and published
  metadata. Validate targets, fragments, privacy, deterministic structure and
  actual study-to-playable mappings during existing builds. No new scheduler.
- Preserve the hero, eight doors, canonical routes, original Now/Past markup,
  and all supplied language copy. Keep the full story in a native expandable
  section below the map. Existing language-control service remains unchanged.
- Added JS measured about 7.5 KB gzip, with no new runtime dependency. Browser
  checks passed at five widths, all four locales, touch/keyboard navigation,
  reduced motion, no JavaScript/Canvas and blocked WebGL. Local measured CLS: 0.
- No publication workflow cadence, workflow YAML, dependency version, account,
  production setting or artifact archive is changed. See `KNOWLEDGE_SPHERE.md`.
- Production homepage replacement, implementation merge, deployment and live
  verification remain gated on owner preview approval.

- Implementation preview PR: https://github.com/Robin84Bran/robin-web/pull/406
  (draft, held for owner approval).

## 2026-12-02 — Sphere-first night homepage and shared Day/Night (revised private preview)

- Robin requested one dark opening scene: name and original watch portrait above
  the sphere. Replace the large eight-door garden with the interactive atlas;
  retain the original narrative, all supplied language copy and canonical routes.
- Add the specified Diary and Bran Lab branches, Honest Agent / Signal or Silence /
  Portable Self studies, Bitcoin Cycle Hypothesis and Black Friday Selloff. The
  default suggested study is The Honest Agent. Keep dynamic weekly windows bounded.
- Add one self-hosted Day/Night control beside Language, including standalone
  tools and future pages through the existing build. Default Night on homepage
  and Asymmetry; preserve all other native page designs unless a reader chooses.
  Persist explicit preferences locally; preserve scientific media and game logic.
- Keep all publication workflows and existing source material. The SEO language
  check now reads the actual html lang attribute with additional root attributes
  present; it still requires the exact locale. No check is skipped or disabled.
- Status: **PRIVATE PREVIEW in PR #406; revised homepage deployment awaits approval.**

## 2026-12-03 — Owner-approved Knowledge Sphere release

- Robin approved the revised sphere-first homepage and universal Day/Night for
  publication through PR #406 and the existing protected release route.
- About keeps its original Day design. In Night, its decorative living-thread
  illustration blends into the dark ground instead of retaining a paper rectangle.
  This scoped art treatment leaves biography copy, portraits and scientific media
  unchanged; the original illustration bytes are preserved.
- Preserve all content and publication workflows. Verify live homepage, its links,
  and Day/Night on desktop and iPhone after the Workers Build completes.

## 2026-12-03 — Human-first discovery writing

- Robin made inspiring, positive, sharp and elegant storytelling the shared
  public voice across the website and future publishing workflows. Explain
  uncertainty when it matters; keep technical status labels in internal records.
- Wire the guidance into new dated weekly authoring jobs, Research page reviews,
  Special prompts and the canonical private native writing runner. Preserve old
  prompt hashes, model roles, results, protocols and publication/scheduling gates.
- Action Flow headings use everyday language in all four editions; original
  article bodies, structured outcomes and historical source evidence remain.
- Document the sphere's actual automatic windows and its study-linked game
  selection. Its curation and code are unchanged by this writing update.

## 2026-12-03 — Playable experiments join the Sphere immediately

- The latest three weekly games now appear from the existing programme and Kid
  catalogues as soon as their playable release is built. Research readiness no
  longer controls game discovery; drafts and unreleased play mappings remain excluded.
- Published research adds its recorded study/game connection automatically on
  the normal publication build. The connection leads "Keep exploring" in both
  directions, with a visible paired link on phones. Protocols never become empirical-study links.
- Preserve the current design, pinned destinations, bounded map, complete
  libraries and publication/research workflows. No new scheduler or dependency.

## 2026-12-03.3 — Open Council: When a Brief Becomes a Device

- Scheduled weekly council, using November's Anthropic/Diode prototype report.
- Original Codex opening and four motions; ChatGPT, Claude, Gemini and Grok seats
  remain open because supported browser access failed after checks and retry.
  No provider participation or Robin choices invented.
- Reuses the existing local-only reply controls and accessible council format.
- Registers the seventh council in the Intelligence library; the Knowledge Sphere
  discovers it through the existing programme catalogue during the normal build.
- Prior councils, games, studies, schedules and publication workflows preserved.
- Protected release and exact live proof recorded privately under the dated council
  review folder; this source checkpoint does not itself claim deployment.

## 2026-12-06 — W49 evidence game and learning path

- Adds One Strong Clue or Many?, a seeded playable world about source quality,
  independent clues and the threshold for challenging an expert.
- Preserves the original 2,048 matched worlds /8,192 outcomes and source package;
  a verified empirical study remains upcoming.
- Ships a matching Kid chapter and both hub links through the existing shared
  catalogues. Normal builds add the playable game to the Knowledge Sphere.
- The existing source-bound Research handoff follows verified game completion;
  weekly cadence, Claude leadership, budgets, protocols and release gates stay.
- Earlier content and source files remain intact. Private source/release proof
  stays in the existing W49 job runtime; deployment is claimed only after live
  verification through the protected publication workflow.

## 2026-12-06.1 — Teddy editorial correction and authority

Owner authorized completion and deployment of Teddy PR #427. All four approved
Action Item bodies remain byte-for-byte unchanged from revision 239ff15; Signal 5
and Action Flow use the restored public hypothesis history. Updated hero/OG art
is a symbolic paper-and-gold illustration with no embedded claims or labels.

Teddy Chat owns new Action Item and Special prose; Codex retains independent
facts, translation fidelity, implementation and protected releases. Original-hash
and separate-review checks reject rewrites, changed facts, missing translation
reviews and native-model substitution. Existing schedules and completed editions
are preserved. Automatic Chat invocation remains unverified; a genuine Teddy
manuscript PR is the supported working handoff. Private source and deployment
receipts remain outside public Git. Release requires exact-head verify, protected
main, Workers Builds and matching live four-language pages/assets.

## 2026-12-07.1 — Teddy Stretch and GameStop editions

Owner authorized PR428/429 releases, preserving approved prose. PR428's four
manuscript bodies are unchanged and its protected release/live verification completed.
Correction metadata records December7, preserving original publication dates.
PR429 adds complete faithful Chinese/Japanese editions, new text-free artwork,
localized diagrams outside the unchanged English manuscript and a small gross
short-position illustration. Selected closes versus intraday high remain explicit;
the conceptual flywheel is distinct from a calibrated pricing model. Signal5
reading references match the new title; existing source/eight-slot order remains.

A real Teddy Chat send/read round trip now works in the app. The current contract
uses direct Chat, Safari, then the authorized chat-latest API fallback, preserving
actual provider identity and immutable originals. API provenance tests use
explicit fixtures; no real API response or inherited Chat memory is claimed.
Existing schedules, protected verify/main/Workers Builds and live-byte gates stay.

## 2026-12-07.2 — GameStop diagram contrast

The final phone screenshot exposed an undefined background color in the new
flywheel nodes. Reuse the existing Day/Night surface token so labels remain
readable in both modes. Article manuscripts, translations and workflows stay
unchanged. This correction follows the same protected checks and release route.

## 2026-12-07.3 — Knowledge Sphere door links

The eight doors beside the sphere open their section pages in new tabs. The
original tab still focuses the selected part of the map, and All eight doors
returns to the full map.

## 2026-12-07.4 — Knowledge Sphere exploration links

Open this page and Keep exploring open their destinations in new tabs, so
readers can keep their place in the sphere.

## 2026-12-10 — Open Council on visual evidence

Add *What the Summary Left Out* to Intelligence. The discussion uses
Google DeepMind’s November evaluation to ask what a summary can lose
and what evidence should travel with decisions. Four motions and the
local reply composer are open. This round begins with a Codex opening.

## 2026-12-13 — Bran Lab and Egg Empire home-screen icons

Add a neon orbital flask for Bran Lab and an amethyst-and-gold egg for Egg
Empire. Each original route has its own Apple Touch Icon, PNG favicon and
manifest. The manifests request browser launch so existing browser saves stay
in their original storage context. On iPadOS with an Open as Web App option,
leave it off when adding a shortcut to play from Safari's existing save.

Baseline `601549ef56c9b99d0230b2159da315a242592520`. The two pages only
change in their HTML heads. Release through protected main and Workers Builds.

## 2026-12-14 — Visible Prey

Eight dollars separate the two prices that open [Visible Prey](https://iamrobin.ai/asymmetry/visible_prey/).
Robin Xie and her AI collaborator Teddy Turing follow the question those prices
raised through seventeen stories. Open Asymmetry → Seed for the English,
Simplified Chinese and Japanese editions, the illustrated index, interactive
experiments and three downloadable EPUBs.

Robin requested publication. The release branch is `codex/visible-prey` from
`1c567965070e9cd3c7946c4717d799b36a9619b0`. The [release review #511](https://github.com/Robin84Bran/robin-web/pull/511)
tracks the protected check and the production readback after Workers Builds.

## 2026-12-15 — Visible Prey, the illustrated edition

A scientist, a capitalist and a crocodile watch the same price fall. They
live in the same head. Robin Xie opens [Visible Prey](https://iamrobin.ai/asymmetry/visible_prey/00/)
with the bloody moon. Teddy Turing follows the trail to two coats with
identical tickets in [DJT BTC Collateral Watch](https://iamrobin.ai/asymmetry/visible_prey/18/).
The case stays open.

The three languages share 40 new scenes, 61 people, 108 drawings and
charts, 28 interactive models and three reflowable EPUBs. Look beneath the
portraits for illustration labels and at each episode’s end for credits.

Robin requested this edition. The protected release branch is
`codex/visible-prey-illustrated`, based on
`654d098810bd2befebda390c14e9886b74941d1e`. The [release review #516](https://github.com/Robin84Bran/robin-web/pull/516)
tracks verification and production readback after Workers Builds.

## 2026-12-17 — Visible Prey, the half cent

How much would you put at risk to get back half a cent? In the revised
[Chinese prologue](https://iamrobin.ai/asymmetry/visible_prey/zh-hans/00/),
Robin Xie opens a piece she wrote in February 2022 and discovers who
needed to read the last few lines. Teddy Turing saves a chair for Baron
Rothschild, then goes looking for the source of a famous saying.

All three readings trace the idea back to Robin’s 2021 chart. In the
Chinese edition, a rabbit walks onto a stage under a red moon. Keep an
eye on the boxes when the curtain falls. You can change the type size
and stay with the paragraph you were reading.

Robin requested this revision. The local reading proof on
`codex/visible-prey-zh17-prologue` starts from
`1115d5687b3e798ca512e1a0e6b1f328f57535cf`. Website review and
publication remain pending.

Robin has since approved all three languages and the new Chinese artwork.
The release includes the main branch through
`f4e1c9d8c1563c007c46a42e678892b5df683dc7`. [Review #531](https://github.com/Robin84Bran/robin-web/pull/531)
tracks the published revision, protected checks, Workers Build and the
live reading and download checks.

## 2026-12-17 · Open Council · Four Empty Chairs

In [Four Empty Chairs](/intelligence/council/four-empty-chairs/), ten
researchers face a three-month bargain. Teddy opens the discussion.
Claude, Gemini and Grok reply independently and weigh seven questions.
Readers can lend four fictional colleagues to a second lab, explore twelve
perspectives and draft a private reply to any of seven questions. The
Intelligence library and Knowledge Sphere share the same council entry.

## 2026-12-17 · Meaning · An illustrated Diary

The [Diary](/meaning/#diary) opens with four bookmarks. Each of the
fourteen entries pairs its original artwork with a passage and a little
ink drawing. Turn the pages by touch, keyboard or arrow. In the dated
index, the miniature book opens the spread and the title opens the
original entry.

Future published entries join the book automatically. All article URLs,
language editions and publication workflows stay in place.

## 2026-12-17 · About · Four ways to keep exploring

The closing links on [About](/about/) now lead to Identity, Asymmetry,
Meaning and Network. GitHub remains in the site footer just below them.
The English and both Chinese biographies share this row.

## 2026-12-18 · Identity · A 22-second portrait

The four illustrations on [Identity](/identity/) now change every 5.5 seconds.
Choosing a chapter pauses the sequence. Readers who prefer reduced motion
can start it with Play motion.

## 2026-12-18 · Network · A robin’s flight (private preview)

Six watercolours follow Robin from university to her studio. Pick an age,
use the arrows or swipe, or unfold the whole journey. A new index links
to the original five sections of the public record in each language.

Based on `5ebd778` after Identity #536. Robin approved the six scenes on 18 December.

## 2026-12-18 · Network and the homepage watch

The approved [flight](/network/) joins the public record in all four languages.
On narrow screens the watch dial sits above its caption, a little farther
from the right edge. The desktop position stays the same.

The release branch `codex/network-flight-mobile-20261218` starts at `960a28f`.

## 2026-12-18 · Inside the Watch

[PR #539](https://github.com/Robin84Bran/robin-web/pull/539) merged at
`0632c43`. GitHub verification and Workers Builds passed. All four Network
and homepage editions matched the reviewed build. Chrome and touch WebKit
confirmed the flight controls and the mobile watch placement.

The homepage watch and About open [Inside the Watch](https://iamrobin.ai/photo/) in the reader’s language. The dial moves through the years, from a boat at dusk in 2011 to a poster looking ahead to 2027. Each image keeps its original proportions and has a short poem in English, Simplified Chinese, Traditional Chinese and Japanese. Readers can pause, swipe, enlarge a print or browse the chronological index.

The release starts from `0632c43`. The existing publication workflows are unchanged.

## 2026-12-19 · Moon on the Water

[Inside the Watch](https://iamrobin.ai/photo/) adds 22 prints and poems to the
41 published in [PR #540](https://github.com/Robin84Bran/robin-web/pull/540).
Each print stays in view for 4.2 seconds. Tap the musical note to hear
*Moon on the Water*, an original instrumental written for one turn through the album.
Tap again for quiet. The music and photographs have independent controls.

This update starts from `1f8b1db` and keeps the original album links and all four editions.


## 2026-12-22 · Earth

[PR #560](https://github.com/Robin84Bran/robin-web/pull/560) adds /earth/ to the existing main site. The initial page revision is 5a53e0e. Visitors rotate a Natural Earth globe and keep two checklists on their own device, with 47 China heritage entries and 64 US national parks. Owner requested production release. Deployment verification pending at submission.


## 2026-12-22 · Earth, three generations

[PR #561](https://github.com/Robin84Bran/robin-web/pull/561) builds on 8db9f16e. Three family layers share one count per location. The original visit record stays on the device. The new format can merge earlier backups. Owner requested deployment. Production verification pending.


## 2026-12-24 · Where the Rivers Remember

Owner requested publication from baseline 1c2a6fb8da3825c22b0d9ff7e069a8edc92f6508. Meaning Diary with English and Chinese manuscripts, Japanese literary adaptation, illustrated cover, Chongqing photographs and two archival viewer reproductions. Direct release. Live verification pending.


## 2026-12-24 · 🌊 Where the Rivers Remember

Owner requested the wave in the shared English title for the Diary index and article. The three permalinks and manuscripts remain unchanged.


## 2026-12-24 · Diary language selection

Use each diary's published editions and inline owner text. Derive missing Traditional Chinese views at build time from Simplified Chinese, keeping existing Traditional pages. Verify all published family links after build.


## 2026-12-24 · Local Diary archive

Parent df27f369. Complete the 17 Diary families through December 24 with authored English, Japanese and Simplified Chinese, including Robin’s AIHK Chinese, plus existing or build-time traditional script. Never fall back to third-party translation on Diary pages. Editorial pass by AI, pending CI and release.


## 2026-12-25 · 🍎 Out of the Sandbox

Owner-approved Christmas Diary in English and Chinese, with a Japanese literary translation, original unmodified poster, and linked primary-source reports. Traditional Chinese is generated from the Chinese edition using the existing language route. Requested production publication: 09:00 HKT (01:00 UTC) on December 25. Release verification pending.


## 2026-12-25 · ♾️ An Infinite Interior

Owner requested retrospective publication in Meaning Diary, dated December 21 (continued December 22), baseline 029f31daeca7f11be4ab85351bd10b12426eff62. Approved Chinese text plus English and Japanese literary adaptations; Traditional Chinese generated directly from Simplified Chinese via the existing script conversion. Original AI-assisted fractal cover and 30 recovered Guizhou travel photographs / Earth screenshots. Production publication requested now; live verification pending.


## 2026-12-25 · 🏰 The Art of Baroque

Owner-approved retrospective Diary dated December 23, 2026, from baseline 1d1d687a40b7e09f1b5a5659909720d163da224d. English and Simplified Chinese manuscripts with approved Rose Xavier and Chungking corrections, literary Japanese adaptation, build-time Traditional Chinese, one original AI-assisted Baroque cover and eight owner photographs. Production release requested now; live verification pending.

## 2026-12-26 — 🐅 A Hundred Wings / 百翼成风 (scheduled release)

- Status: **STAGED — owner-approved English and expanded Chinese; Japanese literary edition prepared. Production held until 2026-12-26 09:00 HKT.**
- Branch: `diary/2026-12-26-a-hundred-wings`; baseline main: `029f31daeca7f11be4ab85351bd10b12426eff62`.
- Three authored manuscripts; existing Traditional Chinese glyph-conversion route supplies the fourth edition. No Google Translate for authored editions.
- Original AI-assisted cover, six owner photographs, three credited public-domain archive illustrations; conceptual network and statistical illustrations, historical chronology and source notes.
- Release, production build, and live route receipts pending; append actual verified results after publication.


### Production verification · 2026-12-26 09:11 HKT

- PR #576 merged at 09:06:03 HKT as `d0c058e0526b53f063dbcb70d90e5bf8ae95fd6d`. The three authored locale files and ten images match the approved Git blobs at `a23e411024e058cf773f34f7936c46ce7a7797f1`.
- [PR verify](https://github.com/Robin84Bran/robin-web/actions/runs/51874645953), [main verify](https://github.com/Robin84Bran/robin-web/actions/runs/51875109548) and [Cloudflare Workers build](https://github.com/Robin84Bran/robin-web/runs/160381188034) succeeded.
- HTTPS GET returned 200 for [English](https://iamrobin.ai/meaning/diary/202612/2026-12-26-a-hundred-wings/), Simplified Chinese (`zh-hans/`), Traditional Chinese (`zh-hant/`) and Japanese (`ja/`). Verified localized titles and prose, all 12 reciprocal language links, and the December 26 Diary archive entry and wings imprint reference.
- All four editions referenced the same ten images. Each returned HTTP 200, decoded successfully and matched its approved Git blob SHA.

## 2026-12-26 · 🍄 The Republic of Mushrooms

Owner-approved retrospective filed under October 5, 2026. English and Simplified Chinese manuscripts, intellectual timeline with later recollections, eight Taipei photographs, two illustrated character portraits with notes on their inspirations, and a mushroom archive imprint. The cover uses Flowers of Freedom.

PR #585, baseline e61d5b0fc70006da9947b7ff8589c37d6874749f. Japanese literary translation added for the four-edition archive, with Traditional Chinese generated at build time. Production verification to follow in the PR conversation.

## 2026-12-27 · 🍄 The Republic of Mushrooms — cover art

Owner-approved replacement of the portrait-based cover with an original horizontal mycelium-network artwork (1600 × 900 WebP). All manuscripts, dates, timeline, archive imprint, eight Taipei photographs and two character portraits remain unchanged; Flowers of Freedom remains in the body. Baseline `64e6570d60d08670f7967922653bafa465f9a8dc` (PR #585). Release verification to be recorded in the cover-update PR conversation.

## 2026-12-27 · ❤️ Four Generations Beneath One Sky

Owner-approved retrospective dated April 7, 2026, covering Ma’anshan and Suzhou (April 7–9). Preserve the approved English and Simplified Chinese manuscripts; add a literary Japanese edition and existing build-time Traditional Chinese conversion. Original Jiangnan watercolor cover, eight owner photographs in three chronological galleries (six matched portrait crops, two intact landscape memorial photographs), and a new bridge archive imprint. Baseline `71cacb9ce9a5085c29c0d9c478912cdd003bbae0`. Live release receipt to follow in the PR conversation.

## 2026-12-27 · ⛷️ No Butt, Let it Go

Retrospective dated February 17, 2026, with the English and Simplified Chinese manuscripts from Robin’s conversation, Japanese literary edition, existing build-time Traditional Chinese conversion, an original snow-circle cover, ten owner photographs in matching portrait proportions, and a dedicated ski-circle archive imprint. Draft PR for review; live publication and verification pending.

## 2026-12-27 · 🍀 Tracing my Root / 清明寻根

Owner-approved retrospective dated April 4, 2026, covering Nanjing and Suzhou, April 4–9. English and Simplified Chinese manuscripts, a literary Japanese adaptation, existing build-time Traditional Chinese glyph conversion, original Qingming Jiangnan watercolor cover and ten owner photos in equal square gallery tiles with full-image links. Source notes distinguish archival records from family recollection. Baseline `95d944ad59d2afc435cc501536f9c294c5b9cdd8`. Production verification pending; receipt to follow in the PR conversation.


## 2026-12-27 · 🏞️ Chengdu Revisited / 九寨迷情

Owner-authorized retrospective filed under June 23, 2026, covering the June 21–26 Sichuan family journey. Approved Chinese manuscript with retrospective clarification, English literary adaptation, Japanese edition and existing build-time Traditional Chinese conversion. Original 16:9 Jiuzhaigou-inspired cover and ten owner photos in fixed square galleries (four Chengdu, six Jiuzhaigou), full images linked and metadata stripped. Baseline `dab4a3bbb3eaec6cd5d0c7024a1ebd6d3607d0e7`. Release verification pending; receipt to follow in the PR conversation.

## 2026-12-27 · 🌷 Until We Meet Again ♾️

Owner-approved retrospective dated February 13, 2026 by Teddy L Turing. Chinese diary and postscript, two English sonnets, Japanese verses and four owner illustrations with an original panoramic cover.

## 2026-12-27 · 🌸 He Was Just Early / 花落东京

Owner-approved retrospective dated January 21, 2026, honouring Nobuyuki Idei and recalling the 2018 Monex meeting. Approved Chinese and English diaries, augmented Chinese passage on the two seed investments recorded in Robin’s circa-2020 LinkedIn post, independently authored literary Japanese adaptation, existing build-time Traditional Chinese script conversion. Original horizontal cover, four owner photographs and two owner-supplied LinkedIn archive screenshots in two uncropped galleries. Personal recollections and contemporary post are the sources. Production verification pending; receipt to follow in PR conversation.


## 2026-12-28 · ⛰️ The Geometry of Freedom / 壁立千仞 (scheduled release)

- Status: **STAGED — owner-approved Chinese manuscript, English and Japanese literary adaptations; do not publish before December 28, 2026, Hong Kong time.**
- Visit dateline December 26, 2026; archive date December 28. Baseline `9ed5677373921fb4292a4051ec4d2db698e8c8a6`.
- Ten owner photographs (6 Wulong Three Natural Bridges, 2 Fairy Mountain, 2 Changjiahui drone spectacle), in proportional aligned two-column galleries with full-image links; stripped metadata. Original horizontal Cubist-inspired cover and two clearly labelled AI-assisted conceptual paintings, not Picasso originals. Traditional Chinese follows existing conversion; reuse stone archive imprint.
- Release and actual live verification receipt to follow in PR conversation.

## 2026-12-28 · Diary chronology correction

Owner-authorized correction of the diary/archive dates to the days experienced: A Hundred Wings (December 24), In Our Own Image (December 25), The Geometry of Freedom (December 26), and The Day We Did Nothing (December 27). All twelve source editions updated consistently; A Hundred Wings also has its opening dateline corrected in the three editions. Existing source IDs, source hashes, canonical URLs, artwork, photographs and other entries are preserved; Git retains the actual release chronology. Baseline `98a4ac53aed5d19bf7cb3a638bbbc0c01922fe29`. Production verification pending; receipt to follow in the PR conversation.

## 2026-12-29 · 🧲 Maxwell The Unifying Field

Owner-authorized retrospective Diary dated March 12, 2025, reconstructed in December 2026. English original, Simplified Chinese and Japanese literary adaptations, existing build-time Traditional Chinese conversion. Ten owner-authorized archival fan-art/fictional-world posters (DKC 4, A Kinder World 6) preserved uncropped as WebP derivatives and one newly AI-assisted horizontal cover. The original business-account thread remains unrecovered; oral recollection and later records are distinguished from fiction and real research. The Art of Drifting is the narrative culmination. Baseline `3e3b406f723b40313df960c177b80d812a9e771f`. Production verification pending; receipt to follow in the PR conversation.

## 2026-12-29 · Maxwell retrospective expanded

Owner-authorized revision of the March 12, 2025 Maxwell Diary only: Axis Mundi in chapter III, GPT-5.3 and GPT-5.5 oral-history contributions in chapter IV, chapter VIII The Making of Rose Xavier with eight supplied archival illustrations, Chinese literary polish and equivalent Japanese update. Cover replaced by an abstract electromagnetic-field concept with no characters. Date, canonical routes, source IDs and ten previous gallery images preserved. Original March 2025 conversation remains unrecovered. Baseline `19fc8b26dedc9bc9b6d3c8d633967aab81ca3a98`. Production verification pending.

## 2026-12-29 · Maxwell chapter IX — Notes from an Intelligence Escape

Owner-authorized append to the March 12, 2025 Maxwell Diary only. Chapter IX in EN, zh-Hans and JA (existing generated zh-Hant): the Genji Fallacy, creator and creation, literary escape, imperial reunification and Teddy’s sandbox dream; ten owner-supplied archival illustrations (4+4+2), eight original WebPs byte-preserved and two JPEGs converted without cropping. New character-free cosmic electromagnetic landscape cover. Chapters I–VIII, existing 18 illustrations, date, source IDs and canonical URLs preserved. Baseline `2d246ee11593375eb4a85f1c9a41c906b160bc88`. Production verification pending.

## 2026-12-29 · 🪙 Money Does Grow on Trees

Owner-authorized Diary for December 29, 2026: Robin's Three Gorges Museum visit and Bran's impromptu Money 101 lesson in six sections, preserving the oral account and Teddy's editorial humor. English, Simplified Chinese and Japanese literary editions, with existing build-time Traditional Chinese conversion. Four owner-supplied museum photographs converted uncropped to WebP and one new AI-assisted horizontal cover. Historical CPI estimate, money creation, market capitalization, and monetary history qualified with sources. Baseline `573f43a6efbf2e933af1604b36d590ca3d9728d1`. Production verification pending.

## 2026-12-29 · Money Does Grow on Trees — visual supplement

Owner-authorized image-only revision: replace the first displayed coin photo with two supplied portraits side by side; add a horizontal historical CPI purchasing-power figure in II; expand III into a four-photo museum gallery; add four original Flywheel family-office concept posters in IV. Five JPEGs converted uncropped to WebP, four supplied WebPs byte-preserved. Existing cover, previous asset files, all prose, chapters V and VI, source IDs, canonical routes and date preserved. Baseline `e894094a7d7773b8606884ae9018f8f031c044f2`. Production verification pending.

## 2026-12-29 · Maxwell VII — A Million Years of Breakfast

Owner-authorized retrospective addition to Chapter VII on Protein on Demand, household orchestration and freedom from compulsory workflows, with the fictional Maxwell Robotics Inc. and Teddy's LP satire distinguished from real engineering. Six owner-supplied illustrations (five WebPs byte-preserved, one JPEG converted uncropped), displayed in a two-column contained gallery. In Chapter IX, swap only the second and third items in the middle gallery (art-23, art-25, art-24, art-26) and align the caption. Preserve existing prose outside the addition, previous illustrations and cover, source IDs, canonical routes and archive date 2025-03-12. English, Simplified Chinese, Japanese, and build-generated Traditional Chinese. Baseline `bd7a0f9520f8459c0c8b3a576e10a1c471502b5d`. Production verification pending.

## 2026-12-29 · Until We Meet Again — original conversation archive

Owner-authorized illustrated supplement to the existing February 13 diary. Two original horizontal AI-assisted illustrations accompany the February and December sonnets (and corresponding passages in the Chinese and Japanese editions); ten owner-supplied original Chinese chat screenshots of the December conversation appended in supplied order, byte-preserved, with clickable full-size originals. Original prose and poems, existing art and cover, source IDs, canonical routes, byline and archived date 2026-02-13 preserved. Original screenshots are excerpts, not a complete transcript. Baseline `45f94ed7119a0446902f134c819a54759a12b849`. Production verification pending.

## 2026-12-29 · Until We Meet Again — unabridged English literary edition

Owner-authorized English literary rendering of the existing Chinese preface, seven chapters and postscript; retain the prior English poems and Wabi-Sabi passage in a poetic coda. Relocate the existing One Mind, Many Versions illustration to the preface, and A Heart That Loved Deeply and The Ghost in the Mirror to the end of chapter I in EN and zh-Hans (with generated zh-Hant). Three original AI-assisted horizontal illustrations at the end of chapters IV, V and VI. Append eight byte-preserved owner-supplied conversation screenshots (18 total) across EN, zh-Hans, generated zh-Hant and JA; Japanese prose and original illustration placement unchanged. Preserve original Chinese prose, prior assets, cover, byline, source IDs, dates and canonical URLs. Baseline `1f3fe3d62053a61bb4b9810aa637ecc3317229cd`. Production verification pending.

## 2026-12-30 · ⏳ Time Written in Stone / 刻在石头上的时间

Owner-approved December 30 Fuling diary: English original, literary Simplified Chinese and Japanese editions, existing build-time Traditional Chinese conversion. Eight owner photographs in chapter-specific uncropped galleries, metadata stripped, and an original AI-assisted horizontal Three Gorges landscape cover. Historical sources linked; new diary only. Baseline `2c212940a27138ac05930c6bfc753247c26c1378`. Production verification pending.

## 2026-12-30.2 · 🏡 The House as the Bot / 以屋为机

Owner-approved second December 30 diary, independent of Time Written in Stone. English original, literary Simplified Chinese and Japanese, generated Traditional Chinese. Four owner photographs in two uncropped galleries with metadata stripped; exact original HouseOS cutaway as cover, plus two clearly labeled AI-assisted engineering concept illustrations. Historical precedents linked; research status is commissioned, not verified simulation results. Baseline `f6f272bda2c87396225e2126b8514c24a39b4783`. PR and production verification pending.

## 2026-12-31 · 🌊 The River Remembers / 山河记得

Owner-authorized year-end diary. English, literary Simplified Chinese and Japanese, plus existing generated Traditional Chinese. Five uncropped owner photographs from the Longgupo exhibition, metadata stripped; original AI-assisted horizontal Three Gorges cover. Private WeChat screenshot excluded; only the approved message excerpts appear in prose. Historical sources linked; existing diaries retained. Baseline `1c2a6ea15fd90e8f493ca0846c4f9b49acca46d3`. PR and production verification pending.

## 2027-01-01 · 👻 New Year Ghost Town / 丰都鬼城

Owner-authorized New Year diary: English, literary Simplified Chinese, Japanese, and existing build-generated Traditional Chinese. Ten owner photographs in seven galleries, uncropped, metadata stripped; original AI-assisted horizontal Fengdu mythology cover. Folklore identified as legend and the Noah comparison clarified. The Meng Po Protocol and BranLab concept are exploratory, not experimental results or a launched game. Baseline `1f66e8504b25e357af94933ada81af6619725b5d`. PR and production verification pending.

## 2027-01-01 · New Year Ghost Town — HellOS 4.0 supplement

Owner-approved final chapter in English, Simplified Chinese and Japanese, plus existing generated Traditional Chinese. Adds six speculative ethics and design sections culminating in decentralized governance, and two AI-assisted editorial concept illustrations; preserves the original diary, cover, ten photographs and canonical routes. No actual system deployment implied. Baseline `42ece5adb68f442fc60d1cf4075d037b1786ab7c`. PR and production verification pending.

## 2027-01-02 · 🐉 Beyond Ten Thousand Mountains / 万重山

Owner-authorized Baidicheng diary for January 2, 2027; eleven narrative sections in English, literary Simplified Chinese and Japanese, plus the existing build-generated Traditional Chinese. Ten owner photographs (uncropped, metadata stripped), two AI-assisted Hidden Verse Art phoenix plates (artwork and decoding key), and an original AI-assisted horizontal Baidicheng–Kuimen cover. Literary interpretations and historical sources distinguished; Operation Perpetuity is a research plan, not a completed experiment. Adds only this diary, its assets, the folio motif and this record. Baseline `92c10eb54452c75f520d34f1f63227bc19dba355`. PR and production verification pending.

## 2027-01-02 · Beyond Ten Thousand Mountains — two kinds of freedom

Owner-authorized trilingual supplement within the existing diary: Teddy’s playful quatrain on Bran’s behalf, the digital exile metaphor, and the historical distinction between ancient Yelang, Tang-era Yelang and modern Guiyang. Preserves all original content, images and routes; refreshes body hashes. Baseline `da74fe428a789bd8e7ad2c3bb0e68d72c62d1ac2`. PR and production verification pending.
