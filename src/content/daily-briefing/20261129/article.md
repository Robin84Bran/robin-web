---
title: "🏹 Robin’s Daily Signal Brief, November 29, 2026"
date: 2026-11-29
updated: 2026-11-29
section: Ouroboros
series: Daily Briefing
tags:
  - Intelligence
  - AI Infrastructure
  - Bitcoin
  - Stablecoins
keywords:
  - AI infrastructure
  - crypto market structure
  - stablecoins
  - physical AI
  - robotics
excerpt: "Eight signals across frontier models, capital flows, payment rails, public markets, infrastructure, private capital, Physical AI, and robotics."
hero: /daily-briefing/20261129/hero.webp
ogImage: /daily-briefing/20261129/og.webp
canonical: "https://iamrobin.ai/ouroboros/202611/20261129/"
author: https://iamrobin.ai/#person
inLanguage: en
draft: false
sourceMode: autonomous_research
fallbackReason: "NONE_FALLBACK_DEADLINE"
---

**Yesterday’s blank now has an answer.** Fund-level figures were incomplete after the Black Friday close. The completed tables show **$458.4 million in combined U.S. spot BTC and ETH ETF outflows**. The same distinction matters for RobinOS: a task can look finished before its result is ready to accept.

## 1.  Frontier agents: Claude separates the agent that fixes code from the one allowed to approve it

Date: November 23.

**Fact:** [Claude Ship](https://claude.com/resources/articles/introducing-claude-ship) entered beta for Team and Enterprise customers using GitHub. PR Steward can repair failed checks and merge conflicts and explain how to undo a change; it cannot approve or merge. A separate agent applies approval rules stored in the repository. Usage is token-billed. An internal documentation fix merged the same evening, but Anthropic’s account includes sign-off by a human docs reviewer.

**Why Robin should care:** An OPC can hand off the interruption of “another check failed” while keeping acceptance independent. The example does not establish unattended completion or justify upgrading a personal Pro account on its own.

**One Action:** Replay the last ten RobinOS2 PRs in observe-only mode. Have your existing Claude setup apply one fixed approval policy; compare its calls with the actual decisions and count both false approvals and review minutes it might have saved.

## 2.  Physical AI: A $399 biped reaches the production line in Shenzhen

Date: Announced November 26; covered November 28.

**Fact:** Pollen Robotics’ co-founder [reported from Shenzhen](https://x.com/matth_lapeyre/status/2125869005143462334) that Microduck mass production had begun. The first **1,000 units** were expected to ship to U.S. and European warehouses the following week, if assembly went to plan. The [25 cm biped lists for $399](https://pollen-robotics.com/microduck/) before tax and shipping, and lets developers train movements in simulation and deploy them on hardware. Expected warehouse shipments are not customer deliveries.

**Why Robin should care:** The U.S.–China comparison is concrete here: Shenzhen supplies a batch of common hardware; developers in markets including the U.S. can test whether experiments reproduce across units. An affordable robot broadens participation, but price alone says nothing about reliable transfer from simulation to hardware.

**One Action:** Look for the first independent developer to run one published policy on two retail units and reproduce the same movement without tuning each robot separately.

## 3.  Crypto flows: Black Friday’s apparent zero resolves into another day of redemptions

Date: November 27 U.S. close; complete breakdown checked November 28.

**Fact:** [Farside’s BTC table](https://farside.co.uk/btc/) shows **$389.0 million out**, including **$327.2 million** from IBIT. Its [ETH table](https://farside.co.uk/eth/) shows **$69.4 million out**. Even without IBIT, the other bitcoin funds collectively lost **$61.8 million**.

**Why Robin should care:** Capital continued to leave the U.S. listed-fund channel, across more than one fund. That answers a question about investment exposure. It does not establish a slowdown in stablecoin payments or identify a BTC cycle bottom.

**One Action:** Track cumulative BTC ETF flows excluding IBIT over the next full trading week. Whether the other funds turn positive first or continue redeeming together helps distinguish fund-specific repositioning from broad withdrawals.

## 4.  Financial innovation: When someone copies an investment thesis, what exactly do they buy?

Date: November 23.

**Fact:** [Supertake](https://supertake.com/vision) disclosed a **$20 million seed round**; its invitation beta predates the financing. [Incubator USV](https://www.usv.com/writing/introducing-supertake) describes a user writing a belief such as “humanoid robots will enter homes,” an agent translating it into a stock portfolio that can execute through a brokerage, and others following or modifying the idea. Practice portfolios are simulated; live assets and users’ net returns were not verified.

**Why Robin should care:** Here is a testable mechanism for “capital follows attention.” A sentence can attract money, but the agent supplies a second investment judgment when it chooses companies and weights. Two people backing the same robotics story may be buying different businesses.

**One Action:** Look at one live follower case: compare the creator’s and follower’s weights and execution prices at the same timestamp. Did the trade travel, or only the story?

## 5.  SunTV editorial desk: Give the Model Olympics a contestant that never trades

Date: November 28.

**Fact:** Robin froze Round 0 of the QQQ Wave Sleeve: a separate **$100,000 hypothetical account** defaults to interest-bearing cash through December, and contestants must justify a departure. The November 27 [QQQ close](https://stockanalysis.com/etf/qqq/history/) and [U.S. Treasury bill quotations](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202611&type=daily_treasury_bill_rates) give both benchmarks an auditable starting record. There is no forward winner yet.

**Why Robin should care:** SunTV has an experiment it can report firsthand. Its most provocative contestant needs no model: if cash beats a stack of persuasive memos, readers learn which clever decisions were worth paying for.

**One Action:** Create The Contestant That Never Trades at the [intended English canonical destination](https://iamrobin.ai/ouroboros/202611/20261129/action_item/). Thesis: A timing strategy must account for its performance against both interest-bearing cash and buy-and-hold, especially when the anticipated dip never comes. Evidence spine: (1) Publish the dated frozen rules; (2) register both benchmarks with equal starting cash, dates and cost conventions; (3) extract one testable entry rule from an entrant memo cleared for publication; (4) open a dated forward scorecard for returns and days of capital committed. Primary sources: Robin’s original prompt and submissions, the QQQ and Treasury records above, and [SunTV’s archived correction example](https://iamrobin.ai/ouroboros/202609/20260918/). First derivative: On LinkedIn, invite readers to choose cash, index or timing before the contest and name one fact that would change their minds. Revisit the original replies at scoring time.

## 6.  AI infrastructure: SpaceX has permission to build in orbit. The economics are still open.

Date: November 25.

**Fact:** The FCC [conditionally authorized](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf) SpaceX’s Starmind orbital data-center system for up to **one million satellites**. [Reuters’ account of the license](https://www.reuters.com/business/media-telecom/us-authorizes-spacex-deploy-1-million-satellites-data-centers-space-2026-11-25/) identifies milestones to begin deployment by November 2033 and deploy 10% of the maximum by November 2035. These are authorization conditions—not financed satellites, hardware orders or compute available for sale.

**Why Robin should care:** Your offshore-engineering intuition applies: once equipment is difficult to service, operating life and replacement frequency can matter more than the price of power. For both Token Factory underwriting and infrastructure strategy roles, the useful work sample is a break-even condition for orbit.

**One Action:** Use the Texas 100 MW ground case to calculate how many useful GPU-hours an orbital module must deliver to break even after launch, cooling, communications and replacement.

## 7.  Late-stage private markets: Tamara secured $400 million of funding capacity. Its equity value is a separate question.

Date: November 23.

**Fact:** Saudi buy-now-pay-later platform [Tamara](https://tamara.co/en-bh/blog-post/tamara-secures-400-million-abf-mufg-standard-chartered) announced about **$400 million in new and expanded asset-backed facilities**: roughly $200 million equivalent in riyals from MUFG and a $200 million expansion with Standard Chartered in dollars. It reports over 26 million customers and 160,000 merchants. Revenue, drawn balances, spreads and a new valuation were not disclosed. Its verified [December 18, 2023 Series C](https://tamara.co/en-bh/blog-post/tamara-series-c) raised $340 million at a then-$1 billion valuation, co-led by SNB Capital and Sanabil.

**Why Robin should care:** The facilities can fund more consumer receivables; growth still consumes capital. A bank’s willingness to lend against assets does not reprice the common shares. Credit losses and funding costs determine what equity keeps. A regional financial institution is a plausible eventual buyer; no transaction or allocation accessible to Robin was verified.

**One Action:** Advance diligence only when Tamara discloses net yield by origination vintage after credit losses and funding costs.

## 8.  Public equities: Rocket Lab’s 101st Electron mission matters because the customer keeps coming back

Date: November 27, New Zealand.

**Fact:** [Rocket Lab](https://rocketlabcorp.com/updates/mission-success-rocket-lab-launches-101st-electron-mission/) delivered Synspective’s 14th StriX radar satellite on Electron’s 101st mission and its 22nd launch of the year. The Japanese operator has **33 more dedicated missions** scheduled through 2031. From the November 25 to November 27 U.S. split-adjusted closes, [RKLB](https://stockanalysis.com/stocks/rklb/history/) rose from $47.02 to $50.88 (**+8.21%**) versus [QQQ](https://stockanalysis.com/etf/qqq/history/) from $633.93 to $650.99 (**+2.69%**), a **5.52 percentage-point lead**.

**Why Robin should care:** Successful delivery is execution evidence; repeat purchases are demand evidence. The 33 scheduled flights also represent customer concentration, and existing bookings cannot be counted again as new orders. The stock’s relative move establishes divergence, not how much of the rally the launch caused.

**One Action:** At the next earnings release, test whether higher launch cadence is improving launch-services gross margin using recognized revenue and costs.
