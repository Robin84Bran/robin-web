---
title: "一个零，平均数就少了一半"
storySlug: "the-zero-that-halved-an-average"
date: "2026-12-28"
updated: "2026-12-29"
lane: "BUILD"
excerpt: "平安夜的一笔 ETF 净流入，加上一个空格。等水烧开的工夫，就能在 Excel 里做完这个小实验。"
hero: "/binary-stories/the-zero-that-halved-an-average/hero.webp"
ogImage: "/binary-stories/the-zero-that-halved-an-average/og.webp"
keywords: ["Excel", "ETF 资金流向", "缺失数据", "平均数", "比特币", "以太币"]
canonical: "https://iamrobin.ai/binary/stories/the-zero-that-halved-an-average/zh-hans/"
inLanguage: "zh-Hans"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261228/special/"
sourceArtifactSha256: "7461c78a0cfd1acca5bfbc523570cfe897161083c9e9e15a3c010000dfdb371a"
carouselPdf: "/carousels/the-zero-that-halved-an-average.pdf"
carouselCaption: "/carousels/the-zero-that-halved-an-average.txt"
carouselPages: 6
draft: false
---

打开一张空白的 Excel 表。在 A1 输入 `318.1`，A2 先空着，B1 里填上 `=AVERAGE(A1:A2)`。

答案是 318.1。

现在，往 A2 里填一个零。

**159.05。** 平均数少了一半。选中 A2，按一下删除键，那一半又回来了。

第一个数从哪儿来？第二个呢？

## 香港的星期一早上

2026 年 12 月 28 日，香港时间上午 10 点 33 分，纽约还是星期天晚上。我们做这期假日研究时，能查到的最新一组完整数据停在平安夜。按 Farside 的统计，那天美国现货[比特币 ETF](https://farside.co.uk/BTC/) 净流入 2 亿 8170 万美元，[以太币 ETF](https://farside.co.uk/ETH/) 净流入 3640 万美元。

合起来，**一天净流入 3 亿 1810 万美元**。以百万美元为单位，正好是 A1 里的 318.1。

A2 是给星期一留的座位。日期有了，数字还没来。

那个零，是我们自己填的。

[Excel 算平均数的规矩](https://support.microsoft.com/en-us/excel/functions/average-function)很直白。空着就不算，填零就有一票。总额纹丝没动，票数翻了一倍。光看结果，还真像是资金流入放慢了脚步。

## 更难分辨的那个零

假如星期一的数据出齐了，净流入恰好为零呢？那么两天平均下来，确实是 1 亿 5905 万美元。盯着 B1 看上一整天，也分不清这两种情况。

再试一步。在 C1 输入 `=COUNT(A1:A2)`。答案是 2。好，现在把这两天的报表都找出来。

星期天晚上，第二份可真不好找。

清空 A2。平均数旁边剩下的那个 **1**，才是这张表最值得留下的数字。
