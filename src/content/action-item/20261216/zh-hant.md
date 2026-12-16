---
title: "一百個 Agent 何時勝過十個"
date: 2026-12-16
updated: 2026-12-16
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261216/hero.webp
ogImage: /action-item/20261216/og.webp
ledgerId: AGENT-TEAM-SCALING-20261216
draft: false
categories:
  - Artificial Intelligence
  - Research
  - Agent Systems
tags:
  - multi-agent systems
  - parallel research
  - agent governance
  - RobinOS
keywords:
  - multi-agent scaling
  - AI research teams
  - agent coordination
  - time to target
author: https://iamrobin.ai/#person
sourceAction: "2026-12-16 Daily Briefing, item 5"
visualHeadline: "100 AGENTS 10X FASTER"
visualSubhead: "1.14× output tokens · measured time to target"
visualFooter: "Parallelism pays after the setup cost."
visualNodes: "SETUP|PARALLELISM|REVIEW|TIME TO TARGET"
thesis: "當並行工作跨過啓動成本，且審查能力與產出一同擴展時，更大的 Agent 團隊才會創造時間優勢。"
excerpt: "Anthropic 發現，100個 Agent 只付出適度的輸出 token 溢價，就能以約十倍於十個 Agent 的速度達到一個有用的研究目標。真正的操作問題是這條擴展曲線從哪裏開始，又在哪裏結束。"
canonical: "https://iamrobin.ai/ouroboros/202612/20261216/action_item/zh-hant/"
inLanguage: zh-Hant
languageSlug: zh-hant
translationOf: "https://iamrobin.ai/ouroboros/202612/20261216/action_item/"
translationReview: PASS
---

# 一百個 Agent 何時勝過十個

快十倍。輸出 token 只多14%。

12月15日，Anthropic 發佈了一份技術報告，其中包含我見過的多 Agent 智能研究中最耐人尋味的發現之一。

在14項研究測試中，100個 AI Agent 組成的團隊，只用了約十分之一的時間，就達到十個 Agent 團隊最終得分的95%；到達該目標時，輸出 token 只約為後者的1.14倍。

十倍的 Agent 數量。適度的 token 溢價。大幅縮短的等待。

對某些研究問題而言，智能似乎擁有一種在經濟上非常迷人的特性：我們可以把探索分散給許多個頭腦，從而壓縮發現所需的時間。

有意思的問題是，這種優勢從哪裏開始，又在哪裏消失。

## 用智能購買時間

想象一下，要研究一百個相互競爭的科學假設。

一名研究者可以逐一檢驗。十名研究者可以分工。一百名研究者則可以同時探索整個空間。

其中的經濟學取決於每項調查能夠多大程度獨立推進、研究者需要共享多少準備工作，以及他們的發現能否被高效合併。

Anthropic 的受控實驗讓我們初步看見了這套機制。

在一項 AI 研究任務中，20個 Agent 團隊在三小時後讓一個模型訓練步驟提速1.9倍。五個 Agent 團隊在同一時段實現了1.5倍提速。

更有意思的是，較大團隊只用了約一半時間，就達到較小團隊的最終表現。

另一項抗體設計實驗也得到一個結果：100個 Agent 只用約一半時間，就達到十個 Agent 所取得的相當預測設計質量。

| 研究實驗 | 較小團隊 | 較大團隊 | 觀察到的優勢 |
|--------|--------|--------|--------|
| 訓練步驟優化 | 5個 Agent | 20個 Agent | 用約一半時間達到較小團隊的最終表現 |
| 14項研究測試 | 10個 Agent | 100個 Agent | 以約十倍速度達到較小團隊最終得分的95% |
| 抗體設計 | 10個 Agent | 100個 Agent | 用約一半時間達到相當的預測質量 |

這些結果之間的差異尤其值得注意。

有些問題為並行探索提供了巨大的空間。另一些問題包含依賴關係，迫使研究者等待前序發現。

每個團隊還要支付啓動成本。

想象一下，讓100個 Agent 去改一個拼寫錯誤。等它們全部收到分工時，一個 Agent 早已完成了工作。

可是，如果把同一批 Agent 放進一個包含大量競爭性研究假設的廣闊空間，經濟學就開始改變。

**當搜索空間大到足以償還組建團隊的成本時，並行智能才開始產生價值。**

## 一個擁有四萬三個 Agent 的組織

Anthropic 的內部經驗，為這種新型組織提供了另一個視角。

其使用最廣的內部 Agent 平台，從2026年3月約5,300個同時活躍 Agent，增至10月的43,000個。

Anthropic 在10月約有5,300名員工。

這個對比描述的是 Agent 同時活動的規模。要把它換算成人類等效就業人數，需要完全不同的證據。

更令我感興趣的是，Agent 如何組織自己，以及它們的任務如何演化。

| 內部活動 | 3月 | 10月 |
|--------|--------|--------|
| 同時活躍的 Agent | 5,300 | 43,000 |
| 在十個以上團隊中工作的 Agent | 1% | 72% |
| 用於至少需要人類一週工作的任務的輸出 | 4% | \~70% |
| 成功協作會話中的開放式工作 | 5% | 41% |

正在形成的模式非常鮮明。更大的團隊越來越多地伴隨更長、更開放的任務。

這八個月裏，模型、軟件、任務選擇和組織實踐同時發生變化。因此，觀察性證據仍無法分離每項改變各自帶來的貢獻。

即便如此，它仍指向一個耐人尋味的 AI 原生企業方向。

委派的單位可以逐漸從一項任務，演化成整個問題。

研究者可以不再要求 Agent 執行一個特定方案，而是提出一個科學問題，讓團隊探索不同方法、挑戰假設併合並發現。

人類提供問題。智能組織搜索。

## 誰來閲讀四萬三個 Agent？

Anthropic 的報告裏，藏着一個荒誕得十分精彩的經濟問題。

公司估算，2026年5月，一名工程師需要超過十個工作周，才能讀完 Agent 一週的輸出。

想象一下，度假一週後回來，發現智能助手為你準備了兩個半月的閲讀材料。

你的企業成功自動化了生產，同時創造了對你注意力的巨量新需求。

到10月，約三分之一的 Agent 輸出 token 用於檢查。Agent 在約三分之二的會話中糾正了自己。

驗證本身已經成為工作的重要組成部分。

多 Agent 系統的經濟學在這裏變得格外有趣。增加 Agent 可以加快發現，而審查這些發現又會產生另一層智能需求。

一個有用的研究團隊需要探索者、批評者，以及解決分歧的機制。它的所有者最終需要的是一個可信結果，而且要能在人類可承受的時間內理解它。

Anthropic 還描述了工程控制：為每個 Agent 提供身份、默認阻止對外訪問、只允許獲批目的地、隔離敏感分區，並讓 Agent 相互審查工作。

這些控制有助於限制分佈式活動的後果。它們面對全部可能故障時的有效性，仍是一個需要實證回答的問題。

當智能變得充裕，驗證與隔離也會成為其生產經濟學的一部分。

## 給 RobinOS 的一個實驗

我很想在量化研究中探索這種現象。

設想一份大型歷史市場數據集，以及一個研究問題：哪些交易假設可以經受真實交易成本、變化的市場環境和獨立證偽嘗試？

一組 Agent 可以同時探索不同假設。另一些 Agent 可以檢查統計弱點、調查過擬合，並嘗試復現看似有希望的發現。

這個研究問題天然適合並行。可是，它的經濟價值取決於最終存活下來的發現質量。

我會先從較小團隊開始，把其結果保存為基線。然後，我會給較大團隊同一個研究問題、數據、評估標準和權限。

四個指標可以決定增加的智能是否值得：

- **啓動時間\:** 團隊開始有效研究所需的時間。
- **並行度\:** 問題實際允許多少獨立探索。
- **審查負擔\:** 驗證發現所需的人力與計算資源。
- **達到目標的時間\:** 每個團隊多快達到同一個預先定義、可復現的證據標準。

財務比較還應包括 token、運行基礎設施、工具調用、人工審查和故障恢復。

100個 Agent 的團隊或許能更快發現一個穩健假設。它也可能產出同一個統計錯誤的一百種迷人變體。

兩種結果都能教會我們一些東西。

目前，Anthropic 的結果為開展這項實驗提供了一個令人信服的理由。獨立復現仍在等待，RobinOS 也尚未根據這份證據建立自己的擴展曲線。

## 正在形成的發現價格

幾個世紀以來，研究組織一直受到一項熟悉的約束：招募更多科學家需要時間，協調工作需要精力，專業知識只能逐步積累。

AI 帶來了另一種可能：為一個問題的生命週期臨時組建一支研究團隊。

五個 Agent 處理一項適中的調查。20個處理困難的工程問題。100個處理廣闊的科學搜索。

當證據顯示並行探索存在生產機會時，團隊可以擴大；當剩餘工作變得順序化時，團隊可以縮小。

這種彈性比 Agent 的絕對數量更讓我着迷。

最終的經濟優勢，可能來自只在問題能從中受益時，精確購買智能。

**我們的抱負，是縮短一個迷人問題與一個可信答案之間的距離。能夠實現這一抱負的最小團隊，才應該得到這份工作。**

## 來源

- Anthropic Institute，2026年12月15日：[Agent 擴展研究](https://www.anthropic.com/institute/scaling-agents)。
- Anthropic Institute：[完整技術報告](https://assets.claude.com/0cc541ea7ca88ae952caee54060fba473d45947d.pdf)。
- Anthropic Institute：[一頁研究發現摘要](https://assets.claude.com/cf59910693c2c7a052a0ba62959907ca1ec2fcc3.pdf)。
- Anthropic：[就業與 Agent 輸出研究](https://www.anthropic.com/research/employment-at-anthropic)。
- Anthropic：[多 Agent 治理研究](https://www.anthropic.com/research/multi-agent-governance)。
