---
title: "獎勵結束了，報價反而改善了"
storySlug: "the-reward-ended-the-quote-improved"
date: "2026-12-03"
updated: "2026-12-03"
lane: "INVEST"
excerpt: "一項代幣化股票活動到期後，1,000 USDG 的報價反而大幅改善。這一反轉說明，檢驗流動性時必須把完整的獎勵日曆放進研究設計。"
hero: "/binary-stories/the-reward-ended-the-quote-improved/hero.webp"
ogImage: "/binary-stories/the-reward-ended-the-quote-improved/og.webp"
keywords: ["代幣化股票", "市場流動性", "xStocks", "OKX", "Uniswap V3", "價格衝擊"]
canonical: "https://iamrobin.ai/binary/stories/the-reward-ended-the-quote-improved/zh-hant/"
inLanguage: "zh-Hant"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261203/special/"
sourceArtifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
carouselPdf: "/carousels/the-reward-ended-the-quote-improved.pdf"
carouselCaption: "/carousels/the-reward-ended-the-quote-improved.txt"
carouselPages: 7
draft: false
---

12 月 1 日 UTC 時間 07:00，一項流動性獎勵活動抵達了公開的終點。

截止前五分鐘，在 X Layer 上一個 Uniswap V3 池中，1,000 USDG 約可兌換 3.86457 枚封裝版 Take-Two xStock。截止後五分鐘，報價完全相同。

兩天後，反轉出現了。

同樣的 1,000 USDG 約可兌換 4.14519 wTTWOx。更重要的是，與同一區塊狀態下的 1 USDG 參考報價相比，大額訂單的價格損失從 8.56% 降至 0.92%。

獎勵結束了，報價反而改善了。

這聽起來像是「無補貼流動性」獲勝的清晰證據。其實不是。報價改善是真實的，但補貼檢驗從未進入真正的黑暗時段。

## 一筆報價，是沿著貨架往裡走

Uniswap V3 並不是把所有庫存均勻堆在一起。流動性提供者選擇資產參與交易的價格區間。小額訂單可能只取用離櫃台最近的庫存；大額訂單則可能跨過更多價格刻度，得到逐漸變差的兌換比率。

可以把它想成一家商店：同一種商品以不同價格放在不同貨架上。第一件商品就在櫃台旁，大購物籃則需要往更深處走。

本次觀察固定了路線：用 USDG 換取封裝版 TTWOx，手續費檔位為 0.05%，主要訂單為 1,000 USDG。同一區塊的 1 USDG 報價提供參考價格。這一點很重要，因為兩天內 Take-Two 的參考價格也在變化。

截止前，1,000 USDG 的報價跨過 21 個已初始化價格刻度；12 月 3 日只跨過 4 個。訂單穿過貨架的路徑明顯變得更平緩。

![固定的 1,000 USDG 訂單在截止日兩天後跨過更少的價格區間，而另一隻獎勵時鐘已經開始運轉。](/binary-stories/the-reward-ended-the-quote-improved/hero.webp)

全程沒有交易。觀察只呼叫 X Layer 公共介面和 Uniswap 報價合約，測量池子在已記錄狀態下會返回什麼，並不等於錢包扣除網路費、跨鏈費或贖回成本後的實際所得。

## 終點線後面，還有另一隻時鐘

活動截止時間是真實的。OKX 的 Boost X Liquidity 第 6 期向符合條件的池子提供合計 250,000 USDG，並在 12 月 1 日 UTC 時間 07:00 結束。

同一時刻，第 7 期開始。它向符合條件的 X Layer 池子再提供 200,000 USDG，計畫持續至 2027 年 1 月 4 日。

另一項 xStocks 活動還有獨立的時間表：25% xPoints 額外獎勵持續至 12 月 20 日。12 月 3 日，TTWOx 池的公開頁面仍把它標為帶有獎勵。xPoints 是參與積分，其未來價值沒有保證。

所以，這個日曆更像接力賽，而不是關燈。一根接力棒抵達終點時，另一根已經出發。

這改變了結果的含義。報價改善發生在一項已命名活動結束之後，卻不是發生在所有激勵消失之後。

## 這個反轉仍然帶來有用發現

狹義結果令人鼓舞：在這個池子、這個方向和這個訂單規模下，兩天後測得的價格損失顯著縮小。一個明確的鏈上市場，為一筆適中訂單提供了更好的報價。

反轉也暴露了一個常見研究錯誤：把某一項活動的截止日，當作整個經濟機制的截止日。

流動性激勵可能有多隻時鐘：公開活動的終點、下一期活動的起點、池子自身的獎勵標籤、積分的有效期，以及每個提供者決定保留或移動庫存的更慢節奏。

只觀察第一隻時鐘，可能得到正確的測量，卻講出錯誤的故事。

真正的問題不是「截止後報價是否改善」，而是「報價改善時，哪些激勵仍在運行」。

## 真正的檢驗，要等最後一隻獎勵時鐘停止

乾淨的留存檢驗需要選擇相關激勵確實結束的窗口，並保持同一個池地址、手續費檔位、交易方向、訂單規模、1 USDG 參考報價和市場時段規則。還要確認即時產品頁面不再顯示獎勵。

之後，觀察才能區分三種情況：手續費本身足以讓提供者保留庫存；獎勵結束後流動性變薄；或池子因活動之外的原因變化，例如參考股價、提供者調倉或其他市場的活動。

「一週後」不自動等於「沒有補貼的一週」。只有當機制真正跨過邊界時，日期才是有效的實驗邊界。

這就是更大的發現。代幣化市場的承諾，只有落實為特定訂單的實際報價，才會變得可理解。但報價只是回執的一半，另一半是創造這份報價的獎勵日曆。

12 月 3 日，對我們測量的訂單而言，貨架備貨更充足了。下一章要等額外獎勵時鐘真正停止後再寫。

## 來源與範圍

本文使用 OKX 的[第 6 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards)、[第 7 期公告](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards)、[xStocks 活動頁面](https://web3.okx.com/earn/activity/xpoints-rwa-lp)、xStocks 的[合作案例](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks)、[來源 Special](https://iamrobin.ai/ouroboros/202612/20261203/special/)，以及 [X Layer](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints) 與 [Uniswap V3](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments) 的公開文件。

三次報價使用 X Layer 區塊 77,339,064、77,339,664 和 77,490,890。結果只覆蓋一個池子、一個方向、三個時刻和唯讀報價計算；不包括網路費、跨鏈費、封裝資產贖回成本，也不比較納斯達克或中心化交易所。沒有連接錢包、發送交易、提供流動性或執行任何投資與資本配置行動。
