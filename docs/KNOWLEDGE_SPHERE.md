# Knowledge Sphere

Owner-requested implementation of [Teddy’s design handoff](SITE_GRAPH_PROPOSAL_20261202.md).
The handoff was merged in PR #405. This implementation remains a private preview
until Robin approves the new homepage; merging its implementation PR into main
would trigger the existing production build.

## Keep it small

The second homepage section is a deterministic 3D scene: spherical coordinates,
camera rotation, perspective, depth and pointer picking, rasterized with native
Canvas 2D. DOM labels and a complete HTML directory provide navigation. No Three.js,
framework migration, WebGL requirement, remote graph service or runtime dependency.
JavaScript loads near the section and drawing stops offscreen, in a hidden tab,
on interaction or when paused. Reduced motion starts paused. Vertical mobile
scrolling and browser pinch zoom remain native; horizontal gestures turn the sphere.

The existing hero and eight doors stay unchanged. The full Now/Past narrative is
retained in the native expandable reading section below the map. Its English,
Chinese and Japanese owner-copy packet is preserved. New controls participate in
the existing language-change event without changing the language service.

## One source of public work

- Eight structural doors and a small explicit public destination allowlist live
  in `src/lib/knowledgeGraph.ts`.
- Current research and experiment windows come from `research-programme.json`.
- Study-to-game edges use the explicit published pairs in `research-kid-edition.json`;
  a study ID is never assumed to be a playable URL.
- The latest published council uses the existing public council registry.
- Latest English brief, Action and Diary links come from Astro collections.
  Draft and future-dated editions are excluded. Only title, public canonical,
  excerpt and publication date enter the projection; source provenance and bodies
  are never serialized into the graph.
- Bounded windows keep the graph below fifty destinations as the site grows.
  Existing publishing builds refresh it automatically. No new scheduler or poller.
- Lines mean door membership or a recorded study/playable-seed relationship.
  They are navigation, not inferred causal dependencies or investment weights.

The Asymmetry landing page is an existing owner-selected navigation door with an
intentional noindex policy. Keep that explicit structural exception and its SEO
unchanged. Every other included destination must be publicly indexable. No private,
runtime, inbox, external or active-script URL is eligible.

## Maintenance and verification

Run the existing `pnpm run release:check`. The postbuild suite now includes
`scripts/tests/knowledge-sphere.test.mjs`: deterministic graph construction,
deduplication, valid edges, draft/future/private-metadata exclusion, actual seed
mapping, and every built destination/fragment/fallback link in all four homepages.
Existing checks are retained. Publication schedules and workflow YAML are untouched.

Implementation: `KnowledgeSphere.astro`, `knowledgeSphere.ts`, `knowledgeGraph.ts`
and `knowledgeCopy.ts`. Inspector copy is text-only; search stays entirely local.

Private preview checks cover 1440/1024/768/390/375px, selection, filters, search,
drag, touch, zoom, pause/resume, keyboard links, retained narrative, four locales,
JavaScript/Canvas failure, blocked WebGL, reduced motion and offscreen suspension.
Measured budgets before release: <=12 KB gzip added JavaScript, <=20 KB gzip
added HTML, no added runtime dependencies. Local comparative timing is diagnostic,
not a prediction of production network performance.

## Release gate

Protected PR → required verify → **Robin’s preview approval** → main → existing
Workers Builds → exact live readback. Do not bypass the approval with a feature
flag, direct deployment or a change to production settings.
