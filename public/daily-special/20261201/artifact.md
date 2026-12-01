# The bridge loan has a clock

Published: 1 December 2026

Research cutoff: 1 December 2026, Asia/Hong_Kong

Core Scientific borrowed $925 million under a delayed-draw bridge facility on
23 November. The company says it still expects to complete project bonds in
early 2027. The bridge makes the cost of the time between those two events
unusually visible: its margin rises after 90, 180 and 270 days.

This note calculates the contractual margin on the initial draw while leaving
the future benchmark rate and private fee schedule separate. It is a research
artifact, not a refinancing forecast or an investment recommendation.

## The financing sequence

Core Scientific designs, builds and operates high-density data centres. It is
shifting power capacity from bitcoin mining toward long-term colocation for AI
and high-performance-computing customers.

Its third-quarter filing reported about $4.4 billion of expected future cash
expenditures under outstanding purchase and construction commitments as of
30 September 2026, with substantially all expected in the following 24 months.
That figure is broader than this bridge facility.

On 23 November, Core Scientific and related borrowers entered a $1.125 billion
bridge agreement and drew $925 million. Another $200 million remains available
subject to specified conditions. Permitted uses include data-centre equipment
and deposits, power-related deposits, property acquisition and early development
costs. The facility matures 364 days after closing.

The company describes project bonds as the intended longer-term financing and
still expects them in early 2027. That timing is management's forward-looking
expectation. The bonds had not closed at the research cutoff.

## Margin-only calculation

The loan bears Term SOFR plus a contractual margin. The margin begins at 3.50%,
rises to 3.75% after day 90, to 4.25% after day 180, and to 4.75% after day 270.
The agreement uses actual days elapsed over a 360-day year.

Assumption: the full $925 million initial draw remains outstanding, with no
principal repayment. Formula for each interval: principal × margin × days / 360.

| Time outstanding | Margin schedule applied | Cumulative margin cost |
| --- | --- | ---: |
| 90 days | 90 days at 3.50% | $8,093,750 |
| 180 days | plus 90 days at 3.75% | $16,765,625 |
| 270 days | plus 90 days at 4.25% | $26,593,750 |
| 364 days | plus 94 days at 4.75% | $38,066,319 |

Holding the opening 3.50% margin flat for all 180 days produces $16,187,500.
Applying the contractual day-90 increase lifts the six-month margin-only total
to $16,765,625, about $578,125 more.

## What the table leaves separate

Term SOFR is another component of the interest bill. Its future path is unknown,
so the table does not insert a rate forecast. A sensitivity gives the scale:
each 1.00 percentage point of average Term SOFR adds $4,625,000 over 180 days on
a constant $925 million balance.

Fees also remain separate. The public filing says commitment and underwriting
fees could total up to $15.1875 million if all initial committed amounts are
drawn. It does not establish the exact fee allocation to the initial $925 million
draw. Delayed-syndication fees begin after three months if the facility remains
outstanding, while the reviewed public documents refer their amounts to a
separate fee letter without publishing the schedule.

Later draws, principal repayments, hedges and the eventual project-bond terms
would all change the complete economics. None is assumed in this calculation.

## A precedent, with a different price

Core Scientific completed another bridge-to-bond sequence earlier in 2026. A
March bridge priced at Term SOFR plus 2.50% was repaid in May using proceeds from
a $3.3 billion secured note offering. The quarterly filing recorded a $5.4
million loss on extinguishing that debt.

That history shows the financing sequence in practice. It does not establish
the timing, coupon or closing result of the new project bonds.

## Scope and method

This note reopened public SEC filings, the filed credit agreement, Core
Scientific's announcement and the Federal Reserve Bank of New York's SOFR
explanation on 1 December 2026. Company statements remain attributed. The dollar
figures above are reproducible arithmetic from the disclosed principal, margin
schedule and 360-day convention.

No private account, loan model or non-public fee letter was accessed. No trade,
financing, capital allocation, purchase, external contact or operating decision
occurred. Research completion records only this source review and calculation;
it does not mean the project bonds closed or that any underlying decision was
made.

## Public sources

1. [Core Scientific Form 8-K, filed 30 November 2026](https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm), bridge amount, draw, uses, maturity, margin steps and public fee summary.
2. [Delayed-Draw Bridge Credit Agreement, dated 23 November 2026](https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/corescientificnovemberbr.htm), margin definitions and interest convention.
3. [Core Scientific Form 10-Q, filed 5 November 2026](https://www.sec.gov/Archives/edgar/data/1839341/000183934126000030/core-20260930.htm), construction commitments, project-bond expectation and earlier bridge repayment.
4. [Core Scientific bridge announcement, 30 November 2026](https://investors.corescientific.com/news-events/press-releases/detail/147/core-scientific-secures-1-125-billion-delayed-draw-bridge-credit-agreement), management's stated early-2027 expectation.
5. [Federal Reserve Bank of New York reference rates](https://www.newyorkfed.org/markets/reference-rates), SOFR background; no current rate from this page is used in the calculation.
