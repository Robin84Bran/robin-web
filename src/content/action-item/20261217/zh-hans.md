---
title: "挂断后仍在工作的 Agent"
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
thesis: "当语音 Agent 能在通话结束后可靠完成工作、从失败中恢复并带着证据回来，它就成为了一个委派系统。"
excerpt: "Google 的新 Live 模型让一次对话的结束成为一项任务的开始。真正的检验，是告别之后会带回什么。"
canonical: "https://iamrobin.ai/ouroboros/202612/20261217/action_item/zh-hans/"
inLanguage: zh-Hans
languageSlug: zh-hans
translationOf: "https://iamrobin.ai/ouroboros/202612/20261217/action_item/"
translationReview: PASS
---

# 挂断后仍在工作的 Agent

在一场与 AI 的对话里，最有意思的时刻，也许很快会变成你挂断的那一刻。

12月16日，Google DeepMind 推出 Gemini Live 1 与 Gemini Live Duplex 1。新模型承诺更自然的对话、同时听与说，以及在回应时观察摄像头或共享屏幕的能力。

然而，Google 公告中的一项功能格外吸引我。

Google 表示，Gemini 手机 App 可以在用户结束通话后继续执行任务。

想象一下：你在办公室里边走边看，把手机对准某件需要处理的事情，说明你希望完成什么，然后出去吃午饭。

对话结束了。工作仍在继续。

这个微小变化把语音 AI 带进了一个迷人的新领域：委派。

## 对话变成发稿单

想象你通过手机摄像头向 AI Agent 展示三件陌生设备。

你解释说自己正考虑更换它们，希望了解规格、寻找兼容替代品，并比较保留与更换的经济性。

Agent 问了几个问题。你澄清预算和优先次序。

然后你说再见。

在这个假想场景里，对话建立了任务。研究在之后发生。最终，你收到一份足以支持决定的有用结果。

这很像我给一位人类同事交代工作。

价值来自两点：我们能多快形成对问题的共同理解，以及这种理解建立后，我能重新获得多少自由。

Google 的两款新模型从不同方向接近这项愿景中的对话部分。

Gemini Live 1 是其生产级实时对话模型，支持70多种语言和2,000多种声音。Google 表示，它拥有更强的多语言任务完成能力，并能在思考和执行多步骤工具调用时讲述进度。

Gemini Live Duplex 1 引入同时看、听、说的能力。它可以一边说话一边继续观察摄像头或共享屏幕，接纳打断，并区分简短的听者回应与试图接管对话。

两款模型都在12月16日进入 Google AI Studio 与 Live Interactions API。Gemini Live 1 也开始在 Gemini 手机 App 中推出；Google 在那里描述了异步任务完成，包括在用户挂断后完成工作，以及一次接收多项待办。

可用范围仍取决于逐步推出的进度。

这两种能力的组合尤其有意思。更自然的对话可以让委派更容易；异步执行可以让这种委派产生经济价值。

## 恰到好处的沉默也是智能

Google DeepMind 在推出模型的同时发布 LiveAV-Bench，这是一个用于考察实时视听互动的基准。

它的规模可观：861段固定视频、1,944个评分时刻、16.4小时素材，以及13种场景。

论文比较四个实时多模态系统，其总指数得分介于47.1到72.8。Gemini Live Duplex 1 在受测系统的自然交流与响应速度方面领先。

但另一组数字更让我着迷。

各系统的主动视觉回应得分只有0.4到29.3。

Agent 可能看到摄像头前正发生一件相关的事。判断这件事是否值得立刻打断，需要另一种智慧。

想象我在多个窗口之间切换，同时与 AI 讨论一张金融图表。有时我希望它指出有趣的模式；有时我只是在找一份文件；有时我正在思考，希望获得片刻安静。

同一件视觉事件，会随着我的意图承载不同意义。

基准论文指出，让对话保留停顿与及时回应之间仍存在尚未解决的取舍。

就连评估这些互动也需要判断。研究人员在部分内容决定中使用 LLM 裁判；它与人类评分者的一致率为78.6%，而人类评分者之间的一致率为79.8%。

这些是 Google 自己的基准结果。它们描述公开评估条件下的互动质量。通话后执行能力仍等待独立复现。

令我感兴趣的是，两种智能之间正在出现一条界线。

一种知道何时开口。

另一种知道在说完之后该做什么。

## 告别之后，什么会回来？

一位接下任务的同事会建立一种预期。

如果我请某人比较三家供应商，我会期待一份比较。如果一家供应商没有回复，我会期待知道哪些信息仍不可得。如果下一步需要采购，我会期待这个决定回到我手上。

当语音 Agent 继续独立工作时，同样的原则也变得重要。

我希望它最终的回应能回答三个简单问题。

- **完成了什么？** 展示结果与支持它的证据。
- **途中发生了什么？** 解释有影响的失败、未完成工作与任何恢复尝试。
- **什么需要我判断？** 指明仍属于我权限之内的决定。

再看更换设备的例子。

一份有用的结果可以包含三个兼容替代品、它们有文件支持的规格、价格与来源链接。价格仍不可得的供应商会被列为未解决事项。实际采购则继续需要单独授权。

Agent 可以完成大量工作，同时保留调查机会与投入资源之间的区别。

正是在这里，对话助手开始拥有委派系统的特征。

最初对话的质量很重要。最终交付的质量也要单独衡量。

## 挂断的经济学

Google 报告称，通过隐式上下文缓存，两款新模型的缓存输入 token 可获得95%折扣。

对于长时间互动，这是一项有意思的定价功能，因为 Agent 可能会反复使用此前提供的上下文。

折扣只适用于缓存输入 token。任务的总经济性还取决于新输入、生成输出、工具使用、执行时间与失败恢复。

对于一家 AI 原生企业，我更想关注另一个计量单位：**每项有用且已完成任务的成本。**

想象两个语音 Agent 接到同一份研究发稿单。

一个带来愉快对话，却需要后续多次交流才能完成工作。另一个在一场短对话中建立任务，稍后带回可用结果。

它们的对话表现说明了一些事。它们消耗的人类注意力则说明另一些事。

Google 的公告没有报告通话后工作流的几项重要数字：完成率、最长无人值守时长、人工介入率、恢复率，以及每项有用且已完成任务的总成本。

这些指标有助于确定异步语音委派的经济意义。

对于 RobinOS，我希望未来用完全相同的任务、对等权限和预先定义的可接受交付标准做一次比较。实验将测量实际完成情况、总成本，以及从交代任务到验收所需要的人类注意力。

这项比较仍待进行。

最有吸引力的结果，是一个需要我投入更少注意力、同时产出同等或更有用工作的 Agent。

## 结束对话的自由

语音作为通往智能的接口一直让我着迷，因为它容纳了好奇心真实发生的方式。

走路时冒出一个想法；看见陌生事物时出现一个问题；一个念头意外引向另一个念头。

说话让这些发现自然展开。

异步执行带来更进一步的可能：一场对话可以成为一项独立工作的起点，让人继续前行，而智能继续探索。

技术挑战远不只理解口头请求。它还包括保存请求的含义、尊重其中的权限、从失败中恢复，并交回一个配得上最初信任的结果。

Google 的公告打开了这扇门。最终带回来的成果有多好，将决定我们能穿过它走多远。

对我而言，语音 AI 最终的承诺落在一种再普通不过的人类体验上：向一位能干的同事解释一件事，说声再见，然后安心去思考别的事情。

**一场精彩的对话让我想继续说下去。一个出色的委派系统给我停下来的自由。**

## 来源

- Google DeepMind，2026年12月16日：[Introducing Gemini Live 1 and Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)。
- Google DeepMind：[LiveAV-Bench: Evaluating Real-Time Audio-Visual Full-Duplex Assistants](https://storage.googleapis.com/gweb-uniblog-publish-prod/documents/liveav-bench__evaluating_real-time_audio-visual_full-duplex_assistants.pdf)。
- Google AI Studio：[Live API documentation](https://aistudio.google.com/docs/live-api)。
