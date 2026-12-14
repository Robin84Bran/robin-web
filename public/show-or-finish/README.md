# Show or Finish?

A reproducible toy simulation about the cost and value of progress updates.

Run `node --test tests.mjs`, then `node batch.mjs --verify`. `results.json`
contains every outcome for seeds 1–256 across ten predeclared settings.
`node stress.mjs --verify` reproduces a separately labeled exploratory overload
probe in `stress-results.json`; it is not part of the frozen batch.

The worker and helper always receive the same action capacity and seeded world.
A report uses one worker action and refreshes the helper's target. The policies
have the same report ceiling and differ only in timing. See `EXPERIMENT.md` for
the frozen question, design and limits.

This scripted world is not an empirical test of AI or people. An empirical
study is upcoming and requires a separate protocol, approval and release.
