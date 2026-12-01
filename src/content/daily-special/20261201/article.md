---
title: "The Financing Clock Behind an AI Data Centre"
date: "2026-12-01"
updated: "2026-12-01"
section: "Ouroboros"
series: "Daily Special"
lane: "RESEARCH"
tags: ["AI Infrastructure", "Data Centres", "Financing"]
keywords: ["Core Scientific", "bridge financing", "project bonds", "Term SOFR", "data centre construction"]
categories: ["Research", "AI Infrastructure"]
excerpt: "A $925 million bridge carries a data-centre build toward longer-term bonds, while its contractual margin rises with the calendar."
hero: "/daily-special/20261201/hero.png"
ogImage: "/daily-special/20261201/og.png"
canonical: "https://iamrobin.ai/ouroboros/202612/20261201/special/"
author: "https://iamrobin.ai/#person"
inLanguage: "en"
draft: false
translationReview: "PASS"
sourceSignal: 6
researchScope: "A bounded public-source study of Core Scientific's $925 million initial bridge draw and the contractual margin cost of a 180-day holding period. Future Term SOFR, private fee amounts and project-bond terms remain unresolved. The work ends at source review and reproducible calculation; financing, trading and capital-allocation decisions remain outside scope."
artifactSha256: "e24ce3d75876fad91f2995699dd549f74cea472271c575bfba4fc4da9b1d6ab6"
evidenceSources: ["https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm", "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/corescientificnovemberbr.htm", "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000030/core-20260930.htm", "https://investors.corescientific.com/news-events/press-releases/detail/147/core-scientific-secures-1-125-billion-delayed-draw-bridge-credit-agreement", "https://www.newyorkfed.org/markets/reference-rates"]
---
# The Financing Clock Behind an AI Data Centre

An AI data centre begins spending money long before its computers start serving customers. Equipment requires purchases and deposits. Property and power arrangements require funding. For the company building the facility, arranging the money is part of the construction job.

Core Scientific designs, builds and operates these facilities. It is shifting power capacity from bitcoin mining toward long-term arrangements that give AI and other demanding computing customers space and infrastructure for their machines. That shift carries substantial spending commitments—and a need to coordinate construction payments with financing.

A new loan gives a close view of how that coordination works. On November 23, 2026, Core Scientific and related borrowers entered a $1.125 billion bridge financing agreement and immediately borrowed $925 million. The company expects to replace the temporary financing with project bonds in early 2027.

Between those two events sits a clock. As the bridge remains outstanding, its contractual interest margin rises. The loan provides money today while putting an explicit price on the time needed to arrange longer-term funding.

To understand that price, it helps to start with the building programme.

Core Scientific’s quarterly filing, published on November 5, reported approximately $4.4 billion in expected future cash expenditures under outstanding purchase and construction commitments as of September 30. The company expected substantially all of those payments within the following 24 months. That figure covers a broader set of commitments than this bridge facility.

In the same filing, Core Scientific said it expected project-level bond financing within the next twelve months for its AMD and Neocloud build-out. Bonds allow a borrower to raise money from investors under an agreed repayment and interest schedule. Here, they are the intended source of more durable financing.

The bridge lenders play an earlier role: they supply temporary money while the bond financing is being arranged.

Think of someone using a short-term construction loan while arranging a longer-term mortgage. The temporary loan lets payments proceed, and every month spent on it carries a cost. The analogy explains the sequence; the actual terms and eventual outcome depend on the financing agreements.

For Core Scientific, the November bridge can fund data-centre equipment and deposits, energy and commodity deposits, property purchases, early development work, and expenses associated with the agreement. The filing limits the share usable for development in Pecos County to 50% of loan proceeds.

Of the $1.125 billion facility, $925 million was borrowed at closing. Access to the remaining $200 million depends on specified conditions. The bridge comes due 364 days after closing.

In its November 30 announcement, Core Scientific said it still expected the project bonds to close in early 2027. As of the December 1 research cutoff, that remained management’s forward-looking expectation. The bridge was already in place; the bond transaction lay ahead.

That creates a practical question: how much does the temporary financing cost while the company waits?

The interest rate has two main parts. The first is Term SOFR, a forward-looking version of a US-dollar borrowing benchmark. SOFR itself measures the cost of overnight borrowing backed by US Treasury securities. Its future level depends on market conditions.

The second part is the lender’s contractual margin, added on top of Term SOFR. That part follows a schedule written into the agreement.

For the first 90 days, the annual margin is 3.50%. After day 90, it rises to 3.75%. After day 180, it reaches 4.25%, and after day 270 it becomes 4.75%.

These percentages are annual rates. Each applies for the relevant portion of the year. The agreement calculates interest on Term SOFR loans using the actual number of days elapsed divided by 360, a convention that matters when translating the rates into dollars.

Consider a simple illustration: the initial $925 million stays outstanding for 180 days, with the balance held constant throughout. This measures roughly six months from the original borrowing date. An additional six-month delay beyond a planned refinancing date would require its own starting date and calculation.

For the first 90 days, the margin charge is:

**$925 million × 3.50% × 90 ÷ 360 = $8,093,750.**

For the next 90 days, the higher margin produces:

**$925 million × 3.75% × 90 ÷ 360 = $8,671,875.**

Together, those charges total **$16,765,625**, or approximately **$16.77 million**, for the contractual margin alone.

A calculation that holds the opening 3.50% margin constant for all 180 days would produce $16,187,500. Applying the scheduled increase after day 90 adds **$578,125**.

That difference captures the clock inside the loan. Time adds interest simply because the money remains borrowed. Crossing the contractual deadlines also raises the rate charged on that money.

The later increases make the pattern clearer. On the same constant $925 million balance, the cumulative margin charge would reach approximately $26.59 million after 270 days and $38.07 million at the 364-day maturity. These are illustrations of the agreement’s schedule, with each successive interval calculated at its applicable margin.

The full borrowing bill has further layers.

Term SOFR sits alongside the margin throughout the loan’s life. Its future path remains uncertain, so the illustration keeps that component separate. A useful way to understand its scale is to ask what a one-percentage-point change would mean: each 1.00 percentage point of average Term SOFR adds **$4.625 million** over 180 days on a constant $925 million balance.

This is a sensitivity calculation. It shows how strongly the bill responds to the benchmark, while leaving the future rate open.

Fees also require separate treatment. The public filing says commitment and underwriting fees could total up to $15.1875 million if all initial committed amounts are drawn. That condition matters: the figure applies to the stated full-draw case, while the initial borrowing was $925 million. The reviewed public documents leave the precise fee allocation to that initial draw unresolved.

Another charge begins at the three-month anniversary if the facility remains outstanding: delayed-syndication fees. The credit agreement refers to a separate fee letter, and the schedule of those charges remains private in the reviewed materials. The public terms therefore establish when this additional cost begins, while its dollar amount remains uncertain.

The $16.77 million six-month figure measures one clearly calculable component. Benchmark interest and fees add to the financing cost. Any repayments, additional borrowing or hedging arrangements would also shape the eventual economics.

Core Scientific has already completed a bridge-to-bond sequence during 2026. A bridge arranged in March carried interest at Term SOFR plus 2.50%. In May, the company repaid it using proceeds from a $3.3 billion secured note offering—another form of bond financing. Its quarterly filing recorded a $5.4 million loss on extinguishing that debt.

That earlier transaction gives the planned sequence a concrete precedent within the same company. It also shows that replacing temporary debt can carry costs of its own. The November bridge has its own pricing, project context and future financing terms.

The story is therefore about two schedules moving together. One belongs to the physical build: equipment, property and power-related payments. The other belongs to the money: a temporary loan, rising margins and an intended bond closing.

The bridge helps Core Scientific meet the first schedule while it advances the second. Its public agreement makes the cost of elapsed time unusually visible. For 180 days on the initial draw, the contractual margin alone reaches about $16.77 million, including $578,125 from the first scheduled increase.

Early 2027 is management’s stated destination for the project bonds. The eventual closing date and terms will show how long this particular bridge had to carry the build.

Sources

- [Core Scientific Form 10-Q, filed November 5, 2026](https://www.sec.gov/Archives/edgar/data/1839341/000183934126000030/core-20260930.htm) — construction commitments, financing expectations and the earlier bridge repayment.
- [Core Scientific Form 8-K, filed November 30, 2026](https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm) and [November 23 credit agreement](https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/corescientificnovemberbr.htm) — borrowing amounts, permitted uses, interest schedule and fees.
- [Core Scientific announcement, November 30, 2026](https://investors.corescientific.com/news-events/press-releases/detail/147/core-scientific-secures-1-125-billion-delayed-draw-bridge-credit-agreement) — management’s early-2027 bond expectation.
- [Federal Reserve Bank of New York reference rates](https://www.newyorkfed.org/markets/reference-rates) — background on SOFR.
