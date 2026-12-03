---
title: "股票代幣化獎勵活動結束後，發生了甚麼？"
date: "2026-12-03"
updated: "2026-12-03"
section: "Ouroboros"
series: "Daily Special"
lane: "RESEARCH"
tags: ["可編程金融", "代幣化股票", "市場流動性"]
keywords: ["xStocks", "OKX", "X Layer", "Uniswap V3", "TTWOx", "流動性獎勵"]
categories: ["研究", "金融基礎設施"]
excerpt: "一項活動結束後，1,000 美元代幣化股票報價大幅改善；重疊的獎勵令更深層的補貼問題保持開放。"
hero: "/daily-special/20261203/hero.png"
ogImage: "/daily-special/20261203/og.png"
canonical: "https://iamrobin.ai/ouroboros/202612/20261203/special/zh-hant/"
author: "https://iamrobin.ai/#person"
inLanguage: "zh-Hant"
draft: false
translationReview: "PASS"
sourceSignal: 4
researchScope: "一項有界的公開資料與唯讀鏈上報價研究，觀察 X Layer 上單一 USDG/wTTWOx 池跨越一個指定獎勵截止時間的變化。沒有連接錢包、發送交易、買賣、提供流動性、配置資本、聯絡公司，也沒有執行任何底層投資決定。"
artifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
evidenceSources: ["https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks", "https://web3.okx.com/earn/activity/xpoints-rwa-lp", "https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards", "https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards", "https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894", "https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints", "https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments"]
---
# 股票代幣化獎勵活動結束後，發生了甚麼？

提起股票市場，人們通常會想到公司股份、證券戶口，以及交易所的開市鐘聲。代幣化股票把這種體驗的一個版本帶到區塊鏈上：這些數碼工具旨在追蹤大家熟悉的股份價值，並透過同樣用於加密貨幣的基礎設施進行交易。

這帶來一個實際難題：代幣需要有人願意以合適的價格與你兌換。對於買入金額不大的人來說，關鍵是手上的錢究竟能買到多少。

一個與電子遊戲公司 Take-Two Interactive 相關的小型資金池，正好提供了值得細看的例子。2026 年 11 月期間，OKX 推廣獎勵，鼓勵用戶向其 X Layer 區塊鏈上的交易池提供資產。幾項活動的截止時間都落在 12 月 1 日。我們追蹤其中一個池在這個時間分界前後的情況，觀察一筆 1,000 USDG 的報價有何變化。

接下來兩天，按我們採用的量度方法，報價明顯改善。要理解這項改善說明了甚麼，便需要同時看看交易機制和獎勵時間表。

## 這個交易櫃台如何運作

池內的金融工具來自 **xStocks**。這是 Backed／Payward 關聯公司的產品，發行追蹤股票或交易所買賣基金的代幣化債務證券。xStocks 表示，其產品由受規管託管機構持有的相關資產作一對一支持。持有人透過證券條款取得相關資產的投資敞口；股東權利則仍然屬於直接持有股份的人。能否使用這些產品，也取決於所在地區。

這個池使用的是經封裝的 Take-Two Interactive xStock，簡稱 **wTTWOx**，並以與美元掛鈎的穩定幣 **USDG** 作為交易配對。

OKX 經營加密貨幣交易所、錢包服務，以及承載這個池的 X Layer 區塊鏈。**Uniswap V3** 提供自動兌換機制。稱為「流動性提供者」的參與者把資產放進池內，並選定這些資產可供交易的價格區間。當交易用到他們提供的流動性時，他們便賺取手續費。

可以把它想像成一個兌換櫃台，貨品按不同價格放在各層貨架上。小額購買只需從最近的一層取貨；較大額的購買可能要伸延至更遠的貨架，逐步接受較不利的價格。提供者則決定在哪些貨架上補貨。

這個比喻也解釋了，為何池內資產的總值只能說明部分情況。對某一位買家而言，真正重要的是訂單沿途經過的價格區間內，有多少可供成交的資產。

獎勵令提供者多了一個補貨的理由，有助新市場吸引資金，並提供更好的報價。商業上的問題也隨之而來：**當這些額外獎勵結束後，還有多少具實用價值的交易承接能力留下來？**

## 同一個截止時間，幾項不同安排

11 月 10 日，OKX 公布 **Boost X Liquidity 第 6 期**活動，向合資格的 X Layer 資金池提供合共 250,000 USDG 獎勵。活動至 12 月 1 日 UTC 時間 07:00，即香港時間下午 3 時結束。合資格參與者按其賺取手續費的佔比分配獎勵。

另一項 OKX xStocks 活動則提供總值 200,000 美元的獎勵，讓透過活動頁面向指定池加入流動性的用戶瓜分。這項活動的截止時間相同。

這些都是各項活動公布的獎勵金額。單憑公告，只能確定可供分配的獎勵預算；個別參與者實際賺取多少，取決於資格和參與情況。

我們把觀察對象固定在同一個交易櫃台：X Layer 上、**交易手續費為 0.05%** 的 Uniswap V3 USDG/wTTWOx 池。我們只觀察一個方向，即花費 USDG 換取 wTTWOx，並以 1,000 USDG 作為主要訂單金額。

12 月 1 日 UTC 時間 06:55，即截止前五分鐘，池內報價為 **1,000 USDG 可換取約 3.86457 wTTWOx**。

為了理解這個報價，我們亦查詢在同一個已記錄的區塊鏈狀態下，1 USDG 可以換到多少。這筆小額訂單提供了當時的參考價格。相對於這個參考，1,000 USDG 訂單中，**每 USDG 換得的 wTTWOx 少了 8.56%**。

這個差距，就是本文採用的價格衝擊量度。用日常語言來說，它反映當訂單從極小額增加至選定金額時，兌換率惡化了多少。

UTC 時間 07:05，即截止後五分鐘，我們再次觀察。1、100 和 1,000 USDG 的報價，全部與之前完全相同。

這十分鐘內，交易櫃台保持穩定。這次觀察捕捉到截止時間前後的即時情況；要知道有沒有持續變化，則需要看更長的時間。

## 兩天後，差距大幅收窄

下一次觀察是在香港時間 12 月 3 日 09:05:27。

當時，池內報價為 **1,000 USDG 可換取約 4.14519 wTTWOx**。更值得留意的是，與同一時刻的 1 USDG 參考訂單相比，這筆較大額訂單中，**每 USDG 換得的 wTTWOx 只少了 0.92%**。

量度所得的價格衝擊，從約 8.56% 降至約 0.92%。

代幣數量與價格衝擊之間的區別很重要。這兩天內，wTTWOx 本身的價格也有變動，因此報價所提供的代幣數量增加，並不單純反映池承接訂單的能力。把每筆大額報價與其當時的小額訂單參考價格比較，有助分辨訂單規模帶來的價格損失，以及整體價格水平的變動。

按這項量度，12 月 3 日在這個池以 1,000 USDG 買入時，兌換率隨訂單增大而惡化的程度明顯減輕。

這些觀察透過 X Layer 的公開區塊鏈介面，以唯讀請求調用 Uniswap 報價合約取得。合約根據池內已記錄的狀態，計算可換得的數量。所有觀察都只是報價計算，並沒有執行交易，資金全程沒有移動。

觀察範圍刻意限定為：這個池內、這個交易方向、這幾個時刻的兌換率。網絡費用、跨鏈橋費用及封裝代幣的贖回成本，均不在計算之內。如要與 NASDAQ 上的 Take-Two 股份或中心化交易所價格比較，則需要另行量度。

就我們實際量度的問題而言——這個池的兌換率會隨訂單金額增加而惡化多少——改善是明確的。

## 獎勵在時間分界之後仍然持續

時間表提供了關鍵背景。

在 12 月 1 日同一個 UTC 時間 07:00 分界點，OKX 的 **Boost X Liquidity 第 7 期**活動開始。這一期再向合資格的 X Layer 池提供合共 200,000 USDG 獎勵，預定持續至 2027 年 1 月 4 日。

另一項 xStocks 活動亦保留了 **25% 額外 xPoints 獎勵，直至 12 月 20 日**。xPoints 是參與積分，日後是否有任何價值，仍然不確定。

此外，我們在 12 月 3 日擷取即時 TTWOx 池產品頁面時，頁面仍然顯示 OKX 獎勵說明，其公開頁面資料亦將產品標示為附有獎勵。這支持一個直接的解讀：這個池仍然以設有獎勵的產品形式展示。要確定某一位提供者實際賺取多少，則需要該提供者的具體證據。

因此，12 月 1 日標誌着多項重疊獎勵之間的交接。它讓我們得以觀察活動接棒時的情況。若要測試補貼完全消失後的交易承接能力，便需要另一段觀察期。

據 xStocks 所述，整體推廣投入相當可觀。它在 12 月 2 日刊出的合作夥伴案例研究中表示，OKX 已在流動性及交易活動中提供超過 200 萬美元的穩定幣獎勵。這個數字來自發行方對合作的敘述，應按這個來源理解。

這些獎勵也說明了，為何活動時間表與報價本身同樣值得關注。一項宣傳活動結束時，另一項可能同時開始，而參與獎勵又按第三套時間表運行。

我們的一星期檢查點落在 **12 月 8 日**，即本文日期的五天後。屆時的觀察可以延長記錄。要回答最初關於補貼的問題，還需要一段相關獎勵確實已經結束的時期。

目前的發現令人鼓舞，而且範圍清晰：在一項具名活動結束兩天後，這個池對 1,000 USDG 買入訂單所報的價格損失大幅縮小，而重疊的獎勵仍在持續。

當代幣化市場的承諾可以化成一筆金額明確的訂單報價，它便變得更具體。在這個例子中，報價顯著改善。下一章要看的是，當額外獎勵告一段落，貨架上是否仍然有貨。

**資料來源**

- [xStocks 對其與 OKX 合作的敘述](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks)，刊於 2026 年 12 月 2 日。
- OKX 的[第 6 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards)及[第 7 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards)。
- OKX 的 [xStocks 獎勵活動](https://web3.okx.com/earn/activity/xpoints-rwa-lp)及 [TTWOx–USDG 池頁面](https://web3.okx.com/earn/product/uniswap-v3-x-layer-ttwox-usdg-42894)，於 12 月 3 日擷取。
- 量度所用的基礎設施：[X Layer 公開 RPC 文件](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints)及 [Uniswap V3 在 X Layer 的部署資料](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments)。報價觀察使用了 X Layer 區塊 77339064、77339664 及 77490890。
