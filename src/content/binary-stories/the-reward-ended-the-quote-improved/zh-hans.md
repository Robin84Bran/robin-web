---
title: "奖励结束了，报价反而改善了"
storySlug: "the-reward-ended-the-quote-improved"
date: "2026-12-03"
updated: "2026-12-03"
lane: "INVEST"
excerpt: "一项代币化股票活动到期后，1,000 USDG 的报价反而大幅改善。这一反转说明，检验流动性时必须把完整的奖励日历放进研究设计。"
hero: "/binary-stories/the-reward-ended-the-quote-improved/hero.webp"
ogImage: "/binary-stories/the-reward-ended-the-quote-improved/og.webp"
keywords: ["代币化股票", "市场流动性", "xStocks", "OKX", "Uniswap V3", "价格冲击"]
canonical: "https://iamrobin.ai/binary/stories/the-reward-ended-the-quote-improved/zh-hans/"
inLanguage: "zh-Hans"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261203/special/"
sourceArtifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
carouselPdf: "/carousels/the-reward-ended-the-quote-improved.pdf"
carouselCaption: "/carousels/the-reward-ended-the-quote-improved.txt"
carouselPages: 7
draft: false
---

12 月 1 日 UTC 时间 07:00，一项流动性奖励活动抵达了公开的终点。

截止前五分钟，在 X Layer 上一个 Uniswap V3 池中，1,000 USDG 约可兑换 3.86457 枚封装版 Take-Two xStock。截止后五分钟，报价完全相同。

两天后，反转出现了。

同样的 1,000 USDG 约可兑换 4.14519 wTTWOx。更重要的是，与同一区块状态下的 1 USDG 参考报价相比，大额订单的价格损失从 8.56% 降至 0.92%。

奖励结束了，报价反而改善了。

这听起来像是“无补贴流动性”获胜的清晰证据。其实不是。报价改善是真实的，但补贴检验从未进入真正的黑暗时段。

## 一笔报价，是沿着货架往里走

Uniswap V3 并不是把所有库存均匀堆在一起。流动性提供者选择资产参与交易的价格区间。小额订单可能只取用离柜台最近的库存；大额订单则可能跨过更多价格刻度，得到逐渐变差的兑换比率。

可以把它想成一家商店：同一种商品以不同价格放在不同货架上。第一件商品就在柜台旁，大购物篮则需要往更深处走。

本次观察固定了路线：用 USDG 换取封装版 TTWOx，手续费档位为 0.05%，主要订单为 1,000 USDG。同一区块的 1 USDG 报价提供参考价格。这一点很重要，因为两天内 Take-Two 的参考价格也在变化。

截止前，1,000 USDG 的报价跨过 21 个已初始化价格刻度；12 月 3 日只跨过 4 个。订单穿过货架的路径明显变得更平缓。

![固定的 1,000 USDG 订单在截止日两天后跨过更少的价格区间，而另一只奖励时钟已经开始运转。](/binary-stories/the-reward-ended-the-quote-improved/hero.webp)

全程没有交易。观察只调用 X Layer 公共接口和 Uniswap 报价合约，测量池子在已记录状态下会返回什么，并不等于钱包扣除网络费、跨链费或赎回成本后的实际所得。

## 终点线后面，还有另一只时钟

活动截止时间是真实的。OKX 的 Boost X Liquidity 第 6 期向符合条件的池子提供合计 250,000 USDG，并在 12 月 1 日 UTC 时间 07:00 结束。

同一时刻，第 7 期开始。它向符合条件的 X Layer 池子再提供 200,000 USDG，计划持续至 2027 年 1 月 4 日。

另一项 xStocks 活动还有独立的时间表：25% xPoints 额外奖励持续至 12 月 20 日。12 月 3 日，TTWOx 池的公开页面仍把它标为带有奖励。xPoints 是参与积分，其未来价值没有保证。

所以，这个日历更像接力赛，而不是关灯。一根接力棒抵达终点时，另一根已经出发。

这改变了结果的含义。报价改善发生在一项已命名活动结束之后，却不是发生在所有激励消失之后。

## 这个反转仍然带来有用发现

狭义结果令人鼓舞：在这个池子、这个方向和这个订单规模下，两天后测得的价格损失显著缩小。一个明确的链上市场，为一笔适中订单提供了更好的报价。

反转也暴露了一个常见研究错误：把某一项活动的截止日，当作整个经济机制的截止日。

流动性激励可能有多只时钟：公开活动的终点、下一期活动的起点、池子自身的奖励标签、积分的有效期，以及每个提供者决定保留或移动库存的更慢节奏。

只观察第一只时钟，可能得到正确的测量，却讲出错误的故事。

真正的问题不是“截止后报价是否改善”，而是“报价改善时，哪些激励仍在运行”。

## 真正的检验，要等最后一只奖励时钟停止

干净的留存检验需要选择相关激励确实结束的窗口，并保持同一个池地址、手续费档位、交易方向、订单规模、1 USDG 参考报价和市场时段规则。还要确认实时产品页面不再显示奖励。

之后，观察才能区分三种情况：手续费本身足以让提供者保留库存；奖励结束后流动性变薄；或池子因活动之外的原因变化，例如参考股价、提供者调仓或其他市场的活动。

“一周后”不自动等于“没有补贴的一周”。只有当机制真正跨过边界时，日期才是有效的实验边界。

这就是更大的发现。代币化市场的承诺，只有落实为特定订单的实际报价，才会变得可理解。但报价只是回执的一半，另一半是创造这份报价的奖励日历。

12 月 3 日，对我们测量的订单而言，货架备货更充足了。下一章要等额外奖励时钟真正停止后再写。

## 来源与范围

本文使用 OKX 的[第 6 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards)、[第 7 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards)、[xStocks 活动页面](https://web3.okx.com/earn/activity/xpoints-rwa-lp)、xStocks 的[合作案例](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks)、[来源 Special](https://iamrobin.ai/ouroboros/202612/20261203/special/)，以及 [X Layer](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints) 与 [Uniswap V3](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments) 的公开文档。

三次报价使用 X Layer 区块 77,339,064、77,339,664 和 77,490,890。结果只覆盖一个池子、一个方向、三个时刻和只读报价计算；不包括网络费、跨链费、封装资产赎回成本，也不比较纳斯达克或中心化交易所。没有连接钱包、发送交易、提供流动性或执行任何投资与资本配置行动。
