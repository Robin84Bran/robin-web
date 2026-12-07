# Bitfire Bitcoin Overlay Lab

[Portfolio case study](https://iamrobin.ai/asymmetry/bitfire-bitcoin-overlay-lab/)

Bitfire studies whether covered-call income can improve on holding Bitcoin
once foregone upside, trading costs and position management are considered.
Robin Xie defined the treasury objective and research questions, directed
validation and coordinated AI collaborators. She retained authority over capital
allocation and manual execution.

## System design

Public market observations are archived independently of strategy scoring.
The archive records capture coverage and verifies content hashes for replay.
The research simulator uses its own ledger. Production decision support
reviews market evidence and reconciles recorded manual lifecycle events.

## Validation record

| Evidence | Observed result | Scope |
| --- | --- | --- |
| Historical screening | Two years, roughly 1.53 million sampled option trade records, chronological development and holdout periods | No tested challenger passed all promotion criteria. Exact fills and historical roll paths were unavailable. |
| Walk-forward opportunity study | 3,288 scheduled scans, with about 24% evaluable in the primary analysis | Thresholds used strictly prior data. Missing observations and executable depth leave actual capital occupancy inconclusive. |
| Archive verification | A dated capture of 1,402 public option books reconstructed offline | Demonstrates replay for that capture. A chain capture spans time, and overall continuity remains unverified. |
| Forward simulation | A separate paper ledger records modeled lifecycle outcomes | Simulated accounting depends on fill and cost assumptions. |
| Production and manual pilot | Read-only deployment at the December 7, 2026 checkpoint. One historical manual cycle reconciled including fees. | The sampled cycle tests bookkeeping. Repeatable realized profitability remains unestablished. |

This repository contains portfolio documentation. The strategy implementation,
decision rules, account information and detailed trade evidence are private.
