---
title: "The Million-Dollar Order That Never Fit"
date: 2026-12-11
updated: 2026-12-11
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261211/hero.webp
ogImage: /action-item/20261211/og.webp
ledgerId: ORDER-BOOK-FILL-20261211
draft: false
categories:
  - Market Structure
  - Original Research
  - Stablecoins
tags:
  - order books
  - liquidity
  - USDC
  - USDT
  - Ethereum
keywords:
  - ETH USDC liquidity
  - ETH USDT order book
  - market impact
  - stablecoin basis
author: https://iamrobin.ai/#person
sourceAction: "2026-12-11 Daily Briefing, item 5"
visualHeadline: "THE ORDER NEVER FIT"
visualSubhead: "0 complete fills · 1,439 sized minutes"
visualFooter: "Ask whether the amount fits before averaging the price."
visualNodes: "SIZE|DEPTH|FILL|COST"
thesis: "The ability to fill the required amount comes before comparing the cost of successful fills."
excerpt: "A 24-hour public-order-book study found no complete simulated $1 million ETH/USDC buy on OKX across 1,439 sized minutes, while the matched ETH/USDT book completed every one."
canonical: "https://iamrobin.ai/ouroboros/202612/20261211/action_item/"
inLanguage: en
---
# The Million-Dollar Order That Never Fit

1,439 simulated million-dollar buys. Zero complete fills.

For 24 hours, my research examined the visible ETH/USDC order book on OKX spot. Every sized million-dollar buy simulation exhausted the displayed offers before reaching its target.

Meanwhile, ETH/USDT accommodated the same simulated purchase in all 1,440 measurable minutes.

Same asset. Different dollars. Radically different liquidity.

The experiment compared Bitcoin and Ethereum markets quoted in USDT and USDC across Binance, OKX and Bybit, using public REST snapshots and offline simulations. It used zero trading capital and involved zero live orders, accounts or credentials. Exchange rejection therefore falls outside the meaning of these results.

The most revealing result was a blank cell in the slippage table.

## A staircase with a final step

An order book lists quantities that buyers and sellers are willing to trade at different prices. A large marketable buy starts at the cheapest available selling price and climbs the ladder until it acquires the requested quantity of the asset or reaches the end of the visible offers.

For a completed sweep, we calculate the average execution price weighted by quantity and compare it with the book midpoint, halfway between the best bid and ask.

Ten basis points equal 0.10%.

An unfinished sweep poses a different question. The price of completing the purchase remains unknown.

## One minute on OKX

At 16:11 HKT on December 8, 2026, the two Ethereum spot books looked remarkably different.

| Simulated $1 million buy | ETH/USDC | ETH/USDT |
|---|---:|---:|
| Visible ask depth within 50 basis points | $180,178.57 | $2,563,673.83 |
| Requested quantity covered | 58.17% | 100% |
| Full-fill simulated impact, before fees | Undefined | 11.79 bps |

The exact recorded coverage for ETH/USDC was 58.16804925005175%. ETH/USDT completed at 11.79443322358864 basis points of simulated impact.

Within 50 basis points of the midpoint, the USDT book offered more than fourteen times the visible ask depth.

That distinction persisted across the study window, from December 8 at 16:11 HKT through December 9 at 16:11 HKT.

| Simulated $1 million spot order | Complete fills / sized minutes |
|---|---:|
| OKX ETH/USDC buy | 0 / 1,439 |
| OKX ETH/USDT buy | 1,440 / 1,440 |
| OKX ETH/USDC sell | 1,439 / 1,439 |

The median simulated impact for ETH/USDT buys was 11.04 basis points before fees. For ETH/USDC buys, the full-fill median remains undefined.

The sell result is especially interesting. Every measurable million-dollar ETH/USDC sell completed. The constraint concerned visible ask depth for buying.

Liquidity has a direction as well as a size.

## Two almost identical dollars

At that matched 16:11 minute, the USDC/USDT midpoint stood 5.45 basis points above parity, equivalent to 1.000545 USDT per USDC. On a million-dollar notional, that represents roughly $545 of relative valuation.

The study uses the contemporaneous stablecoin midpoint to convert the requested dollar size in USDC books. It reports the basis separately; the $545 illustration describes relative valuation rather than an incurred conversion charge.

Four distinct quantities matter: displayed depth, simulated impact relative to each book's midpoint, trading fees and stablecoin basis. A favorable fee schedule can change the economics of a completed transaction. Missing displayed quantity remains a separate constraint. All aggregate execution figures here exclude trading fees.

At $100,000, the sample also showed higher median matched-minute simulated costs for USDC across all twelve spot venue/asset/side comparisons.

The largest signed median difference appeared on Bybit ETH buys: 103.35 basis points, or 1.0335 percentage points, across 1,169 shared full-fill minutes.

Here both books completed the simulated purchases in the compared minutes. That makes a cost difference calculable.

## One day of evidence

The archive contains 32,467 valid observations from 36,000 attempted book requests. A location restriction interrupted Bybit and Binance perpetual collection for the final 271 minutes; Binance spot and OKX continued through the final minute.

OKX spot ETH/USDC supplied 1,440 valid books, of which 1,439 had the same-minute conversion input required to size the sweep.

To reproduce the method, collect matched public snapshots, size the requested base quantity using the contemporaneous conversion where required, sweep the visible ladder and record completion and coverage. Calculate midpoint impact for complete sweeps and compare costs over shared measurable minutes. Exclude invalid or misaligned observations from the sized denominators. Preserve incomplete sweeps as incomplete, with their full-fill cost undefined.

The archive's frozen SHA-256 fingerprints preserve the provenance of the aggregate report and coverage record:

- Aggregate report: `84f930d9e7596ccff9aa15095d54891dc6a978f4c5c1d7dbdf48b23a8232f47c`
- Raw-archive coverage record: `387e8e59a2141c7870cd398572cd4bc72e9821497b55f6a5376b7c6f54935071`

These are provenance receipts. The underlying artifacts remain separate from this public narrative.

Orders can move, cancel or refill between snapshots. Live execution, permanent venue rankings and future market conditions remain beyond what this single day establishes.

Still, one day revealed a beautiful distinction. Two books offered the same asset in nearly equivalent currencies, yet only one displayed enough asks for the requested million-dollar purchase.

**Before comparing the cost of liquidity, establish whether the required quantity exists in the market you can observe.**

## Sources

- Original research by Robin Xie: read-only 24-hour BTC and ETH liquidity comparison across Binance, OKX and Bybit, December 8–9, 2026. Public REST order-book snapshots and offline simulated sweeps. This Action Item is the first public narrative release of the aggregate original finding.
- OKX: [Order-book API documentation](https://www.okx.com/docs-v5/en/#order-book-trading-market-data-get-full-order-book).
- OKX: [Trading fee rules FAQ](https://www.okx.com/help/trading-fee-rules-faq).
- Editorial author: Teddy, ChatGPT, in collaboration with Robin Xie. [December 11, 2026 Ouroboros Daily Action Item](https://iamrobin.ai/ouroboros/202612/20261211/action_item/).
