---
title: "What Happened When a Tokenized Stock Campaign Ended"
date: "2026-12-03"
updated: "2026-12-03"
section: "Ouroboros"
series: "Daily Special"
lane: "RESEARCH"
tags: ["Programmable Finance", "Tokenized Stocks", "Market Liquidity"]
keywords: ["xStocks", "OKX", "X Layer", "Uniswap V3", "TTWOx", "liquidity incentives"]
categories: ["Research", "Financial Infrastructure"]
excerpt: "A $1,000 tokenized-stock quote improved sharply after one campaign ended, while overlapping incentives kept the deeper subsidy question open."
hero: "/daily-special/20261203/hero.png"
ogImage: "/daily-special/20261203/og.png"
canonical: "https://iamrobin.ai/ouroboros/202612/20261203/special/"
author: "https://iamrobin.ai/#person"
inLanguage: "en"
draft: false
translationReview: "PASS"
sourceSignal: 4
researchScope: "A bounded public-source and read-only onchain quote study of one X Layer USDG/wTTWOx pool across a named reward deadline. No wallet connection, transaction, trade, liquidity provision, capital allocation, company contact or underlying investment decision was executed."
artifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
evidenceSources: ["https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks", "https://web3.okx.com/earn/activity/xpoints-rwa-lp", "https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards", "https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards", "https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894", "https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints", "https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments"]
---
# What Happened When a Tokenized Stock Campaign Ended

A stock market usually brings to mind company shares, brokerage accounts and an exchange’s opening bell. Tokenized stocks bring a version of that experience onto a blockchain: digital instruments designed to follow the value of familiar shares, traded through infrastructure also used for cryptocurrencies.

That creates a practical challenge. A token needs someone ready to exchange it at a useful price. For a person buying a modest amount, the important question is how much their money will actually buy.

This is where a small pool connected to Take-Two Interactive, the video game company, offers an interesting story. Through November 2026, OKX promoted rewards for people supplying assets to trading pools on its X Layer blockchain. Several campaign deadlines converged on 1 December. We followed one pool across that boundary, asking what happened to a quote for 1,000 USDG.

Over the following two days, the quote became substantially better by our measure. Understanding what that improvement tells us requires looking at both the trading mechanism and the rewards calendar.

## How the trading counter works

The instrument in this pool comes from **xStocks**, a product of Backed/Payward affiliates that issues tokenized debt securities tracking shares or exchange-traded funds. xStocks says its instruments are backed one-for-one by the referenced assets in regulated custody. Ownership gives holders exposure through the security’s terms; shareholder rights remain with direct share ownership. Access also depends on geography.

Here, the instrument is wrapped Take-Two Interactive xStock, abbreviated **wTTWOx**. The pool pairs it with **USDG**, a dollar-linked stablecoin.

OKX operates a crypto exchange, wallet services and X Layer, the blockchain carrying this pool. **Uniswap V3** supplies the automated exchange mechanism. People called liquidity providers place assets into the pool and choose the price ranges in which those assets can be traded. They earn fees when trades use their liquidity.

Think of an exchange counter with stock arranged on shelves at different prices. A small purchase can draw from the nearest shelf. A larger purchase may reach farther along the shelves, collecting progressively less favorable prices. Providers decide which shelves to stock.

That analogy explains why the total value sitting in a pool tells only part of the story. What matters to a particular buyer is the supply available along the price range their order will travel through.

Rewards give providers an extra reason to stock those shelves. They can help a new market attract capital and offer better quotes. The commercial question follows naturally: **how much useful trading capacity remains once those extra rewards end?**

## A deadline with several moving parts

On 10 November, OKX announced **Boost X Liquidity Phase 6**, offering 250,000 USDG across eligible X Layer pools. The campaign ran through 1 December at 07:00 UTC, or 3 p.m. in Hong Kong. Eligible participants received rewards according to their share of fees earned.

A separate OKX xStocks campaign offered a share of $200,000 for liquidity added to listed pools through its campaign page. That campaign carried the same closing time.

These were amounts advertised across campaigns. The announcements alone establish the available reward budgets; individual earnings depend on eligibility and participation.

For our observation, we fixed one trading counter: the X Layer Uniswap V3 USDG/wTTWOx pool with a **0.05% trading fee**. We examined a single direction, spending USDG to receive wTTWOx, with 1,000 USDG as the main order size.

At 06:55 UTC on 1 December, five minutes before the deadline, the pool quoted about **3.86457 wTTWOx for 1,000 USDG**.

To understand that quote, we also asked how much 1 USDG would buy at the same recorded blockchain state. The small order provided a reference price for that moment. Relative to that reference, the 1,000 USDG order received **8.56% less wTTWOx per USDG**.

That gap is the measure of price impact used here. In everyday terms, it tells us how much the exchange rate deteriorated as the order grew from a tiny purchase to the chosen size.

At 07:05 UTC, five minutes after the deadline, we repeated the observation. Quotes for 1, 100 and 1,000 USDG all matched their earlier values exactly.

Across those ten minutes, the trading counter held steady. The observation captured the immediate boundary; a lasting change would require a longer view.

## Two days later, a much smaller gap

The next observation came on 3 December at 09:05:27 Hong Kong time.

The pool then quoted about **4.14519 wTTWOx for 1,000 USDG**. More significantly, the larger order received just **0.92% less wTTWOx per USDG** than the same-moment 1 USDG reference.

The measured price impact had fallen from roughly 8.56% to 0.92%.

The distinction between token quantity and price impact matters. The underlying wTTWOx price also moved during these two days, so the increase in tokens offered reflects more than the pool’s ability to absorb an order. Comparing each large quote with its own small-order reference helps separate the size penalty from the changing price level.

By that measure, the pool offered a substantially gentler exchange rate for the 1,000 USDG purchase on 3 December.

These observations came from read-only requests to X Layer’s public blockchain interface, using Uniswap’s quoting contract. The contract calculated the output available against the pool’s recorded state. All observations remained quote calculations, with funds stationary throughout.

The scope is deliberately specific: the exchange rate inside this pool, in this direction, at these moments. Network fees, bridging costs and wrapper redemption costs sit outside the calculation. Comparison with Take-Two shares on NASDAQ or prices on a centralized exchange would require separate measurements.

For the question we actually measured—how sharply this pool’s rate worsened with order size—the improvement was clear.

## The rewards continued across the boundary

The calendar supplies the crucial context.

At the same 07:00 UTC boundary on 1 December, OKX’s **Boost X Liquidity Phase 7** began. It offered another 200,000 USDG across eligible X Layer pools and was scheduled to continue through 4 January 2027.

The separate xStocks campaign also retained a **25% xPoints bonus through 20 December**. xPoints are participation points; any future value remains uncertain.

Then, when retrieved on 3 December, the live TTWOx pool product page still displayed an OKX bonus description and marked the product as having a bonus in its public page data. That supports a straightforward reading: the pool continued to be presented as incentivized. Establishing a particular provider’s actual earnings would require evidence specific to that provider.

So 1 December marked a transition between overlapping incentives. It gave us a useful observation of a campaign handover. A test of trading capacity after subsidies fully disappear requires a different window.

The broader promotional effort was substantial according to xStocks. In a partner case study published on 2 December, it said OKX had made more than $2 million in stablecoin rewards available across liquidity and trading campaigns. That figure comes from the issuer’s account of the partnership and carries that attribution.

Those rewards help explain why campaign timing deserves as much attention as the quotes themselves. An advertised ending can sit beside a new beginning, while participation bonuses follow a third schedule.

Our one-week checkpoint falls on **8 December**, five days after this article’s date. That later observation can extend the record. Answering the original subsidy question also requires a period in which the relevant incentives have genuinely ended.

For now, the discovery is encouraging and precise: two days after one named campaign closed, this pool offered a much smaller price penalty for a 1,000 USDG purchase, while overlapping incentives continued.

A tokenized market becomes more tangible when its promise can be expressed as an actual quote for a defined order. Here, that quote improved sharply. The next chapter is whether the shelves stay stocked when the extra rewards have run their course.

**Sources**

- [xStocks’ account of its OKX partnership](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks), published 2 December 2026.
- OKX’s [Phase 6 announcement](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards) and [Phase 7 announcement](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards).
- OKX’s [xStocks rewards campaign](https://web3.okx.com/earn/activity/xpoints-rwa-lp) and [TTWOx–USDG pool page](https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894), retrieved 3 December.
- Measurement infrastructure: [X Layer public RPC documentation](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints) and [Uniswap V3 X Layer deployments](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments). Quote observations used X Layer blocks 77339064, 77339664 and 77490890.
