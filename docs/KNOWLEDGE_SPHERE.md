# Knowledge Sphere

Owner-requested implementation of [Teddy’s design handoff](SITE_GRAPH_PROPOSAL_20261202.md).
The handoff was merged in PR #405. Robin approved the revised implementation for
publication on 3 December 2026. PR #406 uses protected main and the existing
production build; earlier preview holds are historical.

## Keep it small

The homepage opens with a deterministic 3D scene: spherical coordinates,
camera rotation, perspective, depth and pointer picking, rasterized with native
Canvas 2D. DOM labels and a complete HTML directory provide navigation. No Three.js,
framework migration, WebGL requirement, remote graph service or runtime dependency.
JavaScript loads near the section and drawing stops offscreen, in a hidden tab,
on interaction or when paused. Reduced motion starts paused. Vertical mobile
scrolling and browser pinch zoom remain native; horizontal gestures turn the sphere.
The initial scene reserves its enhanced layout, including phone controls, to avoid
a directory-to-globe jump. Missing Canvas/observer/module support restores the
complete open directory; one five-second recovery also handles a missing bundle.

Robin's revised direction places the name and softly masked watch portrait above
the sphere in one continuous night scene. The eight-door garden is replaced by
the sphere; the other pages retain their existing navigation. The full Now/Past
narrative remains in the expandable reading section below the map. Its English,
Chinese and Japanese owner-copy packet is preserved. Controls participate in the
existing language-change event without changing the translation service.

## One source of public work

The sphere refreshes on each normal publication build. It is a curated, rotating
selection, with links into the full libraries, rather than an expanding archive
of every page. The latest Diary link updates automatically. The newest three
playable weekly experiments enter immediately on their normal publication build,
independently of research maturity. They are ordered by ISO week, so an appended
catalogue entry works too. The week is an ordering label, never an extra wait for
an already playable release. Drafts and entries without an explicit playable
destination are excluded; built destinations must pass the existing public-route
checks. Upcoming games stay out until the weekly workflow registers their release.

The update mechanism uses the existing shared catalogues:

1. The weekly workflow registers the game in `research-programme.json` and its
   matching Kid chapter in `research-kid-edition.json`, as it already does.
   The Sphere matches their stable IDs and uses the chapter's actual `play` URL.
2. The same protected publication build adds the game to the recent window.
   A protocol or an upcoming study supplies no empirical-study star or link.
3. When research is published, the workflow records its real study URL in those
   same catalogues. The next normal build adds the study star and its explicit
   connection to the game. Each appears in the other's "Keep exploring" links,
   with the game/study connection placed first. On phones, that paired link stays
   visible with a full-height tap target while the unselected view stays compact.
   No Sphere-specific edit is needed.

Older games rotate into the complete Intelligence library as new weeks arrive;
existing research windows and pinned favourites remain. New sections and pinned
favourites are deliberate editorial choices. No second registry, scheduler,
poller, model call or maintenance service is introduced.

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
- Bounded windows cap the graph at 56 destinations, allowing future windows and
  Model Olympics alongside Robin's pinned diary/game/research destinations.
  Existing publishing builds refresh it automatically. No new scheduler or poller.
- Lines mean door/section membership or a recorded study/playable-seed relationship.
  They are navigation, not inferred causal dependencies or investment weights.

The Asymmetry landing page is an existing owner-selected navigation door with an
intentional noindex policy. Keep that explicit structural exception and its SEO
unchanged. Every other included destination must be publicly indexable. No private,
runtime, inbox, external or active-script URL is eligible.

## Maintenance and verification

Run the existing `pnpm run release:check`. The postbuild suite now includes
`scripts/tests/knowledge-sphere.test.mjs`: deterministic graph construction,
deduplication, valid edges, draft/future-edition/private-metadata exclusion, immediate play
discovery, the seed-to-published-study transition, ISO-week ordering across years,
actual seed mapping, and every built destination/fragment/fallback link in all four homepages.
Existing checks are retained. Publication schedules and workflow YAML are untouched.

Implementation: `KnowledgeSphere.astro`, `knowledgeSphere.ts`, `knowledgeGraph.ts`
and `knowledgeCopy.ts`. Inspector copy is text-only; search stays entirely local.

## Day and Night

One small sun/moon button sits beside the existing language control, from the
same shared markup. `BaseLayout` and the existing standalone-HTML build hook load
the self-hosted files in `public/theme/`, so future published pages inherit it.
The homepage and all Asymmetry routes default to Night. Other routes retain their
author's original palette. An explicit Day/Night preference persists locally and
wins on subsequent pages; blocked storage still permits switching for the visit.

Shared pages use the existing palette tokens. For standalone tools with their own
styles, alternate mode adapts CSS paint declarations in a reversible override;
it never edits original style sheets, images, canvas pixels, chart data, game
logic or scientific source. Supply Chain and PacMan already have native theme
engines: the universal button reuses their existing control, preserving chart/game
color semantics; their duplicate display control is hidden only when ours is ready.
About's decorative paper illustration has an owner-requested Night blend. This
single decorative image treatment does not apply to portraits or scientific media.
The globe remains a night-sky illustration in Day
reading mode. No blanket inversion filter, remote theme service or dependency.
The language client has only the wrapper-positioning change needed for the two
adjacent controls. Its translation policy, provider and privacy boundaries remain.

The initial theme is set before paint. The button is disabled until its controller
is ready. Keyboard access, native palette round trips, persistent cross-page
choices, blocked storage and the language panel are included in preview QA.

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
