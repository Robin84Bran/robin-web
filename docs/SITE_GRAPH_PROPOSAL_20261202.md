# I AM ROBIN · Knowledge Sphere
2026-12-02 | Design proposal, not implementation or release approval

## Decision
Make the second homepage section a genuine interactive 3D spherical site map. Reduce visible prose density without removing owner-approved narrative or accessible navigation. The visitor should discover connections, not confront a directory of projects. Preserve the hero, existing eight doors, canonical URLs and approved multilingual copy. Offer the existing Now/Past narrative in a compact expandable reading section, subject to owner approval.

## Evidence
- [Live homepage](https://iamrobin.ai/): eight domains, evolving identity map, existing motion and long narrative.
- [Supply-chain map](https://iamrobin.ai/intelligence/supply-chain-map/): research interface with issuer exploration, policy simulation, dated evidence and distinct capability/cash flows. This is an example of a destination, not content to duplicate in the homepage graph.
- [README](../README.md) and [package.json](../package.json): static-first Astro, TypeScript, pnpm, Cloudflare production deployment from main, shared HomeStory, global language control, existing privacy and release gates. No React or Three dependency currently declared. Earlier React/Next suggestion is superseded by this repository inspection.
- Review scope: homepage, supply-chain page and repository documentation/manifests; full route inventory and performance baselines remain implementation work.

## Visual concept
A floating, slowly rotating spherical constellation, centered on I AM ROBIN. Eight domain anchors: Identity, Asymmetry, Meaning, Research, Ouroboros, Binary, Intelligence, Network. Place curated public pages and selected public topics around them. Use fine connecting lines, readable labels, restrained ivory/navy/gold or the existing Zen palette. No neon, no random physics soup. Favor deterministic spherical coordinates and stable clusters; a real 3D camera, drag and zoom, not a flat diagram pretending to be 3D. Keep labels legible by showing a limited subset at rest and expanding on focus. Motion pauses on interaction, offscreen, hidden tabs and reduced-motion preference.

## MVP
1. Inventory actual public canonical routes and metadata; identify 30–50 meaningful destinations as a starting budget, not a quota. Domain anchors link to their existing pages. Example candidates: public BTC Cycle Hypothesis, supply-chain map, published research and public learning experiments; verify each destination before inclusion.
2. Generate a deterministic public graph at build time using existing Astro metadata/content collections and explicit public allowlist. Nodes: id, label, type (domain/page/topic), domain, canonical URL where applicable, short public summary, tags, locale label where available. Edges: belongs_to, references (actual public links), related_to (explicit curated or documented shared tags). Distinguish editorial associations from factual dependencies; no invented relationships or weights.
3. Implement a lazy-loaded Astro/TypeScript component. Prefer a lightweight native implementation or a vetted minimal Three.js dependency if genuinely necessary; do not migrate frameworks or add services. Compare bundle/runtime cost against existing canvas approach. Make the graph data and HTML fallback available without WebGL. No new background network calls, credentials, or trackers.
4. Interaction: slow rotation, drag to rotate, tap/select to inspect, explicit Open page action, domain filter, search, focus connected nodes, reset and pause. Keyboard-accessible list mirrors destinations. Mobile touch must not trap page scrolling. Preserve meaningful DOM labels and language behavior; canvas text is not translated by the existing provider, so use DOM labels or reviewed locale strings.
5. Use a public-only graph source. Never traverse private repos, unpublished research, runtime logs or personal records. Do not infer public authorization from existence of a file. Exclude drafts, noindex routes, private metadata, secrets and duplicate locale aliases. New public pages may enter the graph through reviewed metadata and allowlist validation. No private sources in generated JSON, previews or search index.

## Acceptance / release
- Preview screenshot and short interaction recording on desktop and mobile, plus no-JS, blocked WebGL, keyboard and reduced-motion checks.
- Verify each graph destination resolves, no orphan nodes or invalid edges, deterministic builds, no private leakage, preserved canonical/hreflang/SEO and language control.
- Measure before/after transfer size, loading performance and frame rate; propose explicit budgets against baseline before release. Avoid blocking initial hero rendering.
- Run existing pnpm release:check and production audit plus targeted graph tests. Preserve automation cadence, historical artifacts, existing motion and publication boundaries.
- Owner review of actual preview before any homepage replacement or production deploy. Main triggers Cloudflare deployment. Record approved release in docs/WEBSITE_VERSIONS.md with actual receipts. Follow existing local/GitHub continuity rules.
- Keep phase 2 (camera flights, timeline, richer topic exploration) out of MVP unless separately approved.

## Separate editorial opportunity: six posts from one public research map
The map is a reservoir, not a single article. Draft six independent 150–250-word posts, one thesis and one visual each, linking back to the public map. Proposed sequence, roughly two per week over three weeks (not a scheduled posting commitment):
1. Decoupling is not a divorce: the entangled regional network.
2. The missing middle: Taiwan, Korea and Japan.
3. Remote compute as a policy boundary: verify the dated official rule before writing.
4. UNKNOWN is not nonexistent: evidence gaps vs absent relationships.
5. Rewiring is not switching off: substitution paths, timing and uncertainty.
6. Follow the chips, then the money: capability and reverse cash flows; no undisclosed amounts inferred.

Use existing public evidence only; independently check each claim and source date. Do not expose unpublished models or private research. No autonomous posting or schedule changes authorized. Keep this editorial track independent of the graph implementation.

## Handoff
From: Teddy / ChatGPT (design review)
To: Codex (implementation lead)
Authority: proposal only; owner approves design/release.
Next action: inspect actual routes and HomeStory, return a minimal prototype and preview, not a lengthy architecture document. Avoid unrelated changes.
