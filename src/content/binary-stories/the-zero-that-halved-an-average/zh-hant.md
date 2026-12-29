---
title: "填上一個零，平均數就少了一半"
storySlug: "the-zero-that-halved-an-average"
date: "2026-12-28"
updated: "2026-12-29"
lane: "BUILD"
excerpt: "平安夜的一筆 ETF 淨流入，加上一格留白。趁水還沒煮開，打開 Excel 試試這個小實驗。"
hero: "/binary-stories/the-zero-that-halved-an-average/hero.webp"
ogImage: "/binary-stories/the-zero-that-halved-an-average/og.webp"
keywords: ["Excel", "ETF 資金流向", "缺漏資料", "平均數", "比特幣", "以太幣"]
canonical: "https://iamrobin.ai/binary/stories/the-zero-that-halved-an-average/zh-hant/"
inLanguage: "zh-Hant"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261228/special/"
sourceArtifactSha256: "7461c78a0cfd1acca5bfbc523570cfe897161083c9e9e15a3c010000dfdb371a"
carouselPdf: "/carousels/the-zero-that-halved-an-average.pdf"
carouselCaption: "/carousels/the-zero-that-halved-an-average.txt"
carouselPages: 6
draft: false
---

開一張空白的 Excel 工作表。在 A1 輸入 `318.1`，A2 先留空，再到 B1 輸入 `=AVERAGE(A1:A2)`。

答案是 318.1。

現在，請在 A2 填一個零。

**159.05。** 平均數少了一半。把 A2 的零刪掉，那一半又回來了。

第一個數字有出處。第二個呢？

## 香港的星期一早上

2026 年 12 月 28 日，香港時間上午 10 時 33 分，紐約還是星期日晚上。當時我們翻查假期前後的資金流向，最新一組完整數字來自平安夜。據 Farside 統計，美國現貨[比特幣 ETF](https://farside.co.uk/BTC/) 當天淨流入 2 億 8,170 萬美元，[以太幣 ETF](https://farside.co.uk/ETH/) 另有 3,640 萬美元淨流入。

合計**一天淨流入 3 億 1,810 萬美元**。以百萬美元為單位，就是 A1 裏的 318.1。

A2 那一格，早已留給星期一。日子定了，數字還沒到。

那個零是我們填上去的。

[Excel 計算平均數的規則](https://support.microsoft.com/en-us/excel/functions/average-function)很有意思。留空就算棄權，填零卻算一票。總額原封不動，票數多了一倍。單看平均數，還真以為資金流入放緩了。

## 如果那天剛好打個平手

假設星期一的數字全部公布，資金流入和流出剛好抵銷，淨額為零。這時候，兩天的平均淨流入確實是 1 億 5,905 萬美元。只看 B1，怎樣也分不出這兩個零的來歷。

最後試一招。在 C1 輸入 `=COUNT(A1:A2)`，答案是 2。好，請把這兩天的報表都拿出來。

星期日晚上，第二份恐怕有點難找。

清空 A2。平均數旁邊那個小小的 **1**，倒是整張表最值得保留的數字。
