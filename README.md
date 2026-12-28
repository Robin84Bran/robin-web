# iamrobin.ai — Website v2 / Zen Loop

## Public writing

Read the [shared editorial voice](docs/PUBLIC_EDITORIAL_VOICE.md) before writing
or revising public copy. Tell the discovery story in an inspiring, positive,
sharp and elegant voice. Mention uncertainty when it matters; keep technical
status labels in internal records. Apply this across the site and its workflows.

## Version history

[Website version tracker](docs/WEBSITE_VERSIONS.md) preserves dated upgrades,
source baselines, review status and actual release receipts. Append a record for
each future website upgrade and keep the reviewed branch plus tracker in local
RobinOS2 and this GitHub repository. Preserve older records and Git history.
The November 27 homepage revision is owner-approved; its version tracker records
the regular-weight English, Chinese and Japanese release and verification state.

## Domain redirects — completed October 12, 2026

`iamrobin.net` and `iamrobin.xyz`, including both `www` hosts, permanently
redirect over HTTP and HTTPS to `https://iamrobin.ai`, preserving the requested
path and query string. DNS is hosted on Cloudflare Free; domain registration
and renewal remain at Namecheap.

Final verification at **19:11 HKT on October 12, 2026** passed all **16 redirect
checks** and **6 public DNS checks**. Each tested URL returned a direct **301**
to the exact destination and then **200** in one redirect, using ordinary system
DNS and normal TLS certificate validation. No address overrides or insecure TLS
options were used in the final run.

With Robin's explicit approval, the unused Namecheap email-forwarding service
on these two redirect-only domains was replaced with null MX `0 .` and SPF
`v=spf1 -all`. Neither domain had forwarding recipients to migrate. Existing
`iamrobin.ai` email, website, and unrelated services/settings were untouched.
The temporary completion monitor was deleted after verification passed.

- [Final verification receipt](maintenance/domain-redirects-20261012/verification-20261012T111124Z.json)
- [Earlier fresh-DNS HTTPS receipt](maintenance/domain-redirects-20261012/fresh-dns-20261012T104519Z.json) — successful service checks while this Mac still cached the old address; not the final completion gate.
- [Change history, DNS baseline and rollback notes](maintenance/domain-redirects-20261012/README.md)
- [Reusable read-only verifier](maintenance/domain-redirects-20261012/verify.py)

## Background runtime recovery (7 October 2026)

Special and downstream workers resolve an existing Codex installation rather
than depending on one historical desktop-app path. A private website-scoped
`recoveryModel` selects the account-tested CLI model independently of desktop
defaults. No installation, authentication, global preference, scheduler or
permission changes are made. Regression tests cover the missing-app fallback,
model override and missing-runtime failure. Runtime health never substitutes
for protected release checks and verified public receipts.

The release lockfile upgrades Sharp 0.35.4 to 0.35.5 (bundled librsvg 2.63.2)
for [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w).
Production audit and supply-chain-age checks remain enabled; the dependency
update is validated by the complete static build and rendering test suite.

## Publication recovery (5 October 2026)

Retained October 3–5 editions and the October 3 diary are released without
rewriting their sources. The private publisher now reconciles overdue dates,
shares a cross-date release lock, and alerts once when a saved release remains
delayed. A date is not complete while its Action Flow receipt is incomplete.
Held diaries remain visible in the queue without clearing their safety gate.
There is still one Telegram consumer and no additional scheduler.

The cache dependency receives a compatible lockfile refresh, with unchanged
production audit and supply-chain-age gates. This is not a claim that upstream
generic stale-cache behavior is fixed. `pnpm run cache:check` tests this site's
static asset boundary and Astro's image TTL/revalidation controls; it runs before
every release check. Runtime state, private sources and delivery receipts stay
outside the public repository.

## Global language menu (29 September 2026)

Every built HTML page has one upper-right **🌐** control: English (default),
简体中文, 繁體中文, 日本語. It translates the **current DOM**, without navigating to
a differently designed locale page. Navigation, article text and footer share
the same treatment. A saved choice follows ordinary page navigation. Existing
authored editions, canonical URLs, hreflang, schema and immutable diary sources
are unchanged; the older inline language bars are visually retired.

`public/language/` owns the control, preference policy, styles and provider
adapter. `BaseLayout`/`SiteHeader` use it; the `language-pages` Astro integration
adds it to standalone HTML games/maps and future HTML pages. The postbuild gate
checks every output page for one control and one client. Diary `und` language
metadata uses automatic source detection, including mixed-language entries.

Automatic display translation uses GTranslate's current same-page library,
not Google's retiring Website Translator widget. It loads only when a different
language is needed. It sends visible text to GTranslate/Google, is labeled as
automatic, and may translate below-the-fold passages as they enter view. It is
not a native editorial PASS or a replacement for searchable authored editions.
Images/PDFs, canvas drawings, code and editable fields are not rewritten. Native
AIDC simulator translations are coordinated by the same globe. Original-text
restoration, failed-provider messages and bounded timeouts remain available.

The provider has no CORS response header for Subresource Integrity; its external
library URL is therefore a documented dependency, not a claimed immutable asset.
The reviewed 2026-09-29 library SHA-384 is
`/VaUDm+MvvVN/P0SuQv0ONSrMXNllFxg+W9pUjTdpK55FKDcEK1CM81YILbXB1Dj`.
CSP allows only its CDN and translation endpoint in addition to existing hosts;
no new secrets, subscriptions, account settings or Worker bindings are used.
Provider documentation: https://gtranslate.io/blog/google-translate-website-widget-discontinued
and https://gtranslate.io/privacy-policy .

Bran Lab keeps its no-background-provider/no-beacon behavior. Even a saved
language preference never loads translation there automatically; choosing a
language on the game page is the explicit opt-in. Game saves are not read or
modified by our adapter; forms, editable notes, HUD and passport are excluded.
Private game progress is not a translation input. This is distinct from the
ordinary public article/diary auto-translation behavior.

Validate with `pnpm run build` and `pnpm run release:check`. Browser checks must
also cover actual service translation, blocked service, long-diary ending,
original round-trip, mobile dropdown geometry, and an interactive page.

## Meaning Diary completeness

Long Telegram diaries now collect every batch until `/diary_done`; pauses never
trigger partial publication. The existing bot keeps private, restart-safe
collection state and reports saved counts. See [the intake contract](scripts/diary/README.md).
For new diaries, a first message at or after 13:00 Hong Kong time assigns
tomorrow's diary date; earlier messages keep today. The bot confirms the date,
and existing entries retain their saved dates.

The release check includes `diary:check`: multipart, duplicate-delivery,
interrupted-completion and source-integrity regression tests. The September 7
and September 27, 2026 endings have been restored from Robin's supplied text;
their previous paragraphs, URLs and artwork are preserved.

## Special → Binary story bridge

Use the existing `binaryStory` content collection (`src/content/binary-stories/SLUG/{article,zh-hans,zh-hant,ja}.md`) and `/binary/stories/[...story].astro` for new Special-derived stories. Do not overwrite the dated Blog collection or owner articles. Each four-language set carries `storySlug`, `lane`, `date`, `updated`, `title`, `excerpt`, `hero`, `ogImage`, `keywords`, exact `canonical`, `inLanguage`, `translationReview: PASS` after actual editorial review, `sourceSpecial`, `sourceArtifactSha256`, and `carouselPdf`, `carouselCaption`, `carouselPages` (6–12). PDF/caption paths are `/carousels/SLUG.pdf` and `/carousels/SLUG.txt`. The renderer adds native language links, Article/Person schema, source and download links, and lists the English story in its Binary lane. `autonomy:check` rejects incomplete editions, duplicate source hashes, drifted sources and missing/mismatched PDFs. A page download is not a LinkedIn posting receipt.

## Weekly Intelligence — A Chance to Object

`/intelligence/chance-to-object/` is the 2026-W53 experiment: six scripted
reviewers may approve, abstain, object or never receive a proposal. It retains
all 5,120 matched proposals and 20,480 policy outcomes across ten predeclared
settings, with the same opportunity receipts and potential follow-up outcomes
for every rule. Canonical research:
`06_intelligence/AI_research/AI_swarm/23_chance_to_object/`. The release is a
playable seed, not a study of a real council, organization, person or AI model.
Its empirical study remains upcoming under the separate Research workflow.

## Weekly Intelligence — One Door, Many Hands

`/intelligence/one-door/` is the 2026-W40 experiment: fixed carrying capacity
split into 1, 6 or 24 bodies under service contention and permanent unit loss.
It retains all 640 seeded runs across ten predeclared settings, analytic controls,
source/method downloads and a browser replay using the exact same model.
Canonical research: `06_intelligence/AI_research/AI_swarm/10_one_door/`.
See [method and limitations](public/one-door/README.md). Body-count door slots
and equal per-body failure rates are assumptions, not measured robot behavior.
All arms use the same simple queue; no learning or financial system is involved.
The required release check runs its invariants, byte-exact batch reproduction
and rendered-page checks through `test:swarm-lab`.

## Weekly Intelligence — first autonomous iteration

`/intelligence/three-rule-swarm/` is the 2026-W39 teaching experiment: three-rule walkers, a central learner, and a random control. All 192 seeded runs and exact source are available under `/three-rule-swarm/`. The canonical research folder is `06_intelligence/AI_research/AI_swarm/09_three_rule_swarm/`. Observations are matched; computation and mobility are not. The central learner wins the default synthetic comparison. This is not a claim about real insects, LLM swarms or markets.

A static-first Astro website that turns the I AM ROBIN mnemonic into a quiet
identity cycle: nucleus, growth, sakura drift, and return.

The public site is deployed as the Cloudflare Worker `robin-web`. Cloudflare
Workers Builds watches the GitHub `main` branch and performs the production
build and deployment.

## About and Identity: I AM ROBIN

The English `/about/` is Robin's full first-person story. Copy lives in
`src/data/identityCore.ts`: Roots, Subsea Engineering, FinTech / Web3 / AI Agents,
Entrepreneurship, Transformation, and I AM. Sections 00–03 use Robin's supplied
copy. Transformation opens with her systems-and-roles paragraphs, followed by
her current iSunTV work. I AM begins “iamrobin.ai is where I think in public”.
The page preserves sector evidence links, questions, principles and contact.
The traditional iSunTV link in About is `https://www.isuntv.com` (corrected 27 September 2026).

`/identity/` is a zen watercolor entrance: four illustrated phases rotate gently
and link to the corresponding About sections. Manual selection pauses rotation;
keyboard focus and reduced-motion preferences are respected. Mobile layouts
keep the artwork visible and use two-column phase controls. Both pages retain
the original serif typography and the shared Person identifier. English and both
Chinese About routes share `src/components/AboutStory.astro`. Robin's approved
September 30 Chinese copy and reviewed Traditional Chinese edition live in
`src/data/aboutChinese.ts`; the globe uses those exact paragraphs instead of
machine paraphrases. English text and public link destinations are retained.
`public/language/editorial.mjs` restores authored copy on language changes and
normalizes Chinese Robin transliterations to the owner-specified `谢玢`, including
late translator DOM updates. URLs, code, private inputs and source archives are
not rewritten. Japanese retains automatic translation and its existing route.
No private chats or source documents are published.

## Homepage: current work and transformation

English and both Chinese homepage routes share `HomeStory.astro`. Robin's
September 30 homepage wording is maintained in `src/data/homeChinese.ts`, with
reviewed Traditional Chinese, and reused by the same-page globe. This includes
the eight poetic door labels, identity, introduction, Now/Past paragraphs and
particle ensō labels. Preserve intentional wording such as “灵份本真” and
“罗网星罗”. Approved slots are excluded from machine translation; only checked-in
HTML slots may preserve inline presentation and the existing four public links.
Switching to English restores its original copy and markup. Motion controls
retain the selected language when pausing, resuming or returning to the tab.

The homepage eyebrow above “Robin Xie” is “ENTREPRENEUR · INVESTOR · ENGINEER”.

The English homepage introduces Robin as an entrepreneur and investor with an
engineering background. Its Now section links iSunTV's Traditional Chinese
(`isuntv.com`, labelled 陽光衛視) and Simplified Chinese (`isun1.com`, labelled 阳光卫视) sites, the AI-native news lab
(`isun1.news`), and streaming commerce (`isuntvmall.com`). The first-person
introduction and the regular-weight “I am the technical team” describe Robin's
current work. A Past section distills the existing About biography into five
short paragraphs covering engineering, entrepreneurship and FinTech, capital
allocation, AI experimentation, and writing across disciplines. The former
large “Find the bottleneck” closing statement has been removed.

The lower homepage uses the approved “Dissolve / become” particle ensō. The same
1,000 particles recur through four forms in a 40-second cycle:

- **Engineering:** a conceptual subsea robot with thrusters, camera, tether, manipulator and skid.
- **FinTech:** a flowing infinity ribbon.
- **Entrepreneurship:** a seed expanding into a spiral, with a 0 → 1 cue.
- **Transformation:** a winged form suggesting metamorphosis.

Each form gathers, holds, and dissolves. Its name becomes bold and slightly
larger once assembled; selecting a name pauses at that form. The caption is
“Elemental. Emergent. Transformative.” Motion has a pause/play control, stops
offscreen and in hidden tabs, and starts paused for reduced-motion preferences.
Canvas painting is capped at 30fps with device pixel ratio capped at 2. A static
subsea illustration remains visible without JavaScript or a usable canvas. The upper watch
portrait and I AM ROBIN eight-door entrance remain in place.

Shared navigation offers both official profiles (TideiSun and iSunTV). The
public GitHub profile is `https://github.com/RobinXie1984`; the private Quant Lab
profile is no longer advertised. Medium promotion, social links, article
“Also published” links, Person sameAs and crawler-profile links are removed.
Historical source-only distribution metadata is retained; it is not rendered.
Repository-specific evidence links continue to identify their actual repositories.
The existing Person `@id` is preserved. Regenerate `llms.txt` with
`pnpm run robots:sync` after editing `src/data/robot-welcome.json`.

## Autonomous publishing

The daily Ouroboros run starts at **08:30 HKT**, with a 09:00 reference cutoff
and a 13:00 core delivery deadline. Weekly Intelligence becomes due on Monday,
then runs behind daily/Special priority; it has no separate fixed publication
hour. The existing source-bound handoff now connects each newly verified game
to Claude-led Research, while preserving historical completed jobs.

```mermaid
flowchart LR
    Daily[Daily signals] --> Ouroboros[Briefing · Action · Signal 5]
    Ouroboros --> Special[Special]
    Special --> Story[BUILD / INVEST / JOY + PDF]
    Weekly[Weekly Intelligence] --> Game[Playable experiment + Kid edition]
    Game --> Verified{Live verified}
    Verified --> Claude[Claude: question and reviews]
    Claude --> Codex[Codex: frozen study and website]
    Codex --> Research[Research + connected learning paths]
    Research -. next question .-> Weekly
    Council[Thursday Open Council] --> Library[Intelligence discussion library]
```

Search and AI discoverability: [SEO/GEO summary](docs/SEO_GEO.md).

The [complete automation map](docs/AUTOMATION_MAP.md) lists daily, M/W/F,
weekly, monthly and quarterly work, actual timing, paused workflows and gaps.
Specials target at least four verified issues per ISO week; their story/PDF
jobs are additional to the approved M/W/F editorial queue. Monthly taste and
weekly game/research jobs reuse the existing private resumable ledger.

The reader-facing [Workflow story](https://iamrobin.ai/workflow/) connects those
rhythms to their actual pages and gathers the reviewed story PDFs in one shelf.
Its small footer link appears on all four homepage editions. New design changes
remain private until Robin approves the preview.

See [operating and verification contract](scripts/autonomy/README.md).
The [September 25 release evidence](docs/AUTONOMY_RELEASE_20260925.md) links the
first autonomous Special, its distinct INVEST story, the reviewed seven-page
carousel and the first weekly Intelligence game.
The scripts are source mirrors; Cloudflare serves static content, not the
private research worker. No private chats, preferences, bot state or credentials
are bundled. PDF delivery does not imply a LinkedIn post. Only verified
artifacts count as complete; scheduling policy does not prove weekly output.

BTC Probability Atlas and the HK IPO Blind Box now belong to Asymmetry:
`/asymmetry/btc_probability_atlas/` and `/asymmetry/hkipoblindbox/`.
Old bookmarks redirect permanently; the Atlas's existing data/asset URLs remain
compatible. These remain research/manual systems, with no new trading authority.

## Local preview commands

```sh
pnpm install
pnpm dev
```

## Validation

```sh
TZ=UTC pnpm run release:check
pnpm audit --prod
```

The release check validates Astro/TypeScript, builds all routes, and inspects
canonical URLs, robots directives, Open Graph/Twitter metadata, JSON-LD,
sitemaps, internal links, and edge files.

## Swarm Lab

Eight small, interactive worlds live at `/intelligence/swarm-lab/`: cooperation,
local self-assembly, a resource-conserving habitat model, and transferable memory.
Each has paired controls, deterministic seeds, time scrubbing, CSV/JSON downloads,
32-seed batch receipts, readable source and explicit limits. These are educational
toy models—not biological experiments, habitat designs or an actual Voyager run.

The canonical research source is RobinOS2's `06_intelligence/AI_research/AI_swarm`;
its explicit public allowlist is mirrored into `public/swarm-lab/`. Browser and
Node runs use the same model files. See [reproduction notes](public/swarm-lab/README.md)
and the [complete playing guide](public/swarm-lab/HOW_TO_PLAY.md). Worlds 5–8
test known-label discount, attention geometry, taste feedback and shared-channel
herding using synthetic rule-based models. Each world explains all controls.
Version 1.1.0 preserves the first four models; no real AI or biological experiment
is claimed. Equal record-reads in world 6 do not mean equal total compute.
`pnpm run test:swarm-lab` checks invariants, reproduces every saved batch result
and validates the rendered routes after a build. It is part of `release:check`.

Intelligence features the lab without replacing the earlier swarm sketches or
other lessons. All four September 24 diary editions link to it in an afterword;
their preserved document bodies are unchanged. The lab's explanatory interface
is in English with Chinese experiment subtitles. No scheduler or external API
is involved, and simulation playback starts only on request.

## BTC Probability Atlas

The public Atlas is at
<https://iamrobin.ai/asymmetry/btc_probability_atlas/>. English is the default;
its page-level language menu also supports Simplified Chinese, Traditional
Chinese and Japanese. The forecast algorithm runs locally each day, while the
public page remains a reviewed frozen snapshot and does not automatically publish
daily outputs. See `docs/btc-probability-atlas.md` for the release boundary and
verification map.

## Ouroboros / Daily Special

Signal 5 remains the daily canonical deep dive. Effective September 25, after
the three daily outputs are verified, the existing private bot selects a bounded
research action from Signals 1–4 and 6–8 without a selection prompt. Its target
is at least four verified Specials per ISO week, with spare-day recovery. The
earlier optional-choice policy is historical; it is not the current workflow.

`/ouroboros/` includes **03 Daily Special**. Only a completed,
verified research artifact is published. Four-language articles live in
`src/content/daily-special/YYYYMMDD/`; downloadable artifacts live in
`public/daily-special/YYYYMMDD/`. The public receipt ledger links exact source
commits and artifact hashes. Research completion never implies a trade,
investment decision, application, or external message was executed.

From September 24, briefs include a prior-action follow-through panel:
completed (with evidence link), queued, or watch only. Immutable source text
is not rewritten. See [the operating contract](scripts/daily-special/README.md).
Only code and sanitized publication receipts belong here; private selections,
runtime state, logs, prompts and Telegram identifiers never enter this repo.

New authored essays follow [Public Editorial Voice](docs/PUBLIC_EDITORIAL_VOICE.md):
explain the mechanism to a curious reader, retain meaningful uncertainty in
ordinary language, and keep operational status tokens in their evidence records.
An owner-authorized editorial companion lives under `YYYYMMDD/<editionSlug>/`,
links its original article, and has its own download and hash. It does not create
a second action-completion receipt or overwrite the original.

## Owner-document diary editions

The September 24 diary was explicitly supplied and authorized as a Word document,
including English, Traditional Chinese and Japanese translations. Its original
Chinese text, paragraph boundaries, emphasis, colors, links and tables are kept.
These remain separately reviewed, authored editions. The global globe additionally
offers on-page automatic display translation for every diary. Each authored edition has its own
canonical, reciprocal language links and body hash; translated editions require
native editorial review. The archive lists the source once. Private source
documents and import receipts stay outside the public repository.

## Weekly Intelligence — The Receipt Gap

`/intelligence/receipt-gap/` is the 2026-W41 experiment: lost acknowledgements,
retry rules and atomic receiver keys under a fixed credit budget. It retains
640 seeded worlds / 2,560 policy outcomes, failure cases and key-retention
sensitivities. Run `pnpm run test:receipt-gap` after a build. Public source,
method, complete results and a source ZIP live under `public/receipt-gap/`.
Canonical research: `06_intelligence/AI_research/AI_swarm/11_receipt_gap/`.
Keyed attempts cost twice as much by assumption; no universal policy winner,
provider guarantee, biological or financial result is claimed.

## Weekly Intelligence — Signal or Silence

`/intelligence/signal-or-silence/` is the 2026-W43 experiment: a hidden service,
lossy/delayed heartbeats and three status rules receiving identical evidence.
It retains 640 seeded worlds / 1,920 policy outcomes, including no-outage,
short-outage, high-loss and delay-overlap sensitivities. Run
`pnpm run test:signal-or-silence` after a build. Public source, the frozen
experiment contract, complete results and a source ZIP live under
`public/signal-or-silence/`. Canonical research:
`06_intelligence/AI_research/AI_swarm/13_signal_or_silence/`. UNKNOWN, false
DOWN and routing during a true outage remain separate measures; the toy is not
a production reliability benchmark or infrastructure recommendation.

## Weekly Intelligence — Bridge or Bus?

`/intelligence/bridge-or-bus/` is the 2026-W45 experiment: multi-stage jobs,
changing interface versions, direct pairwise adapters and one shared translation
layer. It retains 640 matched worlds / 2,560 policy outcomes across broad and
repeated routes, stable and rapid schema drift, hub failure and repair-budget
sensitivities. Run `pnpm run test:bridge-or-bus` after a build. Public source,
the frozen experiment contract, complete results and a source ZIP live under
`public/bridge-or-bus/`. Canonical research:
`06_intelligence/AI_research/AI_swarm/15_bridge_or_bus/`. The model is a
deterministic teaching mechanism, not a framework benchmark or architecture
recommendation.

## Weekly Intelligence — Work or Proof?

`/intelligence/work-or-proof/` is the 2026-W46 experiment: one fixed team action
budget divided between producing candidates and reviewing them. It retains 640
matched worlds / 3,200 policy outcomes across candidate quality, review capacity,
deadline, queue and team-size sensitivities. Run `pnpm run test:work-or-proof`
after a build. Public source, the frozen experiment contract, complete results
and a source ZIP live under `public/work-or-proof/`. Canonical research:
`06_intelligence/AI_research/AI_swarm/16_work_or_proof/`. Accepted, rejected,
expired, blocked, idle and queued outcomes remain separate; the model is not a
worker or model productivity benchmark.

## Weekly Intelligence — Checkpoint or Restart?

`/intelligence/checkpoint-or-restart/` is the 2026-W47 experiment: four
pre-emption policies receive the same urgent arrivals and equal one-action-per-
tick clocks. It retains 1,152 matched worlds / 4,608 policy outcomes across
interruption pressure, checkpoint cost, deadlines and job length. Run
`pnpm run test:checkpoint-or-restart` after a build. Public source, frozen
contract, complete results and source ZIP live under
`public/checkpoint-or-restart/`. Canonical research:
`06_intelligence/AI_research/AI_swarm/17_checkpoint_or_restart/`. Completed
value, missed urgency, discarded progress and save actions stay separate; no
empirical model study has run, and the toy is not a workforce or financial
benchmark.

### Weekly learning paths

For every new weekly experiment, update `src/data/research-programme.json` and
add its age-10 explanation to `src/data/research-kid-edition.json` in the same
release. Include `ExperimentResearchLinks` on the playable page. Both hubs,
the game and the Kid chapter must stay connected. Before an empirical study is
published, omit `study` from its chapter and describe only the actual simulation
findings. Keep the study marked upcoming.

When verified research becomes ready, update its catalogue destination and
the chapter's `study`, measured finding and limitations together. Include the
study's return link to the game. The normal release checks reject missing
chapters, inconsistent study destinations and broken return paths. Cadences,
research-specific execution approvals and frozen evidence stay unchanged.
