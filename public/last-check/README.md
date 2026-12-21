# Where Should the Last Check Go?

A reproducible toy simulation about allocating a fixed inspection budget when a
visible risk list may miss surprises.

Run `node --test tests.mjs`, then `node batch.mjs --verify`. `results.json`
contains every outcome for seeds 1–512 across ten settings fixed before the
batch. All policies receive the same queue, visible scores, hidden defects and
inspection budget.

See `EXPERIMENT.md` for the frozen question, design and limits. This scripted
world is not an empirical test of AI or people. An empirical study is upcoming
and requires a separate protocol, approval and release.

