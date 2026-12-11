# Short Willow briefs — 11 December 2026

Use Operation Willow Editorial Skill v1.1. The writing packet carries one
question, the decisive verified facts, material limits and public source
links. Codex keeps detailed evidence, factual review and release checks
in the existing private records.

## Daily Action Item and Daily Special

> Teddy, turn the attached research into today's Ouroboros article, following Operation Willow Editorial Skill v1.1. Find the most fascinating insight. Tell a compelling discovery story for an intelligent human reader. Let the substance determine the length (500–3,000 English words). Return the complete English Markdown manuscript with sources.

For a new first draft, run
`python3 daily_briefing/bin/teddy_broker.py prepare --id REQUEST_ID --facts FACTS.md`
from the website root. The broker supplies the prompt above. If a packet
already exists, resume from its frozen bytes and receipt. For a substantive
author correction, use a new revision ID and a precise `--request REQUEST.md`.
Formatting repairs stay with Codex.

## Daily Brief drafting prompt

> Teddy, write today's Ouroboros Daily Brief from the attached verified facts, following Operation Willow Editorial Skill v1.1. Find the surprising signal behind each story. Explain why it matters to Robin. Write with clarity, elegance, intellectual depth and economy. Return the complete English Markdown manuscript.

Use this wording when asking Teddy to draft a Daily Brief from verified
facts. The existing scheduled handoffs are the Action Item and Special.
The Daily Brief keeps its current sourcing, eight slots and four-language
release checks. For LinkedIn adaptations, aim below 250 words when practical
and use the existing LinkedIn approval process.

# Direct Teddy connection and ordered fallbacks — 7 December 2026

Robin authorized this order for Daily Action Items and Daily Specials:
**existing Teddy Chat → Safari in the same Chat → OpenAI `chat-latest` API**.
This supersedes yesterday's connection-unknown finding and blanket API-fallback
prohibition. Editorial prose stays with the conversational writer; Codex handles
public evidence, separate factual review, faithful translation and release.

A real app send/read round trip succeeded on December 7: Teddy returned the
unique requested receipt and confirmed receiving it in the existing conversation.
The exact request and assistant reply are preserved privately. Delivery had
also been confirmed by Robin. Use the existing supported app send/read tools;
`wait_threads` is a Codex-task wait, not proof of a ChatGPT reply. Read the actual
assistant response after a bounded interval, matching the request, date and topic.
Do not confuse a send acknowledgement, old message or summary with a new reply.

## Automatic Teddy handoff — 7 December 2026

The existing 08:30 app heartbeat relays Daily Action Item and Daily Special
requests to the existing Teddy Chat. Robin does not have to pass messages
between the publisher and Teddy. The publisher workers keep sole ownership of
facts, selection, translation, release and their existing locks.

- When a worker has verified and cleared its fact packet for Chat, run
  `python3 daily_briefing/bin/teddy_broker.py prepare --id REQUEST_ID --facts FACTS.md`
  from the website root. Use `ouroboros-YYYYMMDD-action-signal-5-r1` or
  `ouroboros-YYYYMMDD-special-signal-N-r1`. Use the same ID and exact files on
  retries. Use a new revision only for substantive author corrections.
  Request a complete English Markdown article with an H1 and a source list.
  The command returns the request ID and hash. The artifact lives at
  `daily_briefing/YYYYMM/YYYYMMDD/work/teddy-broker/REQUEST_ID/`.
- The app heartbeat services outstanding packets while the daily worker and,
  when due, the downstream Special work. Use the existing supported app send
  and read tools. View the Chat first and reconcile any matching request.
  Reserve a send only once, after verifying public clearance and confirming no
  matching request is present and the Chat is idle. Send the exact prompt
  returned by the helper. Repeated reservations require readback instead of
  another send. A completed matching turn is captured into the same folder
  as `response.md` and a private raw evidence envelope. An acknowledgement,
  an unrelated reply, or potentially clipped text does not satisfy the gate.
- The existing worker waits or resumes from the private `response.md`.
  It verifies the receipt, audits facts separately, normalizes formatting
  locally, translates and uses the established publication checks. For a
  temporarily unavailable app, leave the request in place and use the
  existing retry and delay handling. Do not substitute a technical writer.
  Use the existing fallback order only within its prior authority.
- Preserve the existing schedule, date and Special ownership, historic
  publications and attempts. Keep all handoff artifacts private. No new
  recurring service, chat, schedule, or approval step.


## Formatting normalization — 7 December 2026

Codex makes deterministic formatting fixes locally. Never return an article to
Teddy for formatting alone. Preserve the original and the author's title, prose,
meaning, emphasis, link labels, URLs and ending. For known Chat rendering
artifacts, convert rich-link tokens to Markdown and remove serialization escapes
before terminal periods. Record the before/after body hashes and replacement
counts in the existing source receipt. `teddy_editorial.py` checks that the
publishable body differs only by the recorded replacements. Send substantive
factual or editorial changes back to Teddy.


## Keep the existing publisher moving

- The date-owned worker prepares the verified public fact packet. The app caller
  can broker the conversational authoring while monitoring that worker: it does
  not independently research, ingest, release or race the owned daily branches.
  If the native worker cannot use app tools, it records the exact request/facts
  path and hash in its existing private dated work/status. The app sends that
  packet to Teddy and saves the genuine response into the agreed private handoff
  path. One writer per request/response path; the worker resumes existing checks.
  Use the existing date owner and private artifacts, not another queue service,
  scheduler or daemon. An app-bound connection is not automatically a headless
  CLI connection: the standalone MCP probe returned an app-pipe error; no global
  MCP setting or account permission was changed.
- Ask Teddy to tell the story from the verified packet in 500–3,000 English
  words, sized to the story. Keep the shared conversation context. A concise
  topic/request identifier stays in the private envelope, outside the article.
  Preserve the actual complete manuscript. If retrieval truncates it, use a
  complete Teddy manuscript PR or supported complete copy; never reconstruct it.
- For a missing reply, inspect the actual Chat/session and reconcile a pending
  send before retrying. Safari is the first fallback and should nudge the same
  conversation, preserving its context and unrelated tabs. Current Safari was
  running, but native control returned AppleEvent errors and the CUA helper
  could not start. That fallback is not yet proven in this session; do not alter
  browser security/account settings to force it.
- If both Chat routes fail, Robin authorizes `chat-latest` through the official
  OpenAI Responses API. This is an **API editorial fallback**, not a claim to
  inherit Teddy's Chat memory. Supply the public fact packet and approved public
  examples (#427–429), not private transcripts or invented shared history.
  Use an existing approved project credential; new credential provisioning is
  a real access gate. No usable key was found in this session and no API request
  or charge was made because the direct Chat round trip succeeded. Do not report
  the API route as tested. Preserve the raw API response, requested and returned
  model, actual usage, fallback attempts and unchanged manuscript privately.
- Reuse a completed response on release retries. An uncertain send/timeout is
  reconciled before another paid or conversational request. Technical agents
  never silently replace the writer or rewrite approved prose. A material fact
  error goes back to the writer; factual review and existing release gates stay.

The current app connection works. Historical source gaps and failed probes stay
recorded honestly. Preserve all schedules, locks, historical DONE, publication
safeguards, financial boundaries and the separate Research/Council workflows.

---

# Current editorial authority — 6 December 2026

Robin appoints **Teddy (ChatGPT Chat)** as the editorial author of new Ouroboros
Daily Action Items and Daily Specials. This supersedes every earlier author,
provider relay and fallback instruction below. The purpose is discovery, insight
and intellectual enjoyment. Tell the discovery story in an inspiring, positive,
sharp and elegant voice. Technical agents must never rewrite approved prose.
PR #427 is the owner-selected editorial reference.

Codex retrieves evidence, checks facts separately, reviews translation fidelity,
implements artwork and pages, tests, merges and verifies deployment. Preserve
Teddy's title, body, rhythm and ending verbatim. A material factual issue holds
release and returns to Teddy as a precise correction request. Keep earlier
originals and each genuine author revision. Translate faithfully; do not turn
translations into a technical rewrite. Internal audit labels stay private.

## The simple handoff

1. The existing date owner prepares a concise, publicly cleared fact/source packet.
2. Teddy writes in the existing authorized ChatGPT conversation, or provides a
   manuscript PR as in #427. Use supported app send/read tools only when they
   actually return the requested Chat response; record the genuine response and
   visible mode, or `unknown` when unavailable. A native Codex model or an API
   model is not Teddy Chat. Never fabricate participation or silently fall back.
3. Save the original manuscript, source receipt, facts and separate Codex factual
   and translation review privately. Register with `teddy_editorial.py capture`
   and check the unchanged public English body before release. Source receipts
   identify the actual Chat response or exact PR revision and original file hash.
4. Use the same four-language, privacy, build, SEO, mobile, protected PR/verify,
   main/Workers Builds and exact live-byte checks. No new schedule or daemon.

Connection check on 6 December: list/read returned the actual Teddy conversation.
The send tool accepted one bounded test, but no corresponding response was
retrieved. The wait tool treated the ID as a Codex chat and could not resolve it;
the supported browser helper could not start. **Automatic Chat invocation is
unverified.** Do not call that test a successful connection or resend an uncertain
request. The simplest working conversational alternative is Teddy's manuscript
PR, followed by Codex's existing release flow. A human can ask Teddy in Chat;
Codex can retrieve the actual supplied response and handle all remaining work.
An independently built conversational agent would need its own identity and is
not a substitute for Teddy without Robin's new decision.

If Teddy text is unavailable, record the real access gap and HOLD the article
using existing retry/delay reporting; continue independent permitted work.
Preserve 08:30 start, 09:00 reference cutoff, 13:00 delivery target, existing date
locks, cadence and completion receipts. Do not reopen historical DONE editions.
The explicit correction in PR #427 is authorized separately. Research, weekly
experiments, Open Council, Diary and financial execution authority are unchanged.

Private operational commands (from the canonical website):
```
python3 daily_briefing/bin/teddy_editorial.py capture --date YYYY-MM-DD --run PRIVATE_NEW_REVISION --original ORIGINAL.md --facts FACTS.md --source SOURCE.json --audit AUDIT.json
python3 daily_briefing/bin/native_editorial.py check --date YYYY-MM-DD --run PRIVATE_NEW_REVISION --article PUBLIC_ARTICLE.md --require-publish
```
The native helper retains historical verification but refuses new native article
creation after this cutover. Capture does not invoke a model, publish, or assert
that an operator's provenance claim independently proves a provider response.
The operator must first inspect the actual source. Keep originals/receipts private.

---

# Historical editorial contracts (superseded for new writing)

# Daily Action and Daily Special — human-readable editorial relay

3 December 2026: public prose follows `PUBLIC_EDITORIAL_VOICE.md`. Tell the
discovery story for humans in an inspiring, positive, sharp and elegant voice.
Mention uncertainty when it matters; keep technical verdicts in internal records.
This changes prose, not the active model relay, factual checks or release gates.

Owner direction: 23 October 2026. Active for the next new daily editions, dated
24 October onward. Today's completed release and historical articles stay intact.
This supersedes older daily article length, rigid report-style opening/ending,
and forced investment-executive framing. It is not the Thursday Open Council,
the eight-signal Briefing, Action Flow, Binary calendar, Diary or evening check-in.

## The relay

1. **Codex: make the story intelligible.** Prepare a compact, coherent background
   narrative: who did what, when, why it matters, and what happened before it.
   Supply public primary-source links, dates, verified facts and material unknowns.
   Distinguish reported claims, interpretations, illustrative examples and actual
   tests. Do not pre-decide a moral or turn an open question into a safety manual.
2. **Teddy / ChatGPT: brainstorm and diverge.** Fresh standalone Chat mode in
   Robin's business account, preferred GPT-6-sol Instant when actually available.
   Record the visible model/mode; never claim an unseen backend identifier.
3. **Claude: hook and logic.** Pass Teddy's actual response plus the original fact
   packet. Find the interesting opening and a clear argumentative/story sequence.
4. **Gemini: engaging article.** Pass Claude's actual text plus the original fact
   packet. Aim for natural, human-readable prose, concrete background and a story
   worth following. No manufactured biography, quotes, facts or certainty.
5. **Codex: final factual audit, not a stylistic takeover.** Reopen load-bearing
   sources, check claims and links, repair unsupported certainty, and preserve the
   model's lively voice. Keep the change log private and source caveats in end notes. Translate the
   audited English canonical into the existing three complete native editions.

## October 26 update — light factual audit

Robin approved the minimally corrected October 26 essay with Gemini's original
ending and qualifications in notes. Apply this approach to future Daily Action
and Daily Special articles; the three provider prompts below stay unchanged.

- Preserve the final writer's storytelling, rhythm, metaphors, humor, concrete
  examples and ending. Do not replace an open ending with an editor's verdict,
  question, checklist or governance lesson. Background and entrepreneurial
  possibilities remain at the center when that is the story.
- Change prose only for a genuinely unsupported factual claim, misattribution,
  inaccurate number or date, broken source, privacy exposure or material ambiguity
  that would mislead the reader. Use the smallest correction that fixes it.
  Stylistic preferences and a different thesis are not factual defects.
- Put supporting caveats, evidence boundaries and methodological qualifications
  in a clearly visible end section, "Notes and sources". Keep essential factual
  corrections in the claim itself: a note cannot rescue a false headline,
  invented quotation or an invented deployment presented as reported news.
- Keep clearly introduced "Picture..." or "Imagine..." examples lively. Do not
  insert repetitive "fictional", "assumptions" or similar labels into the story;
  explain their status and implementation dependencies in the notes. A real
  product sharing a brainstormed name does not establish the imagined behavior.
- Use useful precision, not decorative decimals. Preserve material uncertainty
  in notes and do not turn conditional paper results into live outcomes.
- Keep untouched provider text, the minimally corrected draft, a side-by-side
  diff and a factual change log privately. Check that the original ending is
  unchanged unless a genuine factual issue requires a documented local fix.
  Record distinct body and notes hashes. Never manufacture provider participation.
- From October 26, mechanical sentence-pattern and punctuation quotas are
  editorial suggestions, not reasons to rewrite an approved voice. Source,
  privacy, four-language, length and protected-release gates remain mandatory.

## Exact simple prompts (unchanged)

Teddy:
`those are the facts and resources, brainstorm and diverge for council discussion`

Claude:
`Organize the above into a sharp article with a strong hook and clear logic. No more than 3000 words.`

Gemini:
`Generate an engaging, natural-sounding blog from the below. Tell the story. No more than 3000 words.`

Append the source packet and previous actual output as clearly labeled material,
not additional long instructions. Do not force contrarianism, a conclusion,
governance framing, section quotas or a minimum word count. The published English
article body, excluding frontmatter, must be nonempty and at most 3,000 words.
Brainstorming has no word target. Shorter is fine; do not pad. If the final draft
exceeds the ceiling, request one simple shortening pass and audit it. Full
translations preserve substance; do not impose English tokenization on CJK.
Existing source, language, privacy, metadata and protected release gates remain.
Useful actions can emerge naturally or sit in a companion artifact; do not bolt
a monitoring manual onto every story.

## Access, recovery and truthful provenance

Use authenticated supported browser UI, fresh chats outside old project context.
This authoring permission does not authorize browser scraping of the upstream
pinned Daily Brief reference or hidden endpoints. Never copy credentials, alter
account settings, pay for upgrades, impersonate a provider, or bypass limits.
Try once, check the actual UI/account/session, then retry once on a transient
failure. If still unavailable, the next available model takes the missing role
before its own role. Example: Claude does brainstorming then hook if Teddy is
unavailable; Gemini can perform all three stages separately if both are absent.
If no later provider can complete a remaining stage, Codex completes that stage;
if all three are unavailable, Codex performs brainstorm → hook → engaging article.
Record actual authorship, attempts and limitations. Never let provider downtime
silently become a missing daily publication or invent a provider response.

Save the fact packet, exact prompts, unedited responses, URLs, visible model/mode,
timestamps, hashes, failures/fallbacks and final audit privately:
- Action: its existing private dated work folder, under `editorial-relay/`.
- Special: `daily_special/runtime/DATE/editorial-relay/`.
Use 0600 files/0700 folders, keep browser/chat evidence out of public GitHub/site
output, and organize completed chats in the existing provider Editorial Labs
after capture. Resume completed stages; do not repeat them on a publishing retry.
The final audit records each role's actual provider, final article hash, word
count, source checks and corrections. A plan or open browser is not a completed
relay. Publication remains owned by the existing daily/Special worker and locks;
no new daemon, consumer or schedule. Keep the 13:00 daily delivery deadline.

## Verification

`daily_briefing/bin/editorial-relay.mjs` exports the exact prompts, role-preserving
fallback plan and date-aware length checks. Its tests cover every provider
availability combination and the 3,000-word boundary. Historical Action gates
retain their old 2,000–3,500 range; newly authored editions use no minimum.

## 中文

Codex 先把背景故事、来源与事实讲清楚；Teddy 发散；Claude 抓住开头与逻辑；
Gemini 写成自然、有趣、读得下去的文章；Codex 最后核查事实，不把文风改回机器报告。
提示词保持简单，不设最低字数，英文成稿最多 3,000 词。失败核查并重试一次，
再由后续模型接替缺失环节；全不可用时由 Codex 分三步完成并如实记录。
保留真实原文与私密凭据记录，不伪造模型参与，不改写已经完成的历史版本。
