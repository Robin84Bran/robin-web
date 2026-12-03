# The quote improved while the rewards kept moving

Published: 3 December 2026

Research cutoff: 3 December 2026, 09:05 HKT

A tokenized stock needs more than a familiar ticker. It needs enough nearby liquidity for a real order to receive a useful price. Rewards can draw that liquidity into an automated trading pool, which makes the end of a campaign an unusually revealing moment: when the bonus clock reaches zero, do the quotes remain?

This note follows one pool through that boundary. The pool pairs USDG, a dollar-linked stablecoin, with wrapped Take-Two Interactive xStock on Uniswap V3 on X Layer. The fixed question was how much a 1,000 USDG order would receive, compared with a 1 USDG reference quote at the same blockchain state.

## What we measured

All observations were read-only calls to X Layer's documented public RPC and Uniswap's documented X Layer QuoterV2 contract. No wallet was connected and no trade was sent.

The route stayed fixed:

- Pool: `0xce0b9a7d96e06caebeb70e18da24499e688453a3`
- Direction: USDG into wrapped TTWOx
- Fee tier: 0.05%
- Primary order: 1,000 USDG
- Reference order: 1 USDG at the same block

Price impact is the reduction in wTTWOx received per dollar for the 1,000 USDG quote relative to the 1 USDG quote. This same-block denominator matters because Take-Two's referenced price moved over the observation period.

| Observation | X Layer block | 1 USDG quote | 1,000 USDG quote | Same-pool price impact |
| --- | ---: | ---: | ---: | ---: |
| 1 Dec, 06:55 UTC, five minutes before the named deadline | 77,339,064 | 0.00422635 wTTWOx | 3.86457 wTTWOx | 8.56% |
| 1 Dec, 07:05 UTC, five minutes after the named deadline | 77,339,664 | 0.00422635 wTTWOx | 3.86457 wTTWOx | 8.56% |
| 3 Dec, 01:05 UTC | 77,490,890 | 0.00418389 wTTWOx | 4.14519 wTTWOx | 0.92% |

The ten-minute deadline comparison was unchanged. Two days later, the larger order moved through the pool with a much smaller size penalty: measured impact fell from about 8.56% to about 0.92%. The 1,000 USDG quote also crossed four initialized price ticks on 3 December, compared with 21 before the deadline.

That is an encouraging change in executable liquidity for this particular order. It is also a narrower result than “liquidity survived the subsidy.”

## The ending that was also a beginning

OKX's xStocks campaign page offered a share of $200,000 for liquidity added through the campaign page and gave 1 December at 07:00 UTC as its closing time. The page also said a 25% xPoints bonus would continue through 20 December. xPoints measure participation and carry no guaranteed future value.

OKX's broader Boost X Liquidity Phase 6 ended at the same 1 December boundary. Phase 7 began at that boundary with another 200,000 USDG reward budget across eligible X Layer pools and a schedule running through 4 January 2027. When retrieved on 3 December, the live TTWOx pool page still described an OKX bonus and marked the product as having a bonus in its public page data.

The observation therefore covers a campaign handover with overlapping incentives. It does not provide a clean post-subsidy window.

The requested one-week checkpoint lands on 8 December, five days after this research cutoff. Even then, the continuing rewards calendar means that “one week later” and “one week without incentives” are different tests.

## What the result can support

The evidence supports a precise statement: the 1,000 USDG quote in this one pool improved materially during the two days after one named campaign ended, while overlapping incentives continued.

An unsubsidized-retention result requires a later window in which the relevant pool bonus and adjacent reward programs have genuinely ended. A useful repeat would preserve the token addresses, fee tier, trade direction, order size, small-order reference, and market-hours convention.

The calculation excludes gas, bridging, wrapper redemption, centralized-exchange prices, and the price of the referenced Take-Two share. It measures the quote inside one automated pool. xStocks' wider claims of more than $400 million in assets under management, more than $2 billion in trading volume, and more than $2 million in stablecoin rewards come from its own partner case study and retain that attribution.

## Sources

1. [xStocks, “How OKX Brought Tokenized Equities to Its Customers With xStocks”](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks), 2 December 2026.
2. [OKX Wallet, xStocks liquidity campaign](https://web3.okx.com/earn/activity/xpoints-rwa-lp), observed 3 December 2026.
3. [OKX Wallet, Boost X Liquidity Phase 6](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards), 10 November 2026.
4. [OKX Wallet, Boost X Liquidity Phase 7](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards), 1 December 2026.
5. [OKX Wallet, TTWOx–USDG pool page](https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894), observed 3 December 2026.
6. [X Layer public RPC documentation](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints) and [Uniswap V3 X Layer deployments](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments), used for the read-only quote observations.
