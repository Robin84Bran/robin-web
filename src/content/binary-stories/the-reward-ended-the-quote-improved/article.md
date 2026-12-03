---
title: "The reward ended. The quote improved."
storySlug: "the-reward-ended-the-quote-improved"
date: "2026-12-03"
updated: "2026-12-03"
lane: "INVEST"
excerpt: "A tokenized-stock campaign reached its deadline, yet a $1,000 quote became much better. The reversal reveals why the reward calendar belongs inside any liquidity test."
hero: "/binary-stories/the-reward-ended-the-quote-improved/hero.webp"
ogImage: "/binary-stories/the-reward-ended-the-quote-improved/og.webp"
keywords: ["tokenized stocks", "market liquidity", "xStocks", "OKX", "Uniswap V3", "price impact"]
canonical: "https://iamrobin.ai/binary/stories/the-reward-ended-the-quote-improved/"
inLanguage: "en"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261203/special/"
sourceArtifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
carouselPdf: "/carousels/the-reward-ended-the-quote-improved.pdf"
carouselCaption: "/carousels/the-reward-ended-the-quote-improved.txt"
carouselPages: 7
draft: false
---

At 07:00 UTC on 1 December, a liquidity campaign reached its advertised finish line.

Five minutes before the deadline, 1,000 USDG bought about 3.86457 wrapped Take-Two xStock in one Uniswap V3 pool on X Layer. Five minutes after, it bought exactly the same amount.

Then the surprise arrived.

Two days later, the same 1,000 USDG quote had improved to about 4.14519 wTTWOx. More importantly, the penalty for placing the larger order had fallen from 8.56% to 0.92% against a one-dollar reference quote at the same blockchain state.

The reward ended. The quote improved.

That sounds like a clean victory for unsubsidized liquidity. It is not. The quote result is real, but the subsidy test never reached darkness.

## A quote is a walk across the shelves

Uniswap V3 does not keep one uniform pile of inventory. Liquidity providers choose price ranges in which their assets can trade. A small order may use the nearest available range. A larger order can travel farther, crossing more initialized price ticks and receiving a progressively less favorable exchange rate.

Imagine a shop whose shelves carry the same product at different prices. The first item is close to the counter. A larger basket reaches deeper into the shop.

For this observation, the route stayed fixed: USDG into wrapped TTWOx, a 0.05% fee tier, and a 1,000 USDG primary order. A one-USDG quote at the same block supplied the reference price. That same-block comparison matters because the referenced Take-Two price moved during the two-day window.

Before the deadline, the 1,000 USDG quote crossed 21 initialized ticks. On 3 December, it crossed four. The exact path through the shelves had become much gentler.

![A fixed 1,000 USDG order crossed fewer price ranges two days after the named deadline, while a second reward clock was already running.](/binary-stories/the-reward-ended-the-quote-improved/hero.webp)

Nothing traded. The observations were read-only calls to X Layer's public interface and Uniswap's quoting contract. They measured what the pool would return at recorded states, not what a wallet actually received after gas, bridging or redemption costs.

## The finish line had another clock behind it

The campaign deadline was genuine. OKX's Boost X Liquidity Phase 6 offered 250,000 USDG across eligible pools and ended at 07:00 UTC on 1 December.

At that same moment, Phase 7 began. It offered another 200,000 USDG across eligible X Layer pools and was scheduled to run through 4 January 2027.

A separate xStocks promotion added another layer. Its public campaign page continued to offer a 25% xPoints bonus through 20 December, and the TTWOx pool was still presented with a bonus on 3 December. xPoints are participation points; their future value is not guaranteed.

The calendar therefore looked less like a light switching off and more like a relay race. One baton reached the line as another left it.

That changes the meaning of the result. The improvement happened after one named campaign ended, but not after incentives disappeared.

## The reversal still teaches us something useful

The narrow finding is encouraging. In this pool, for this direction and order size, the measured price penalty became much smaller over two days. A defined onchain market offered a visibly better quote for a modest order.

The reversal also exposes a common research error: using one programme's end date as a proxy for the end of the economic mechanism.

Promotional liquidity can have several clocks:

- the announced campaign deadline;
- the next campaign's start;
- pool-specific bonus labels;
- participation points with their own expiry;
- the slower decision by each provider to move or retain inventory.

A study that watches only the first clock can produce correct measurements and the wrong story.

The right question is not simply, “Did the quote improve after the deadline?” It is, “Which incentives were still active when the quote improved?”

## The real test begins after the last reward clock

A clean retention test needs a window in which the relevant incentives have genuinely ended. It should preserve the same pool address, fee tier, direction, order sizes, one-dollar reference and market-hours convention. It should also confirm that the live product page no longer presents a bonus.

Then the observations can separate three possibilities:

1. providers keep useful inventory in place because fee income is enough;
2. liquidity thins once rewards stop;
3. the pool changes for reasons outside the campaign, including the referenced share price, provider repositioning or activity elsewhere.

One week later is not automatically one week without subsidies. A date is only a valid experimental boundary when the mechanism actually crosses it.

This is the larger discovery. Tokenized markets become understandable when the promise is translated into a quote for a defined order. But the quote is only half the receipt. The other half is the incentive calendar that helped create it.

On 3 December, the shelves were better stocked for the order we measured. The next chapter begins when the extra reward clocks truly stop.

## Sources and limits

This story draws on OKX's [Phase 6 announcement](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards), its [Phase 7 announcement](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards), the live [xStocks campaign page](https://web3.okx.com/earn/activity/xpoints-rwa-lp), xStocks' [OKX partnership account](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks), the [source Special](https://iamrobin.ai/ouroboros/202612/20261203/special/), and the documented [X Layer](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints) and [Uniswap V3](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments) infrastructure.

The three quote observations used X Layer blocks 77,339,064, 77,339,664 and 77,490,890. The result covers one pool, one direction, three moments and quote calculations only. It excludes gas, bridging, wrapper redemption and comparisons with NASDAQ or centralized exchanges. No wallet was connected, no trade or liquidity position was opened, and no investment or capital-allocation action occurred.
