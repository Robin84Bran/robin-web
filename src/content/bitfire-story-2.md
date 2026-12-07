## Chapter II. From an Options Strategy to a Treasury Mandate

The initial research explored systematic ways of collecting option premiums.

But the more closely we examined the problem, the more obvious it became that an attractive options strategy could still be an unsuitable treasury policy.

For a Bitcoin accumulator, earning a handsome premium means surprisingly little if the strategy compromises participation in a major upward cycle. A conventional income strategy might celebrate its annualized yield while quietly sacrificing the very exposure its owner wanted to preserve.

Bitfire therefore evolved around a different question:

**Can we generate cash flow while respecting the long-term purpose of the underlying capital?**

By July 2026, the project had developed an explicit treasury mandate. Bitcoin principal and option income became distinct accounting concerns. The option overlay existed to serve the reserve, rather than allowing the reserve to become collateral for an increasingly aggressive pursuit of yield.

The change was subtle but fundamental.

We were designing a financial product around the owner's objectives, rather than asking the owner to adapt to the mechanics of a financial product.

## Chapter III. When 1.53 Million Records Still Cannot Answer a Question

The research then confronted an uncomfortable reality: financial markets produce enormous quantities of data, but quantity does not guarantee that the data can answer the question being asked.

We examined approximately 1.53 million sampled option trade records spanning two years, comparing alternative strategy designs through chronological development and held-out evaluation periods.

Several alternatives produced attractive modeled results.

None earned promotion under the complete set of research criteria.

Historical trade prints could tell us that transactions occurred at particular prices. They could not reliably reconstruct every executable quote, historical position-management decision, or the contemporaneous prices needed to model complex rolling transactions.

A separate walk-forward investigation examined 3,288 scheduled opportunities to scan the market. Only approximately 24% were evaluable under the primary research method.

These were useful findings precisely because they exposed the limitations of the available evidence.

Rather than manufacturing a convincing performance curve, we preserved the failed hypotheses and made the missing information part of the research record.

The laboratory had discovered something more important than an attractive backtest: the conditions under which its own results should be trusted.

## Chapter IV. Building a Memory of the Market

An options market is a continuously changing landscape.

Premiums fluctuate. Liquidity appears and disappears. Contracts approach expiry. The relationship between expected volatility, available income, and the cost of managing a position changes over time.

To study these dynamics properly, Bitfire needed more than historical price series. It needed a memory of the market.

We developed a public-market observation archive and an independent paper simulation system. The archive preserves observations for later reconstruction, while the simulator maintains its own hypothetical transaction ledger.

In one dated validation exercise, 1,402 public option books were captured and reconstructed offline.

This demonstrated that a particular market observation could survive beyond the moment of collection and become an inspectable research artifact. It did not establish uninterrupted archival coverage.

That distinction matters.

Without preserving the underlying observations, a researcher can easily mistake retrospective storytelling for contemporaneous decision-making. Bitfire was designed to make those two activities distinguishable.

## Chapter V. The Decision Heatmap

At some point, the laboratory needed to become useful to an actual human being.

The problem was no longer merely whether an options contract could generate income. It was how a capital allocator could navigate hundreds of changing possibilities without drowning in tables, calculations, and conflicting signals.

The result was the Bitfire Decision Heatmap.

The interface organizes available option contracts across strike prices and expiration dates, allowing the owner to compare different structures within a single visual decision surface.

Potential candidates, trade-offs, unavailable observations, and failed safety checks are visually distinguished. Rather than hiding rejected contracts, the interface makes rejection an explicit part of the experience.

This is especially important in financial software, where an attractive-looking number can conceal insufficient liquidity, stale information, or an unacceptable commitment.

A useful financial intelligence product should help its user understand why an apparent opportunity deserves attention and why another deserves to be ignored.

The heatmap became a translation layer between quantitative research and human judgment.

Its companion Telegram interface brings scheduled market observations and candidate summaries into the owner's daily workflow. Instead of constantly searching the market, the owner can receive a structured view of what has changed and investigate when appropriate.

Neither a green cell nor a Telegram notification constitutes authorization to trade.

The intelligence informs the decision. The human retains authority.
