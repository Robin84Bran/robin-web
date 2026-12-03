---
title: "一场代币化股票活动结束后，发生了什么"
date: "2026-12-03"
updated: "2026-12-03"
section: "Ouroboros"
series: "Daily Special"
lane: "RESEARCH"
tags: ["可编程金融", "代币化股票", "市场流动性"]
keywords: ["xStocks", "OKX", "X Layer", "Uniswap V3", "TTWOx", "流动性激励"]
categories: ["研究", "金融基础设施"]
excerpt: "一项活动结束后，1,000 美元代币化股票报价明显改善；重叠的激励使更深层的补贴问题仍然开放。"
hero: "/daily-special/20261203/hero.png"
ogImage: "/daily-special/20261203/og.png"
canonical: "https://iamrobin.ai/ouroboros/202612/20261203/special/zh-hans/"
author: "https://iamrobin.ai/#person"
inLanguage: "zh-Hans"
draft: false
translationReview: "PASS"
sourceSignal: 4
researchScope: "一项有界的公开资料与只读链上报价研究，观察 X Layer 上单个 USDG/wTTWOx 池跨越一个指定奖励截止时间的变化。没有连接钱包、发送交易、买卖、提供流动性、配置资本、联系公司，也没有执行任何底层投资决策。"
artifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
evidenceSources: ["https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks", "https://web3.okx.com/earn/activity/xpoints-rwa-lp", "https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards", "https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards", "https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894", "https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints", "https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments"]
---
# 一场代币化股票活动结束后，发生了什么

提起股票市场，人们通常会想到公司股份、证券账户，以及交易所的开市钟声。代币化股票把其中一种体验带到了区块链上：这类数字工具旨在跟踪人们熟悉的股票价值，并通过同样用于加密货币交易的基础设施进行买卖。

这带来了一个实际问题：一种代币需要有人愿意以有用的价格与之兑换。对于买入金额不大的人来说，关键在于自己的钱究竟能买到多少。

一个与电子游戏公司 Take-Two Interactive 相关的小型流动性池，为这个问题提供了一个有意思的观察窗口。2026 年 11 月期间，OKX 推广了一系列奖励活动，鼓励用户向其 X Layer 区块链上的交易池提供资产。多项活动的截止时间都落在 12 月 1 日。我们持续观察其中一个池子，记录跨过这一时间节点前后，1,000 USDG 的兑换报价发生了什么变化。

在随后的两天里，按照我们的衡量方式，报价明显改善。要理解这种改善意味着什么，需要同时看清交易机制和奖励活动的时间安排。

## 这个交易柜台如何运作

池中的这一产品来自 **xStocks**。xStocks 是 Backed/Payward 关联企业旗下的产品，发行跟踪股票或交易所交易基金的代币化债务证券。xStocks 表示，其产品由受监管托管机构持有的对应资产按一比一比例支持。持有人通过证券条款获得对相关资产的投资敞口；股东权利则仍属于直接持有股票的人。能否使用这些产品，也取决于所在地区。

这里的产品是封装版 Take-Two Interactive xStock，简称 **wTTWOx**。池中与其配对的是 **USDG**，一种与美元挂钩的稳定币。

OKX 运营加密货币交易所、钱包服务，以及承载这个池子的 X Layer 区块链。**Uniswap V3** 提供自动化兑换机制。被称为“流动性提供者”的参与者将资产存入池中，并选择这些资产可以参与交易的价格区间。当交易使用了他们提供的流动性时，他们便能赚取手续费。

可以把它想象成一个兑换柜台，货物按不同价格摆放在货架上。小额购买只需从最近的货架取货；较大金额的购买可能要沿着货架往更远处取货，成交价格也逐渐变得不那么划算。流动性提供者决定在哪些货架上备货。

这个比喻解释了为什么池中的资产总值只能说明部分情况。对某个具体买家而言，真正重要的是：在其订单所经过的价格区间内，有多少可供兑换的资产。

奖励给了流动性提供者额外的备货动力。它们可以帮助一个新市场吸引资金，提供更好的报价。随之而来的商业问题也很自然：**当这些额外奖励结束后，还能剩下多少真正可用的交易承载能力？**

## 一个截止时间，多套活动安排

11 月 10 日，OKX 宣布推出 **Boost X Liquidity 第 6 期**，向符合条件的 X Layer 流动性池提供合计 250,000 USDG 的奖励。活动截至 12 月 1 日 UTC 时间 07:00，即香港时间下午 3 点。符合条件的参与者按照其赚取手续费的占比获得奖励。

另一项独立的 OKX xStocks 活动则提供总计 200,000 美元的奖励，供通过活动页面向所列池子添加流动性的参与者分享。这项活动的截止时间相同。

这些数字是各项活动公布的奖励总额。仅凭公告，能确认的是可供分配的奖励预算；个人实际所得取决于是否符合资格以及参与情况。

在观察中，我们固定了一个交易柜台：X Layer 上 Uniswap V3 的 USDG/wTTWOx 池，其**交易手续费率为 0.05%**。我们只考察一个兑换方向，即花费 USDG 换取 wTTWOx，并以 1,000 USDG 作为主要订单规模。

12 月 1 日 UTC 时间 06:55，也就是截止前五分钟，池子给出的报价是：**1,000 USDG 约可兑换 3.86457 wTTWOx**。

为了理解这个报价，我们还在同一个已记录的区块链状态下查询了 1 USDG 能兑换多少。这个小额订单提供了当时的参考价格。与该参考相比，1,000 USDG 的订单中，**每单位 USDG 获得的 wTTWOx 少了 8.56%**。

这一差距就是本文所用的价格冲击指标。通俗地说，它衡量的是：当订单从一笔极小额购买扩大到选定金额时，兑换比率恶化了多少。

UTC 时间 07:05，也就是截止后五分钟，我们重复了观察。1、100 和 1,000 USDG 三种金额的报价，都与此前完全一致。

在这十分钟里，交易柜台保持稳定。这次观察捕捉到了截止时间前后的即时情况；要判断是否出现持续变化，还需要看更长的时间跨度。

## 两天后，差距大幅缩小

下一次观察是在 12 月 3 日香港时间 09:05:27。

当时，池子给出的报价是：**1,000 USDG 约可兑换 4.14519 wTTWOx**。更值得关注的是，与同一时刻 1 USDG 的参考报价相比，这笔较大订单中，**每单位 USDG 获得的 wTTWOx 仅少了 0.92%**。

按这一口径测得的价格冲击，从约 8.56% 降至约 0.92%。

区分代币数量和价格冲击十分重要。这两天里，wTTWOx 本身的价格也发生了变化，因此报价所提供的代币数量增加，并不完全反映池子承接订单的能力。把每次大额订单的报价与同一时刻的小额参考报价比较，有助于将订单规模带来的价格损失与价格水平本身的变化区分开来。

按照这一指标，12 月 3 日在这个池子中用 1,000 USDG 买入时，订单规模带来的兑换比率恶化明显减轻。

这些观察通过向 X Layer 的公共区块链接口发出只读请求，调用 Uniswap 的报价合约获得。合约根据池子已记录的状态，计算可兑换得到的数量。所有观察都只是报价计算，全程没有资金移动，也没有实际执行交易。

观察范围有意限定得很具体：只考察这个池子内部、这个兑换方向、这些时刻的兑换比率。网络费用、跨链桥成本，以及封装代币的赎回成本，都不在计算之内。若要与纳斯达克上的 Take-Two 股票或中心化交易所的价格比较，还需要另行测量。

对于我们实际测量的问题——这个池子的兑换比率会随着订单规模增大而恶化多少——改善是清晰的。

## 跨过截止时间，奖励仍在继续

活动日程提供了关键背景。

就在 12 月 1 日 UTC 时间 07:00 这一节点，OKX 的 **Boost X Liquidity 第 7 期**开始了。该活动向符合条件的 X Layer 流动性池再提供合计 200,000 USDG，计划持续至 2027 年 1 月 4 日。

独立开展的 xStocks 活动也仍然保留了**持续至 12 月 20 日的 25% xPoints 额外奖励**。xPoints 是参与积分，其未来是否具有价值、价值几何，仍不确定。

此外，在 12 月 3 日获取页面时，实时的 TTWOx 池产品页面仍显示 OKX 奖励说明，其公开页面数据也将该产品标记为带有奖励。这支持一个直接的判断：该池仍在以有激励的产品形式对外展示。要确认某个具体流动性提供者实际赚取了多少，则需要针对该提供者的证据。

因此，12 月 1 日标志着多项相互重叠的激励之间的一次交接。这让我们得以观察活动切换时的情况。要检验补贴完全消失后的交易承载能力，则需要另一个时间窗口。

据 xStocks 披露，整体推广投入相当可观。在 12 月 2 日发布的一篇合作案例中，xStocks 表示，OKX 已通过流动性和交易活动提供超过 200 万美元的稳定币奖励。这一数字来自发行方对这项合作的介绍。

这些奖励也说明，为什么活动时间安排与报价本身同样值得关注。一个对外公布的结束时间，可能恰好与另一项活动的开始重合，而参与奖励又遵循第三套日程。

我们的一周观察节点定在 **12 月 8 日**，也就是本文日期的五天后。届时的观察可以延续这份记录。但要回答最初关于补贴的问题，还需要一段相关激励确实已经结束的时期。

目前的发现令人鼓舞，而且边界明确：某项已明确名称的活动结束两天后，在这个池子中用 1,000 USDG 买入时，订单规模带来的价格损失大幅缩小；与此同时，相互重叠的激励仍在继续。

当一个代币化市场的承诺能够落实为特定订单规模的具体报价时，它就变得更可感知了。在这里，报价显著改善。接下来要看的，是额外奖励全部结束后，货架上是否依然有充足的货。

**来源**

- [xStocks 对其与 OKX 合作的介绍](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks)，发表于 2026 年 12 月 2 日。
- OKX 的[第 6 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards)和[第 7 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards)。
- OKX 的 [xStocks 奖励活动](https://web3.okx.com/earn/activity/xpoints-rwa-lp)和 [TTWOx–USDG 池页面](https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894)，于 12 月 3 日获取。
- 测量基础设施：[X Layer 公共 RPC 文档](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints)和 [Uniswap V3 在 X Layer 上的部署信息](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments)。报价观察使用了 X Layer 的第 77339064、77339664 和 77490890 号区块。
