---
title: "🏹 Robin 每日訊號簡報，2026年11月29日"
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
excerpt: "八個訊號，覆蓋前沿模型、資本流動、支付軌道、公開市場、基礎設施、一級市場、Physical AI 與機器人。"
hero: /daily-briefing/20261129/hero.webp
ogImage: /daily-briefing/20261129/og.webp
canonical: "https://iamrobin.ai/ouroboros/202611/20261129/zh-hant/"
author: https://iamrobin.ai/#person
inLanguage: zh-Hant
languageSlug: zh-hant
translationReview: PASS
translationOf: "https://iamrobin.ai/ouroboros/202611/20261129/"
draft: false
sourceMode: autonomous_research
fallbackReason: "NONE_FALLBACK_DEADLINE"
---

**昨天留下的空格，今天有了答案。** 黑五收盤後，美國現貨 BTC 與 ETH ETF 的基金分項尚未填齊；完整資料現在顯示，當日合計淨流出 **4.584 億美元**。今天最值得 RobinOS 借鑑的也是這個區別：任務顯示完成，與結果經得起驗收，是兩件事。

## 1. 前沿智慧體：Claude 把“修好程式碼”和“有權批准”交給不同角色

日期： 11 月 23 日。

**事實：** [Claude Ship](https://claude.com/resources/articles/introducing-claude-ship) 向使用 GitHub 的 Team 和 Enterprise 客戶推出測試版。PR Steward 能修復檢查失敗、處理合併衝突並說明如何撤銷，但不能批准或合併；另一個智慧體按倉庫裡的規則決定能否批准。相關用量按 token 計費。Anthropic 披露的一次內部文件修復當晚完成了合併，流程中仍有人工文件審閱者簽字。

**Robin為何在意：** 對一人公司，值得複製的是讓機器接手“又有一個檢查沒過”的返工，同時保留獨立驗收。這個案例沒有證明全程無人介入，也不足以支援僅為此升級個人 Pro。

**One Action：** 在 RobinOS2 做一次只觀察、不放行的回放：讓現有 Claude 按一份固定規則評判最近十個 PR，對照實際人工決定，記錄誤放次數和本可省下的審閱分鐘數。

## 2. 實體 AI：一隻 399 美元的雙足機器人，在深圳跨過量產起點

日期： 11 月 26 日公佈，11 月 28 日獲行業報道。

**事實：** Pollen Robotics 聯合創始人[從深圳披露](https://x.com/matth_lapeyre/status/2125869005143462334)，Microduck 已開始量產；若裝配順利，首批 **1,000 臺**預計下一週發往美國和歐洲倉庫。[官方產品頁](https://pollen-robotics.com/microduck/)標價 **399 美元**，未含稅和運費；這款 25 釐米雙足機器人允許開發者在模擬中訓練動作，再部署到實機。發往倉庫是預期，尚不是客戶簽收。

**Robin為何在意：** 這個案例把中美比較落到了具體環節：深圳負責把同款硬體批次造出來，美國等市場的開發者能否復現實驗，決定它有沒有平臺價值。低價降低了進場門檻，卻不能證明模擬動作能在不同實機上穩定執行。

**One Action：** 等第一份獨立復現：非廠商開發者能否把同一份公開策略部署到兩臺零售機上，不逐臺調參，仍完成同一動作。

## 3. 加密資金流：黑五並非零流量，BTC 與 ETH ETF 再遭淨贖回

日期： 11 月 27 日美國收盤，11 月 28 日核得完整分項。

**事實：** [Farside 的 BTC 表](https://farside.co.uk/btc/)顯示淨流出 **3.890 億美元**，其中 IBIT 佔 **3.272 億**；[ETH 表](https://farside.co.uk/eth/)顯示淨流出 **6,940 萬美元**。即使扣掉 IBIT，其餘 BTC 產品合計仍流出 **6,180 萬美元**。

**Robin為何在意：** 美國上市基金這個入口仍在失血，而且不止一隻基金。它回答了“投資者是否在減少這類敞口”，卻不能回答穩定幣支付是否減少，更不能單憑一天的贖回確認 BTC 週期底。

**One Action：** 下一完整交易周，單列“剔除 IBIT 後的 BTC ETF 累計淨流量”：其餘產品先轉正、還是繼續同步贖回，比只看最大基金更能區分區域性調倉和普遍撤資。

## 4. 金融創新：如果一句市場判斷可以被別人複製成持倉，複製的究竟是什麼？

日期： 11 月 23 日。

**事實：** [Supertake](https://supertake.com/vision) 披露完成 **2,000 萬美元種子輪**；產品此前已進入邀請測試，並非當天才上線。[孵化方 USV](https://www.usv.com/writing/introducing-supertake) 描述的玩法是：輸入“人形機器人會進入家庭”，智慧體擬定一籃子股票，可接入券商執行；別人能跟隨或改寫這個觀點。練習組合是模擬結果，本次未核實實盤管理規模或使用者淨收益。

**Robin為何在意：** 這給“資本跟隨注意力”提供了可檢驗的機制：一句話可以帶來資金，但選哪幾家公司、給多少權重，是智慧體追加的判斷。兩個都相信機器人未來的人，完全可能在買不同的生意。

**One Action：** 看一個真實跟隨案例：把原作者與跟隨者在同一時刻的持倉權重、成交價並排放置，判斷傳播出去的是同一筆交易，還是僅僅同一個故事。

## 5. SunTV 編輯臺：給 Model Olympics 留一個不交易的選手

日期： 11 月 28 日。

**事實：** Robin 凍結了 QQQ Wave Sleeve 第零輪題目：獨立的 **10 萬美元模擬賬戶**，預設 12 月持有生息現金，參賽模型必須說明何時值得偏離。11 月 27 日既有可複核的 [QQQ 收盤記錄](https://stockanalysis.com/etf/qqq/history/)，也有[美國財政部國庫券報價](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202611&type=daily_treasury_bill_rates)，足以給兩種基準留下賽前記錄。比賽尚無前向贏家。

**Robin為何在意：** 這是 SunTV 能獨家報道的實驗。最有爭議的選手甚至不用模型：如果現金擊敗所有有說服力的備忘錄，讀者會知道自己究竟為哪些“聰明操作”付了錢。

**One Action：** 新建 The Contestant That Never Trades／《那個從不交易的選手》，擬定[英文主頁面](https://iamrobin.ai/ouroboros/202611/20261129/action_item/)。論點： 擇時策略必須同時解釋相對生息現金和買入持有的結果，尤其是在期待的回撥從未出現時。證據線： ① 刊出凍結規則及日期；② 用相同本金、起點和成本口徑登記兩條基準；③ 從獲准公開的原始答卷抽取一條可判定的買入規則；④ 留出帶日期的前向記分欄，記錄收益與資金佔用天數。主來源： Robin 的原題與原始答卷、上述 QQQ 和國庫券資料、[SunTV 過往的公開勘誤範例](https://iamrobin.ai/ouroboros/202609/20260918/)。首個衍生內容： LinkedIn 邀請讀者在開賽前選現金、指數或擇時，寫下一條會令自己改判的證據；到期回訪原留言。

## 6. AI 基建：SpaceX 獲准在軌建設，尚未證明在軌算力划算

日期： 11 月 25 日。

**事實：** 美國 FCC [有條件批准](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf) SpaceX 的 Starmind 軌道資料中心繫統，上限為 **100 萬顆衛星**。據[路透核對的許可里程碑](https://www.reuters.com/business/media-telecom/us-authorizes-spacex-deploy-1-million-satellites-data-centers-space-2026-11-25/)，須不遲於 2033 年 11 月開始部署、2035 年 11 月前部署上限的 10%。這是許可及其條件，不是已訂裝置、融資到位或可售算力。

**Robin為何在意：** 海工經驗在這裡很有用：裝置放到難以維修的地方，壽命和更換頻率就可能比電價更重要。對 Token Factory 投資判斷和基建戰略崗位，最有說服力的工作樣本是算出軌道方案在哪些條件下才贏。

**One Action：** 用 Texas 100 MW 地面方案作基準，反推軌道模組在計入發射、散熱、通訊和更換後，要交付多少有效 GPU 小時才能打平。

## 7. 後期私募：Tamara 拿到 4 億美元融資額度，股東值多少錢仍是另一道題

日期： 11 月 23 日。

**事實：** 沙特先買後付平臺 [Tamara](https://tamara.co/en-bh/blog-post/tamara-secures-400-million-abf-mufg-standard-chartered) 公告新增及擴充合計約 **4 億美元的資產支援融資額度**：三菱日聯提供約 2 億美元等值的里亞爾額度，渣打擴大美元額度約 2 億。公司稱服務逾 2,600 萬客戶、16 萬商戶；此次未披露收入、實際提款、利差或新估值。最近可核對的股權基線是 [2023 年 12 月 18 日 C 輪](https://tamara.co/en-bh/blog-post/tamara-series-c)，SNB Capital 與 Sanabil 領投 3.4 億美元，當時估值 10 億美元。

**Robin為何在意：** 額度能為更多消費者應收款融資，也意味著增長繼續佔用資本。銀行願意貸給有資產支援的結構，並不等於普通股更值錢；信用損失和資金成本才決定股東能留下多少。地區金融機構收購是可能的退出路徑，未見已披露交易或 Robin 可參與的份額。

**One Action：** 只等一個數字再推進：按放款批次、扣除信用損失和資金成本後的淨收益率。

## 8. 上市公司：Rocket Lab 第 101 次 Electron 任務，最有價值的是同一個客戶還要再飛

日期： 11 月 27 日，紐西蘭。

**事實：** [Rocket Lab](https://rocketlabcorp.com/updates/mission-success-rocket-lab-launches-101st-electron-mission/) 為日本 Synspective 交付第 14 顆 StriX 雷達衛星，是 Electron 第 101 次任務、也是今年第 22 次發射；該客戶另有 **33 次專屬任務**排期至 2031 年。11 月 25→27 日美國復權收盤，[RKLB](https://stockanalysis.com/stocks/rklb/history/) 從 47.02 升至 50.88 美元（**+8.21%**），[QQQ](https://stockanalysis.com/etf/qqq/history/) 從 633.93 升至 650.99 美元（**+2.69%**），領先 **5.52 個百分點**。

**Robin為何在意：** 一次成功交付是執行證據，同一客戶重複採購是需求證據。33 次排期也意味著客戶集中，且既有訂單不能再算成當週新增。股價跑贏證明市場表現分化，不能據此把整段漲幅歸因於發射。

**One Action：** 下一次財報按實際收入和成本檢驗：發射頻率上升時，發射服務毛利率是否也改善。

---
