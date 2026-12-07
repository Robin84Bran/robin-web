# From daily signals to a growing research programme

Verified configuration: **30 November 2026 · Asia/Hong_Kong**.
This is the map of the existing workflows, rather than a new scheduler. The
website is static; the private Studio workers do the work and publish through
protected GitHub and Cloudflare builds. A due job is not a completed publication.

```mermaid
flowchart TD
    D[Daily start · 08:30 HKT] --> S[Verify eight public-source signals]
    S --> O[Ouroboros: Briefing + Action Flow + Signal 5]
    O --> X[Daily Special · at least four verified issues per week]
    X --> B[Distinct BUILD / INVEST / JOY story + reviewed PDF]
    M[Monday BUILD · Wednesday INVEST · Friday JOY] --> A[Approved editorial queue and due archive promotion]
    A --> O
    W[One Intelligence job per ISO week · due Monday] --> I[Playable experiment + source + Kid edition]
    I --> V{Protected release and live verification}
    V --> K[Source-bound Research handoff + owner invitation]
    K --> C[Claude Opus 5.5 · research agenda and protocol review]
    C --> P[Codex · agreement, freeze, implementation and measured study]
    P --> R[Claude · results and page review]
    R --> G{Accepted evidence + protected release + live checks}
    G --> H[Research study + game links + both hubs + Kid findings]
    H -. new question .-> W
    T[Thursday · 16:20 HKT] --> Q[Open Council · independent voices and open questions]
    Q --> J[Intelligence council library]
    O --> Z[Shared release gate: PR → verify → main → Workers Build → live bytes]
    B --> Z
    H --> Z
    J --> Z
```

## What runs, and when

| Workflow | Trigger in HKT | What it produces / boundary |
| --- | --- | --- |
| Daily Ouroboros | Every day 08:30; reference cutoff 09:00; core delivery deadline 13:00 | Eight-signal Briefing, Action Flow and Signal 5 deep dive. Same-date ChatGPT reference is a lead when actually retrieved; public primary sources remain decisive. |
| Daily Specials | After the verified daily core; baseline Mon/Tue/Thu/Sat, with catch-up | At least four verified Specials per ISO week is the target. Each completed Special opens one distinct story/PDF job. |
| BUILD / INVEST / JOY | Mon / Wed / Fri editorial slots; the daily owner promotes due approved issues | The approved queue and evidence decide publication; `NO_ISSUE` is legitimate. These slots are separate from the additional Special-derived stories. Layout now lives in Ouroboros; stable article URLs and sources remain. |
| Special-derived story and carousel | Event: a Special is verified COMPLETE | One source-keyed BUILD, INVEST or JOY story, reviewed 6–12-page PDF and caption. Website delivery does not authorize social posting. |
| Weekly Intelligence | New ISO week, first eligible reconciliation on Monday | One new playable experiment, reproducible source/results, controls, limitations, Kid chapter and connected hub links. Runs after daily/Special priority, with existing retries. |
| Weekly Research | Event: a new playable release passes its live finish gate | Claude leads the question and independent reviews; Codex implements, measures and publishes accepted work. Four authentic Claude reviews and verified public delivery are required. Existing historical private kickoffs stay preserved. |
| Open Council | Thursday 16:20 | Independent model positions, Robin's real choices and an open discussion; its own existing workflow. |
| Taste review | One job per calendar month, within the existing ledger | Private source-backed interests/preferences; cannot change facts or authority. |
| AI Infrastructure review | First of month 14:30, reviewing the previous complete month | Evidence-led field note when the material clears source/privacy/editorial gates; no filler publication. |
| Publishing performance review | First of month 09:00 | Existing manual-first metrics request and append-only review; missing metrics stay unavailable. The older duplicate is paused. |
| Website recovery backup | Final day of March/June/September/December, 23:00 | Verified public-source recovery package through the existing backup workflow. |
| Content & Distribution check-in | Daily 20:30 window, existing bot | Personal one-action follow-through, independent of the automatically published Action article. |

### Weekly Intelligence has a due day, not a promised release hour

The period key is the ISO week. Monday's normal 08:30 daily cycle makes the new
week eligible; the existing bot runs it after daily and Special release work.
There is no separate fixed-hour Intelligence alarm. Retries and source-access
gaps can move the actual delivery to Tuesday or later. The verified live finish
receipt determines when it was published. The Research handoff begins after
that finish, so an unpublished toy never becomes an empirical result.

### Work-discussion handoff

When supported chat tools are available in the app but absent from the native
publisher, the app can pass genuine, hash-bound current-week work-message
samples through the existing private weekly job folder. The worker retains the
sample limits and rechecks the candidate before publishing. A source-access
recovery leaves earlier failures and retry limits intact; it creates no new
worker or schedule. Private conversations stay outside the website and GitHub.

### Other website-connected work

- **Meaning Diary:** its former daily 13:00 automation is paused. Owner-requested
  diaries still use the established publication workflow. This map does not resume it.
- **AI Supply Chain:** the map and Observatory have their own source and evidence
  workflow. A monthly refresh was requested, but this audit did not find a
  dedicated active recurring trigger for that specific map. The monthly AI
  Infrastructure review is a different task; it is not proof of a supply-chain refresh.
- **The Second Hand:** remains an editorial series. This audit found no dedicated
  active recurring automation for it; a series label alone is not a schedule.
- **Asymmetry:** BTC/IPO observations, Model Olympics and quarterly Flash Crash
  editorial drafts have separate project mandates. A draft or observation is
  not automatic homepage publication and never grants trading authority.

## Research grows from evidence

The 30 November extension uses the **existing** source-bound `research:` job,
date lock, downstream worker and retries. It does not create a research daemon.
Claude Code uses the existing subscription login and pins `claude-opus-5-5`.
An open desktop app does not prove the separate CLI is authenticated.

1. A verified playable release opens one source-bound job and the existing owner
   invitation. A retry reuses its job, artifact and receipt.
2. Claude reviews a compact text packet and chooses a falsifiable question.
   Codex drafts the protocol. Both agree before freeze, Git push and model runs.
3. Codex follows the existing research programme: local models first, independent
   code-scored truth, frozen analysis, a spend ledger and the existing USD 40
   project stop line. Individual project restrictions still apply.
4. Claude reviews rebuilt results and the page separately. A failed hypothesis
   may be publishable; unsupported evidence and unresolved validity failures
   must retain their limits. Three review rounds is the bound before escalation.
5. Codex publishes accepted evidence through the protected release process,
   checks live bytes and updates the study, game, both hubs and Kid chapter together.
   A private kickoff or drafted protocol alone cannot complete the new Research job.

The backend review helper has no tools or browser access. It records actual
model usage and untouched responses privately. Missing login, a wrong returned
model, refusal, timeout or ambiguous response holds the job; it never claims a
Claude review or silently substitutes a solo editor. Confirmed completed reviews
are reused; ambiguous sends require reconciliation before any retry. The
open-app route is an owner-authorized interactive recovery option, not an
unattended worker dependency or a claim that CLI authentication works.

## Verification and maintenance

- Public implementation mirror and contract: [scripts/autonomy](../scripts/autonomy/README.md).
- Native Claude review adapter: [claude_research.py](../scripts/autonomy/claude_research.py).
- Frozen period/source identities and job completion: [workflow.py](../scripts/autonomy/workflow.py).
- Discovery contract: shared catalogue, Kid chapters, game/study return links.
- Publication: task-owned PR, exact-head `verify`, protected main, existing
  Workers Builds, public canonical/schema/link and artifact-byte verification.
- Runtime state, chats, account metadata, preferences and review responses stay private.

Update this map when a verified schedule or handoff changes. Preserve past
receipts and workflow ownership; page rearrangement does not change cadence.


Editorial routing, 7 December 2026: the app-to-Teddy Chat round trip is verified. Use the existing Chat first, Safari in that conversation second, and owner-authorized chat-latest API third. The app can broker a dated private fact/response handoff for the existing native date owner; it never races that owner’s public branches. API fallback retains distinct provider identity and does not inherit Chat memory. See DAILY_EDITORIAL_RELAY.md. No schedule or service was added.
