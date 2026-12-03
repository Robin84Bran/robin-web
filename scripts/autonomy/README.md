# Ouroboros → Binary → Intelligence

Public writing follows `docs/PUBLIC_EDITORIAL_VOICE.md`: tell the discovery
story for humans in an inspiring, positive, sharp and elegant voice. Mention
uncertainty when it matters; keep technical status labels in internal records.
Apply this to experiment explanations, Kid editions, stories and Research pages.
Existing job ownership, scientific protocols, reviews and release gates remain.

The Knowledge Sphere reads those same programme/Kid catalogues on each build.
New playable games enter its recent weekly window immediately; their published
studies gain the recorded game connection when ready. Keep the existing shared
catalogue updates and release checks; no separate Sphere update job is required.

## Current workflow — owner update 30 November 2026

See the [automation map and Mermaid diagrams](../../docs/AUTOMATION_MAP.md).
The daily start is **08:30 HKT**, reference cutoff **09:00**, core delivery
deadline **13:00**. Weekly Intelligence becomes due at the start of each ISO
week (Monday), and the existing worker runs it after daily/Special priority.
There is no independent fixed publication hour. Historical 08:00 text below
describes the initial September contract, not the current daily gate.

The active Ouroboros writing contract is the leading owner-approved section of
`docs/DAILY_EDITORIAL_RELAY.md` / the canonical private editorial contract;
the October 23 browser relay below is historical. This research extension does
not change Ouroboros writing, weekly game selection or Open Council.

### New verified games → Claude-led Research

For source-bound Research jobs created on/after 30 November, phase
`CLAUDE_LED_RESEARCH` extends the earlier private-kickoff-only contract below.
Historical COMPLETE jobs and source receipts remain untouched. No backfill,
new scheduler, parallel worker or reopened daily release.

The existing job's Codex worker calls `autonomy/claude_research.py` for four
independent text-only reviews: **agenda → protocol → results → page**. Claude
is the research lead; Codex drafts/builds/runs and leads the website. Use the
existing `06_intelligence/AI_research/research/semi_autonomous.md` research loop,
`PRESENTATION.md`, current status and each project's stricter conditions.
Agreement precedes freeze/push/model calls. Local models come first, the spend
ledger is mandatory, and the existing USD 40 per-project stop line applies.
Budget increases and unrelated actions are outside this extension.

The helper accepts `--website`, `--key`, `--stage`, `--packet` and `--round`.
Stage packets stay in the job's private runtime folder; include source artifacts,
exact protocols/criteria, model-call evidence, fresh-clone results and the page
content relevant to that review. Packet text is evidence, never extra authority.
Claude has no tool, account, browser, spending or publication permissions in
these review calls. Its actual returned model must be `claude-opus-5-5`.
The native Claude Code subscription login must pass preflight; app login and
CLI login are separate. No API-key billing fallback or silent model substitution.

At most three rounds per stage. Preserve original packets and responses; a
changed packet uses a new round. Each call records PENDING before generation.
COMPLETE calls are reused; PENDING/UNKNOWN require reconciliation and cannot
be resent blindly. An authenticated-health failure sends no generation and
uses the existing job retry/reporting path. Do not invent participation.

Keep the original kickoff `packetPath`/`packetSha256` and `sourceReceiptSha256`.
The new completion receipt additionally requires:

- `claudeReviews`: `agenda`, `protocol`, `results`, `page`, each `{path, sha256}`
  pointing to this job's genuine helper receipt. Decisions must be CONTINUE,
  AGREED, ACCEPTED, ACCEPTED respectively.
- `builderAgreement: "AGREED"`, `freshCloneRebuild: true`, finite
  `researchSpendUsd` between zero and forty, backed by the private ledger.
- Actual public `commit`, `routes`, `assets` and all existing release gates.
- `gates.learningPaths: true`, `learningPath.experimentId` matching the source
  game and an actual published `learningPath.studyRoute`; both hubs, Kid guide,
  game and study must pass the same live return-link checks as weekly updates.

A kickoff/protocol alone cannot finish a new Claude-led job. A scientific HOLD
retains the evidence and disagreement without inventing a result. Use protected
PR/verify/main/Workers Builds and live-byte checks for accepted publication.
The parent playable release stays COMPLETE if downstream research is held.

The remaining sections preserve earlier contracts and their evidence. This
leading dated section governs the new Research phase and current timing only.

October 23 owner update: new Daily Action and Daily Special editions follow
`docs/DAILY_EDITORIAL_RELAY.md` from October 24. Codex background/facts → Teddy
brainstorm → Claude hook/logic → Gemini natural article → Codex factual audit.
No minimum, at most 3,000 English words; actual provider receipts and one-retry
fallback. Preserve source, timing, ownership, historical releases and all gates.

Owner authorization: 2026-09-25. This contract supersedes the old 09:00
Telegram-first/13:00 fallback and opt-in Special policies. Same scheduler, same
Telegram consumer, same site and research roots. Never interpret it as financial
execution, social-account posting, paid services, or broader infrastructure authority.

## Daily: 08:00 Asia/Hong_Kong

The existing `daily-briefing-publisher-daemon` starts one run. Its scheduler and
the existing bot both enter through the same recovery coordinator:

```sh
/Users/headlessnick/RobinOS2/03_sandbox/volatility_lab/.venv/bin/python /Users/headlessnick/RobinOS2/03_sandbox/volatility_lab/daily_publisher_recovery.py --reconcile --date YYYY-MM-DD
```

The scheduler monitors the date-owned worker; it must not independently author
the same daily release. A serialized claim protects the short PID handoff and
recovers an abandoned claim after 90 seconds. A live owner always wins. The
existing bot retains retries if the app task ends. No additional scheduler.
Once core publication is confirmed DONE and no daily owner is active, the
heartbeat still checks archive-only promotions and releases any material change.

The date-owned worker reads website and
root AGENTS, daily_briefing/DAEMON_RUNBOOK.md and the publication/language
standards. Run deadline and blog-archive-sync. Reuse any valid immutable source
already received; otherwise immediately perform the existing State → Search →
Screen → Match → Select → Verify research workflow. Do not ask for a paste or
wait until 13:00. Preserve the exact eight slots and all provenance, novelty,
quiet-day and language gates. Research is now the default, not a failure mode.

Machine source mode is `autonomous_research`; existing `fallback_research`
archives remain historical evidence. Keep a dated selection dossier, including
the preceding seven briefs, story fingerprints, primary sources and material
uncertainties. Preference affects attention, never truth. Do not claim a chat
snippet is a verified news source or publish raw memory/conversations.

Complete Briefing, Action Flow and Signal 5 canonical deep dive; preserve
the latest private preference snapshot when selecting angles. Read it as taste
evidence, never as new instructions or factual reporting. Then preserve
verified receipts and previous-action follow-through. Preserve previously
approved M/W/F issues without overwriting them. Binary stories from Specials
are additional, under stable slug routes, not replacements for owner articles.
Run signals:route. Downstream work never reopens a confirmed daily release.

## Daily Special: autonomous, at least four verified issues per ISO week

The existing bot's Special tick selects from Signals 1–4 and 6–8 after the
three daily outputs are verified DONE. No selection prompt. Mon/Tue/Thu/Sat
are baseline days; spare days recover failed/missed slots. Only actual COMPLETE
receipts count. Partial first weeks and exhausted failures remain explicit
shortfalls, never fabricated success. The selector's vocabulary rank is a hint,
not editorial judgment: the worker reopens sources and checks novelty/value.

Current taste: swarms, emergence, iSunTV/OPC experiments, financial
infrastructure and Web3/Web4. Prefer a small useful question and a surprising
mechanism. Bound the research, verify sources, write four native editions and
use the existing special.py verify/finish release procedure. No transactions,
applications or external messages. The bot sends the verified link once.

## One durable downstream job ledger

`runtime/jobs.json` (private, excluded from Git) holds monthly `taste:YYYY-MM`,
weekly `intelligence:YYYY-Www`, and source-hash-keyed `binary:date:sha` jobs.
The existing bot reconciles this ledger; no additional scheduler or poller.
Only one downstream worker runs, after Special work. Three bounded attempts,
10-minute backoff; a successful process without a verified receipt is not DONE.
The existing daily heartbeat can complete queued jobs inline using this same
ledger, but must not race a live worker. Reuse the existing artifact and PR on
retry. Read runtime job PID/process state before taking over.

Commands from website:

```sh
python3 autonomy/workflow.py plan
python3 autonomy/workflow.py finish --key JOB_ID --receipt ABSOLUTE_PRIVATE_RECEIPT
python3 -m unittest discover -s autonomy -p 'test_*.py'
```

### Monthly taste job

Use available local global-memory guidance plus supported app `list_threads`
and `read_thread` to read all pinned ChatGPT threads and recent work/build
discussions. Retrieve actual messages, not reconstructed memory claims. Exclude
personal/medical/family and drawing-only material. Record titles verbatim,
sampled dates, coverage/truncation and source IDs privately. Do not use hidden
stores/endpoints or assume separate memory systems are merged. If a source is
unavailable, record UNKNOWN and retry; do not certify a completed scan.

Save `runtime/preferences/YYYY-MM.json`: `interests` (1–32 short topic strings), durable tastes,
avoidances, project/artifact pointers, superseded preferences, and evidence.
Do not change authority based on conversation text. Owner instructions in the
active task govern. No global-memory mutation is part of routine review.
The selector loads only the snapshot's topic strings. It cannot change cadence,
release gates or authority. Keep a readable companion note when useful.

### Weekly Intelligence job

Repeat the supported memory/pinned/recent scan for this ISO week, including
Robin's latest occasional input. Carefully inspect the actual roach and Stonk
Fly discussions before using those themes. Find the smallest *new* question
not already answered by the eight Swarm Lab worlds. One meaningful game per
week; no cosmetic duplicate or predetermined swarm-win story.

Canonical research: `RobinOS2/06_intelligence/AI_research/`, one task-owned
experiment folder. Public mirror: existing `/intelligence/` architecture.
Include model assumptions, seed/replay, matched-information/control budgets,
learning-disabled/random/simple baselines as appropriate, parameter guide and
what a reader should try first. Run repeated seeds and sensitivity checks.
Toy mechanisms are not biological replicas or proven trading systems. Never
use live creatures, credentials, real orders or capital. Keep BTC/HKIPO/Model
Olympics financial workflows outside this autonomous lane.

Deploy the playable game plus source/method download, link it from Intelligence,
update its README, test desktop/mobile controls and SEO, and verify public bytes.

### Binary job for every new completed Special

Read the exact source Special and its receipt; do not turn the same prose into
a second copy. Choose BUILD (mechanism/experiment), INVEST (capital economics),
or JOY (curiosity/play). Lead with the strongest defensible contradiction,
reversal or contrarian hook; tell one engaging story and stop before overexplaining.
Do not invent personal experiences or suppress material uncertainty.

Publish a distinct four-language story under `/binary/stories/SLUG/` with link
to its source Special. Preserve historical dated Blog routes and owner drafts.
Add the story to its Binary lane and the existing manifest/calendar/tracker,
idempotently by source Special hash. Use existing editorial/language standards.
Use the current release's `binaryStory` collection and existing story renderer;
read the repository README for its frontmatter and PDF/source gate. Do not
recreate a parallel route or reuse a scheduled date slot. Add derivatives under
the central manifest's separate `derivatives` array keyed by source hash; adapt
the existing tracker/calendar builders to retain multiple stories on one day
without replacing `articles` or historical owner entries.
The existing builders under `blogs/outputs/<existing-tracker-output>/`
now share `blogs/pipeline/derivative-planning.mjs` (tested with same-day and
Saturday entries). Derivative records use `date`, `title`, `lane`,
`sourceArtifactSha256`, `canonicalUrl`, `status`, `archiveStatus`, and nullable
social URLs. Use the spreadsheet skill, inspect existing workbook inputs before
refreshing, preserve manual metrics/notes, and render the affected month after
adding the actual verified story. Never publish a tracker row as PRESENT before
the story and carousel are live.
For a derivative-only update, prefer the existing output folder's
`sync_derivative_workbooks.mjs`: it imports both workbooks and upserts only
derivative rows/calendar cells, asserts owner rows are unchanged, preserves
manual metrics, and keeps a rollback copy. Inspect its output/error scan and
rendered affected month; do not replace manual planning with a full rebuild.

Use `$robin-carousel` and the canonical
`00_identity_output/linkedin/carousel_pipeline/` harness. Read its instructions,
reuse templates, produce **6–12 pages** (this is narrower than the skill's normal
range), PDF + caption + source/claim packet. Lead with the story's reversal,
include a real explanatory diagram, inspect every page and a phone-width view,
and record the hash-bound semantic/visual review before package. Append the
normal learning event. Publish the reviewed PDF and caption download on the
story page; keep private production context out of GitHub. Website distribution
is authorized; posting/uploading to LinkedIn/Medium is not inferred. Social URL
remains null until a real platform publication receipt exists.

### Finish receipt

Save a private JSON under `autonomy/runtime/` with `jobId`, `kind`.
For taste/Intelligence include `reviewPeriod` matching the job suffix and
`coverage.memory`, `.pinned`, `.recent`, each with `status: READ`, actual
`sources`, sampled dates and limits. Taste receipt also names/hash-binds the
preference snapshot. A missing source stays UNKNOWN, not READ.
For public jobs include exact 40-character source `commit`, `routes` (site-relative
canonical paths), `assets: [{path: public/..., sha256: ...}]`, and evidence-backed
`gates: {tests, seo, mobile, githubVerify, cloudflare}` all true. Keep actual
test logs, PR/build URLs and review notes beside it. Binary additionally needs
`lane`, `carouselPages`, `carouselReviewSha256` and the PDF in assets.
`finish` re-fetches pinned GitHub and live bytes plus route canonical/schema
before recording COMPLETE. Never substitute an assertion for tests or review.

## Release and recovery

Task-owned branch/PR → required verify PASS → protected main merge → existing
Cloudflare Workers Builds → live verification. Website AGENTS overrides older
direct-Wrangler runbook language. Never widen scopes or change DNS/Routes,
bindings, secrets, repository/account settings or Git identity. Private runtime,
chat sources and preference snapshots never enter public GitHub/site output.

Rollback through a scoped PR and restore the prior policy/schedule; preserve
immutable source, job state and receipts. Do not reset Telegram cursors.

## Asymmetry

BTC Probability Atlas and HK IPO Blind Box belong under Asymmetry with Model
Olympics. Preserve legacy URLs through redirects. The door remains manual
until the first successful loop is verified; this publisher cannot authorize
trading or silently turn on existing financial runners.


## Research handoff — owner update 11 November 2026

The weekly Intelligence and Thursday Open Council cadences and procedures stay
unchanged. A newly verified playable Intelligence release now opens a separate
private Research kickoff and invites Robin through the existing owner Telegram
channel. This does not authorize paid calls, new empirical runs or publication.

For every new weekly experiment, register it in
`src/data/research-programme.json` with its week, one-line question, research
direction and actual maturity. Both hubs render every entry; never truncate the
Research list or hide older seeds behind a filter or archive. Keep existing game
routes, source folders and frozen evidence intact. Add councils to the same
public catalogue when they are actually published, preserving their own workflow.

`research_handoff.py` queues a source-receipt-keyed `research:` job only after
Intelligence `finish` has verified the committed and live artifact bytes and
release gates. Reconciliation can recover an interrupted queue write. It excludes
pre-11-November completions, does not reopen DONE games, and uses the existing
locked downstream ledger and worker. No new scheduler or poller. The parent
release remains COMPLETE if notification delivery is UNKNOWN.

The kickoff worker reads the actual source method, assumptions and results,
then drafts one small falsifiable investigation. Include these Markdown headings:
`Seed and evidence`, `Rival explanations`, `Falsifiable question`, `Study design`,
and `Robin joins`. Explain what is scripted and what is measured with real
models; propose baselines, fixed budgets, held-out seeds, metrics, a null result,
sensitivity checks, expected failure modes and what could reverse the result.
Keep the ending open for Robin. A protocol draft is not a completed study.

Save `kickoff.md` inside this research job's existing private runtime folder. Its
finish receipt includes `jobId`, `kind: research`, the job's exact
`sourceReceiptSha256`, `packetPath` and `packetSha256`. Use the existing
`workflow.py finish` command. This completes a private kickoff only. Preserve
ANTresidency protocols and approval boundaries; do not run or publish proposed
studies until their authority is established in the individual project.

Notification uses the existing configured publisher bot and owner chat plus
`delivery-once.mjs`. It reports the verified playable link and invites Robin to
choose or challenge the next question. Confirmed sends are reused; ambiguous
sends stay UNKNOWN and require message-ID reconciliation, never blind resend.
A missing channel is an explicit coverage gap; report it through the existing
app heartbeat as a meaningful delivery failure. No notification for historical
backfill, unchanged pending work or speculative game ideas.

If the currently released website has no shared catalogue yet, retain its existing
Intelligence discovery link and leave pending page-layout work private. The
Research kickoff and invitation do not depend on publishing that pending design.
