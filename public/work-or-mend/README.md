# Work or Mend?

A dependency-free, seeded workshop game about a small maintenance question:
when does a repair earn back the work it delays?

## Rules and matched budget

Three abstract machines begin with equal health. Every policy gets one action
per turn: make one delivery or mend one machine. Work causes wear. Seeded shocks
can damage one named machine after the action. A machine at zero health needs
the chosen number of emergency-repair actions before it can work again.

- **Keep working** makes deliveries whenever any machine is ready. It repairs
  only when all three are down.
- **Mend on schedule** uses every sixth turn for maintenance when something is
  damaged.
- **Protect a spare** mends when fewer than two machines are ready or a working
  machine crosses the reserve threshold.
- **Flip a coin** is a seeded, learning-disabled random baseline. When both
  actions are possible, it chooses repair with the declared probability.

All policies start equally and receive the same shock time, target and damage.
They see current machine state and past events, never future shocks. Maintenance
is not free: every repair consumes the same one-turn budget as a delivery.

## Try first

Run the defaults, then choose **Quiet workshop**. In that setting, uninterrupted
work has room to lead. Next choose **Frequent shocks** or make emergency repairs
slower. Watch whether early maintenance recovers more work than it delays.

## Reproduce

Node 22+; no dependencies or network:

```sh
node --test tests.mjs
node batch.mjs --verify
```

`results.json` retains ten settings × seeds 1–256 × four policies: **2,560
matched worlds / 10,240 policy outcomes**. The browser imports the exact model
used by the batch.

## Frozen results

Mean deliveries across seeds 1–256:

| Setting | Keep working | Scheduled | Protect spare | Random |
|---|---:|---:|---:|---:|
| Default | 117.863 | 117.793 | **124.164** | 89.113 |
| Quiet | **160.000** | 134.000 | **160.000** | 91.941 |
| Frequent shocks | **112.238** | 108.762 | 109.535 | 85.047 |
| Quick emergency | **135.191** | 131.852 | 124.215 | 89.117 |
| Slow emergency | 95.477 | 99.957 | **124.043** | 89.082 |

At the defaults, scheduled care and keep-working produced nearly identical
output, while scheduled care reduced mean breakdowns from 23.254 to 18.387.
Protecting a spare averaged 0.066 breakdowns and led the delivery count. That
ordering reversed in the frequent-shock and quick-emergency settings. These are
consequences of the declared rules, not measured maintenance advice.

## Parameters

| Control | Meaning |
|---|---|
| Seed | Replays shock times, targets and random-baseline choices |
| Work wear | Health removed from the working machine after each delivery |
| Shock chance | Per-turn chance of a fixed-damage shock |
| Shock damage | Health removed from the shock's seeded target |
| Emergency repair | Repair actions needed after health reaches zero |

## Limits

This is an original scripted teaching mechanism, not a maintenance forecast,
robot benchmark, biological model, production architecture recommendation or
trading system. “Health,” shocks and repair times are assigned integers. Equal
turns do not establish equal engineering cost, labour, energy or capability.
The policy names describe rules, not intelligent agents, and none learns.

No empirical model study has run. The Research programme records that follow-up
as upcoming.
