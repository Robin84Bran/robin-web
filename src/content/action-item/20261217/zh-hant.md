---
title: "結束通話後仍在工作的 Agent"
date: 2026-12-17
updated: 2026-12-17
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261217/hero.webp
ogImage: /action-item/20261217/og.webp
ledgerId: POST-CALL-DELEGATION-20261217
draft: false
categories:
  - Artificial Intelligence
  - Agent Systems
  - Human Machine Collaboration
tags:
  - voice agents
  - asynchronous agents
  - delegation
  - Gemini Live
keywords:
  - post-call task completion
  - voice agent delegation
  - full-duplex AI
  - cost per completed assignment
author: https://iamrobin.ai/#person
sourceAction: "2026-12-17 Daily Briefing, item 5"
visualHeadline: "THE WORK CONTINUES"
visualSubhead: "The call ends · the assignment remains"
visualFooter: "Evidence, recovery, judgment."
visualNodes: "BRIEF|EXECUTE|RECOVER|RETURN"
thesis: "當語音 Agent 能在通話結束後可靠完成工作、從失敗中恢復並帶著證據回來，它就成為了一個委派系統。"
excerpt: "Google 的新 Live 模型讓一次對話的結束成為一項任務的開始。真正的檢驗，是告別之後會帶回什麼。"
canonical: "https://iamrobin.ai/ouroboros/202612/20261217/action_item/zh-hant/"
inLanguage: zh-Hant
languageSlug: zh-hant
translationOf: "https://iamrobin.ai/ouroboros/202612/20261217/action_item/"
translationReview: PASS
---

# 結束通話後仍在工作的 Agent

在一場與 AI 的對話裡，最有意思的時刻，也許很快會變成你結束通話的那一刻。

12月16日，Google DeepMind 推出 Gemini Live 1 與 Gemini Live Duplex 1。新模型承諾更自然的對話、同時聽與說，以及在回應時觀察攝像頭或共享螢幕的能力。

然而，Google 公告中的一項功能格外吸引我。

Google 表示，Gemini 手機 App 可以在使用者結束通話後繼續執行任務。

想象一下：你在辦公室裡邊走邊看，把手機對準某件需要處理的事情，說明你希望完成什麼，然後出去吃午飯。

對話結束了。工作仍在繼續。

這個微小變化把語音 AI 帶進了一個迷人的新領域：委派。

## 對話變成發稿單

想象你透過手機攝像頭向 AI Agent 展示三件陌生裝置。

你解釋說自己正考慮更換它們，希望瞭解規格、尋找相容替代品，並比較保留與更換的經濟性。

Agent 問了幾個問題。你澄清預算和優先次序。

然後你說再見。

在這個假想場景裡，對話建立了任務。研究在之後發生。最終，你收到一份足以支援決定的有用結果。

這很像我給一位人類同事交代工作。

價值來自兩點：我們能多快形成對問題的共同理解，以及這種理解建立後，我能重新獲得多少自由。

Google 的兩款新模型從不同方向接近這項願景中的對話部分。

Gemini Live 1 是其生產級實時對話模型，支援70多種語言和2,000多種聲音。Google 表示，它擁有更強的多語言任務完成能力，並能在思考和執行多步驟工具呼叫時講述進度。

Gemini Live Duplex 1 引入同時看、聽、說的能力。它可以一邊說話一邊繼續觀察攝像頭或共享螢幕，接納打斷，並區分簡短的聽者回應與試圖接管對話。

兩款模型都在12月16日進入 Google AI Studio 與 Live Interactions API。Gemini Live 1 也開始在 Gemini 手機 App 中推出；Google 在那裡描述了非同步任務完成，包括在使用者結束通話後完成工作，以及一次接收多項待辦。

可用範圍仍取決於逐步推出的進度。

這兩種能力的組合尤其有意思。更自然的對話可以讓委派更容易；非同步執行可以讓這種委派產生經濟價值。

## 恰到好處的沉默也是智慧

Google DeepMind 在推出模型的同時釋出 LiveAV-Bench，這是一個用於考察實時視聽互動的基準。

它的規模可觀：861段固定影片、1,944個評分時刻、16.4小時素材，以及13種場景。

論文比較四個實時多模態系統，其總指數得分介於47.1到72.8。Gemini Live Duplex 1 在受測系統的自然交流與響應速度方面領先。

但另一組數字更讓我著迷。

各系統的主動視覺回應得分只有0.4到29.3。

Agent 可能看到攝像頭前正發生一件相關的事。判斷這件事是否值得立刻打斷，需要另一種智慧。

想象我在多個視窗之間切換，同時與 AI 討論一張金融圖表。有時我希望它指出有趣的模式；有時我只是在找一份檔案；有時我正在思考，希望獲得片刻安靜。

同一件視覺事件，會隨著我的意圖承載不同意義。

基準論文指出，讓對話保留停頓與及時回應之間仍存在尚未解決的取捨。

就連評估這些互動也需要判斷。研究人員在部分內容決定中使用 LLM 裁判；它與人類評分者的一致率為78.6%，而人類評分者之間的一致率為79.8%。

這些是 Google 自己的基準結果。它們描述公開評估條件下的互動質量。通話後執行能力仍等待獨立復現。

令我感興趣的是，兩種智慧之間正在出現一條界線。

一種知道何時開口。

另一種知道在說完之後該做什麼。

## 告別之後，什麼會回來？

一位接下任務的同事會建立一種預期。

如果我請某人比較三家供應商，我會期待一份比較。如果一家供應商沒有回覆，我會期待知道哪些資訊仍不可得。如果下一步需要採購，我會期待這個決定回到我手上。

當語音 Agent 繼續獨立工作時，同樣的原則也變得重要。

我希望它最終的回應能回答三個簡單問題。

- **完成了什麼？** 展示結果與支援它的證據。
- **途中發生了什麼？** 解釋有影響的失敗、未完成工作與任何恢復嘗試。
- **什麼需要我判斷？** 指明仍屬於我許可權之內的決定。

再看更換裝置的例子。

一份有用的結果可以包含三個相容替代品、它們有檔案支援的規格、價格與來源連結。價格仍不可得的供應商會被列為未解決事項。實際採購則繼續需要單獨授權。

Agent 可以完成大量工作，同時保留調查機會與投入資源之間的區別。

正是在這裡，對話助手開始擁有委派系統的特徵。

最初對話的質量很重要。最終交付的質量也要單獨衡量。

## 結束通話的經濟學

Google 報告稱，透過隱式上下文快取，兩款新模型的快取輸入 token 可獲得95%折扣。

對於長時間互動，這是一項有意思的定價功能，因為 Agent 可能會反覆使用此前提供的上下文。

折扣只適用於快取輸入 token。任務的總經濟性還取決於新輸入、生成輸出、工具使用、執行時間與失敗恢復。

對於一家 AI 原生企業，我更想關注另一個計量單位：**每項有用且已完成任務的成本。**

想象兩個語音 Agent 接到同一份研究發稿單。

一個帶來愉快對話，卻需要後續多次交流才能完成工作。另一個在一場短對話中建立任務，稍後帶回可用結果。

它們的對話表現說明了一些事。它們消耗的人類注意力則說明另一些事。

Google 的公告沒有報告通話後工作流的幾項重要數字：完成率、最長無人值守時長、人工介入率、恢復率，以及每項有用且已完成任務的總成本。

這些指標有助於確定非同步語音委派的經濟意義。

對於 RobinOS，我希望未來用完全相同的任務、對等許可權和預先定義的可接受交付標準做一次比較。實驗將測量實際完成情況、總成本，以及從交代任務到驗收所需要的人類注意力。

這項比較仍待進行。

最有吸引力的結果，是一個需要我投入更少注意力、同時產出同等或更有用工作的 Agent。

## 結束對話的自由

語音作為通往智慧的介面一直讓我著迷，因為它容納了好奇心真實發生的方式。

走路時冒出一個想法；看見陌生事物時出現一個問題；一個念頭意外引向另一個念頭。

說話讓這些發現自然展開。

非同步執行帶來更進一步的可能：一場對話可以成為一項獨立工作的起點，讓人繼續前行，而智慧繼續探索。

技術挑戰遠不只理解口頭請求。它還包括儲存請求的含義、尊重其中的許可權、從失敗中恢復，並交回一個配得上最初信任的結果。

Google 的公告開啟了這扇門。最終帶回來的成果有多好，將決定我們能穿過它走多遠。

對我而言，語音 AI 最終的承諾落在一種再普通不過的人類體驗上：向一位能幹的同事解釋一件事，說聲再見，然後安心去思考別的事情。

**一場精彩的對話讓我想繼續說下去。一個出色的委派系統給我停下來的自由。**

## 來源

- Google DeepMind，2026年12月16日：[Introducing Gemini Live 1 and Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)。
- Google DeepMind：[LiveAV-Bench: Evaluating Real-Time Audio-Visual Full-Duplex Assistants](https://storage.googleapis.com/gweb-uniblog-publish-prod/documents/liveav-bench__evaluating_real-time_audio-visual_full-duplex_assistants.pdf)。
- Google AI Studio：[Live API documentation](https://aistudio.google.com/docs/live-api)。
