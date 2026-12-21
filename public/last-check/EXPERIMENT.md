# Where Should the Last Check Go?

## Frozen question

When a checker can inspect only a few items, when should the final inspection
follow the visible risk list, and when should it look somewhere the list may be
blind?

## Scripted world

Each seeded world contains a queue of items. Every item has a visible risk score
and an unseen underlying risk. A known-pattern defect is more likely on items
with high underlying risk. A surprise defect can appear anywhere, independently
of the score. Defects carry loss; inspection catches all loss on an inspected
item. Uninspected loss escapes.

All four policies see the same visible scores, receive the same inspection
budget and face the same hidden defects:

1. **Risk list** inspects the highest visible scores.
2. **Lottery** uses the seeded inspection lottery without looking at scores.
3. **One surprise slot** follows the risk list except for one seeded lottery
   draw from the remaining items.
4. **Spread out** inspects evenly spaced positions across the risk ranking.

No policy sees hidden defects before choosing. A policy cannot steer the seeded
lottery. Ties use stable item identifiers.

## Frozen evaluation

- Seeds: 1–512, with no exclusions.
- Ten settings fixed before the batch:
  default, no surprises, rare surprises, many surprises, weak signal, blind
  list, larger budget, one check, bigger queue and costly surprises.
- Primary outcome: mean escaped loss; lower is better.
- Supporting outcomes: caught loss, caught-loss share, defect catches and
  per-seed lead counts.
- Every setting uses matched worlds across policies.
- The complete per-seed outcomes are retained in `results.json`.

The default has 12 items, three inspections, a 20% known-pattern defect ceiling,
a 6% item-level surprise chance, an 80% accurate visible score and surprise loss
of eight units. See `batch.mjs` for every frozen setting.

## Interpretation boundary

This is a toy mechanism, not a study of people, organizations or AI systems.
Its risk scores are scripted, inspection is perfect and loss is known after the
run. A later empirical study would need its own protocol, approval and evidence.

