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

What is the average slippage on a million-dollar order that never completely fits inside the order book?

On December 8, I began a 24-hour study of cryptocurrency liquidity across three major exchanges: Binance, OKX and Bybit. The idea was to compare the cost of buying and selling Bitcoin and Ethereum using two stablecoins that are both designed to represent the U.S. dollar: USDT and USDC.

By the following afternoon, the most interesting number in the study was one that could not be calculated.

Across 1,439 measurable minutes, not a single simulated \$1 million ETH/USDC marketable buy on OKX spot could be completed using the visible sell orders.

The corresponding ETH/USDT book accommodated the same simulated purchase in all 1,440 measurable minutes.

What average execution cost should we assign to the first result?

The answer is neither zero nor some extraordinarily large percentage.

The answer is that we did not observe a complete simulated fill from which to calculate it.

There is something fascinating about a blank cell in a financial table when the reason for its existence tells us more than a number ever could.

## A market is a staircase

When we look at the price of Ethereum on an exchange, we usually see a single number. Behind that number, however, sits an entire landscape of buyers and sellers.

Some people are willing to sell at the current best available price. Others are willing to sell only at a slightly higher price. Further up, there may be additional sellers waiting at progressively more expensive levels.

Together, these offers form the sell side of an order book, known as the *ask ladder*.

Imagine a market where several merchants are selling the same product. The first merchant has a small quantity available at an attractive price. If you want more than that merchant can supply, you must approach the next one, perhaps paying a little more.

For a sufficiently large purchase, you may need to visit many merchants.

An electronic order book works on a similar principle.

A small marketable buy may be satisfied entirely at the best available ask. A larger buy consumes that quantity and continues upward through increasingly expensive offers until the requested quantity has been filled.

This is often called walking the book.

The average price of the completed purchase is calculated by weighting each price according to the quantity acquired at that level.

In this study, simulated price impact was measured relative to the midpoint of the order book, halfway between its best bid and best ask.

The result is expressed in basis points. One basis point is one-hundredth of one percent. A price impact of ten basis points therefore represents 0.10% of the reference price.

But the staircase has an important property.

It can end before we reach the quantity we wanted to buy.

## One minute on December 8

At 16:11 Hong Kong time on December 8, 2026, the research captured two contemporaneous snapshots of the Ethereum spot market on OKX.

One book quoted Ethereum in USDC.

The other quoted Ethereum in USDT.

Both were examined using an offline simulation of a \$1 million marketable buy.

The difference was striking.

In the ETH/USDC book, the visible sell orders covered approximately 58.17% of the requested purchase. The exact recorded coverage was 58.16804925005175%.

The simulation reached the end of the displayed ask ladder before it could acquire the full requested quantity.

In the ETH/USDT book, the simulated purchase completed. Its recorded price impact was 11.79443322358864 basis points, or approximately 0.118%, before trading fees.

Looking at the liquidity available close to the midpoint revealed another important difference.

| OKX spot ETH at 16:11 HKT | ETH/USDC | ETH/USDT |
|--------|--------|--------|
| Requested simulated buy | \$1,000,000 | \$1,000,000 |
| Visible ask depth within 50 basis points | \$180,178.57 | \$2,563,673.83 |
| Requested quantity covered | 58.17% | 100% |
| Complete simulated fill | No | Yes |
| Full-fill simulated impact | Not available | 11.79 bps |

Within the same 50-basis-point price band, the ETH/USDT book contained more than fourteen times the displayed ask depth of the ETH/USDC book.

The two markets offered exposure to the same underlying asset. Their visible capacity to accommodate a large purchase was nevertheless remarkably different at that moment.

It is tempting to ask how much more expensive the USDC purchase would have been.

But that question assumes something the evidence does not establish: that the complete purchase was available in the first place.

No live order was placed. No exchange rejected an order. No capital was involved.

The simulation simply discovered that the publicly displayed sell orders did not contain enough quantity to complete the requested sweep.

That is a different kind of information from an expensive but successful execution.

## A whole day of missing averages

A single snapshot might capture an unusual moment.

The research therefore continued once per minute, from December 8 at 16:11 HKT through December 9 at 16:11 HKT.

For OKX spot ETH/USDC, the archive contained 1,440 valid order books. Of those, 1,439 also had the time-aligned stablecoin conversion input required to size the dollar-equivalent sweep.

The result persisted throughout those measurable observations.

| Simulated \$1 million spot order | Complete fills / sized minutes | Completion rate |
|--------|--------|--------|
| OKX ETH/USDC buy | 0 / 1,439 | 0% |
| OKX ETH/USDT buy | 1,440 / 1,440 | 100% |
| OKX ETH/USDC sell | 1,439 / 1,439 | 100% |

The median simulated impact of the completed ETH/USDT buys was 11.04 basis points before fees.

For ETH/USDC buys, there was no corresponding median full-fill impact. Not one of the sized simulations completed.

The sell-side result makes the discovery even more interesting.

The same ETH/USDC market accommodated every simulated \$1 million sell during its 1,439 measurable minutes.

Liquidity, it turns out, is directional.

A market may offer substantial capacity to someone wishing to sell an asset while offering much less capacity to someone wishing to buy it. Describing the market simply as liquid or illiquid would conceal that distinction.

In this sample, the specific constraint was the visible ask depth for a large ETH/USDC purchase.

The result does not mean that an actual trader could never have bought \$1 million of Ethereum using USDC on OKX. Displayed orders can change, disappear or refill. A real order can encounter a different market from the one captured in a snapshot.

What the study establishes is narrower and reproducible: none of the 1,439 sized buy simulations found enough quantity in the displayed book to complete the requested sweep.

That is already a useful discovery.

## Two dollars that are almost the same

There is another subtlety in comparing USDC and USDT markets.

Both stablecoins are designed to track the U.S. dollar, but they do not necessarily trade at precisely one-to-one parity with each other.

At the matched 16:11 HKT observation, the USDC/USDT midpoint was 5.45 basis points above parity.

In other words, one USDC was valued at approximately 1.000545 USDT at that moment.

The difference is small. At larger transaction sizes, however, small differences become economically meaningful.

On a notional amount of \$1 million, 5.45 basis points corresponds to approximately \$545.

That is an illustration of the scale of the stablecoin basis, not an observed conversion fee or an additional cost incurred by the simulated purchase.

The research used the same-minute USDC/USDT midpoint to convert the requested dollar size for USDC-quoted books. This helped establish comparable requested quantities while allowing the stablecoin deviation from parity to be reported separately.

Keeping these concepts distinct matters because several different economic effects can appear in a transaction involving stablecoins.

**Displayed depth** tells us how much quantity is available at visible price levels.

**Simulated price impact** tells us how far the weighted average price of a completed sweep lies from its own book midpoint.

**Trading fees** concern the charges imposed by the exchange when a transaction is executed. The aggregate simulated execution figures in this study exclude them.

**Stablecoin basis** describes the relative valuation of the currencies in which the markets are quoted.

A difference in stablecoin valuation is not automatically a trading fee. An attractive fee schedule does not create missing order-book depth. And a partial sweep cannot be assigned the execution cost of a complete purchase.

Each number answers a different question.

The challenge is to bring them together without accidentally treating them as interchangeable.

## The smaller orders tell another story

The million-dollar ETH/USDC result was the most dramatic observation in the study. But the comparison also revealed a broader pattern at a smaller transaction size.

For simulated \$100,000 orders, the original aggregate report found higher median matched-minute execution costs for USDC in all twelve spot comparisons.

These twelve comparisons covered three exchanges, two underlying assets and two transaction directions: buying and selling.

The largest signed median difference appeared in the Bybit Ethereum buy comparison.

Across 1,169 shared minutes in which both books completed the simulated \$100,000 purchase, the recorded median difference was 103.35 basis points, with the USDC-quoted market more expensive on the measured execution basis.

That is approximately 1.0335 percentage points before trading fees.

Here, unlike the million-dollar OKX ETH/USDC buy, there were completed simulated fills on both sides of the comparison.

That makes a cost difference meaningful.

The distinction between the two findings is important. One tells us about the relative cost of successful simulated executions. The other tells us about the availability of sufficient displayed quantity to complete the requested transaction.

A market can look inexpensive when we examine only its successful fills, particularly if the moments when it cannot accommodate the required size have quietly disappeared from the calculation.

For that reason, I find the completion denominator just as interesting as the median price impact.

A complete account of liquidity needs room for both.

## What one day can tell us

The experiment was deliberately modest in its interaction with the markets.

It collected public order-book data through REST APIs, using snapshots taken once per minute. All marketable buys and sells were simulated offline.

No exchange accounts, credentials, live orders or capital were used.

Across the research window, the raw archive recorded 32,467 valid observations from 36,000 attempted book requests.

The difference matters.

During the final 271 minutes, location restrictions prevented the collection of Bybit books and Binance perpetual books. Binance spot and OKX collection continued through the final minute.

The resulting comparisons must therefore be read with their actual coverage in mind. Different markets did not necessarily contribute the same number of observations.

Minutes without valid, time-aligned books or the required conversion midpoint were excluded from the sized denominators. A missing observation was not treated as an empty market. An incomplete simulated fill was not converted into zero slippage.

The aggregate research report and raw-archive coverage record were also frozen with SHA-256 digital fingerprints\:

- Aggregate report: `84f930d9e7596ccff9aa15095d54891dc6a978f4c5c1d7dbdf48b23a8232f47c`
- Raw-archive coverage record: `387e8e59a2141c7870cd398572cd4bc72e9821497b55f6a5376b7c6f54935071`

These fingerprints identify the preserved research artifacts and help establish whether their contents subsequently change. They are provenance receipts, not public download links or independent verification of the study.

The findings describe one collection window. They cannot establish a permanent ranking of exchanges, predict the liquidity available on another day or establish how a live order would have executed.

Markets are constantly being remade by the people and systems participating in them.

Yesterday's order book is a record of yesterday's opportunity, not a promise about tomorrow.

## The question I would ask before the price

One of the pleasures of this kind of research is that an apparently sophisticated financial question can eventually become quite simple.

Suppose we want to reproduce the comparison.

Begin with two contemporaneous public order books for the same underlying asset. Define a requested transaction size, use the corresponding stablecoin conversion midpoint where necessary, and walk each visible price ladder until the requested quantity is covered or the displayed levels run out.

Record whether the sweep completed and how much quantity was covered.

For completed sweeps, calculate the weighted average execution price relative to the corresponding book midpoint. For incomplete sweeps, preserve the incomplete result.

Compare completed executions over shared measurable minutes, retain the completion denominators, and report trading fees and stablecoin basis separately.

Repeat the exercise over other collection windows if the question concerns the persistence of the observed pattern.

The beauty of the method is that it allows the market to tell us something unexpected without requiring every observation to produce a conventional price-impact number.

Sometimes the most valuable result is that the intended comparison cannot yet be made.

At 16:11 HKT on December 8, two markets stood beside each other, offering the same underlying asset in two currencies that were almost equivalent.

One visible book accommodated a million-dollar simulated purchase. The other ran out of displayed offers.

Over the following 24-hour research window, that distinction persisted in every measurable buy simulation for the two respective books.

It left me with a different appreciation of what liquidity really means.

Before comparing the price of acquiring something, there is a more fundamental question: can we acquire the amount we are asking for, within the market we can actually observe?

A million-dollar order deserves a million-dollar answer.

Sometimes, the most informative answer is the one that leaves the average blank.

## Sources

- **Original research by Robin Xie\:** Read-only 24-hour BTC and ETH liquidity comparison across Binance, OKX and Bybit, December 8–9, 2026. Public REST order-book snapshots and offline simulated sweeps. This article is the first public narrative release of the aggregate original finding.
- OKX: [Order-book API documentation](https://www.okx.com/docs-v5/en/#order-book-trading-market-data-get-full-order-book).
- OKX: [Trading fee rules FAQ](https://www.okx.com/help/trading-fee-rules-faq).
- Editorial author: Teddy, ChatGPT, in collaboration with Robin Xie. Published as the [December 11, 2026 Ouroboros Daily Action Item](https://iamrobin.ai/ouroboros/202612/20261211/action_item/).
