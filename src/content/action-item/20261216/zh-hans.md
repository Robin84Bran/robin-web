---
title: "一百个 Agent 何时胜过十个"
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
thesis: "当并行工作跨过启动成本，且审查能力与产出一同扩展时，更大的 Agent 团队才会创造时间优势。"
excerpt: "Anthropic 发现，100个 Agent 只付出适度的输出 token 溢价，就能以约十倍于十个 Agent 的速度达到一个有用的研究目标。真正的操作问题是这条扩展曲线从哪里开始，又在哪里结束。"
canonical: "https://iamrobin.ai/ouroboros/202612/20261216/action_item/zh-hans/"
inLanguage: zh-Hans
languageSlug: zh-hans
translationOf: "https://iamrobin.ai/ouroboros/202612/20261216/action_item/"
translationReview: PASS
---

# 一百个 Agent 何时胜过十个

快十倍。输出 token 只多14%。

12月15日，Anthropic 发布了一份技术报告，其中包含我见过的多 Agent 智能研究中最耐人寻味的发现之一。

在14项研究测试中，100个 AI Agent 组成的团队，只用了约十分之一的时间，就达到十个 Agent 团队最终得分的95%；到达该目标时，输出 token 只约为后者的1.14倍。

十倍的 Agent 数量。适度的 token 溢价。大幅缩短的等待。

对某些研究问题而言，智能似乎拥有一种在经济上非常迷人的特性：我们可以把探索分散给许多个头脑，从而压缩发现所需的时间。

有意思的问题是，这种优势从哪里开始，又在哪里消失。

## 用智能购买时间

想象一下，要研究一百个相互竞争的科学假设。

一名研究者可以逐一检验。十名研究者可以分工。一百名研究者则可以同时探索整个空间。

其中的经济学取决于每项调查能够多大程度独立推进、研究者需要共享多少准备工作，以及他们的发现能否被高效合并。

Anthropic 的受控实验让我们初步看见了这套机制。

在一项 AI 研究任务中，20个 Agent 团队在三小时后让一个模型训练步骤提速1.9倍。五个 Agent 团队在同一时段实现了1.5倍提速。

更有意思的是，较大团队只用了约一半时间，就达到较小团队的最终表现。

另一项抗体设计实验也得到一个结果：100个 Agent 只用约一半时间，就达到十个 Agent 所取得的相当预测设计质量。

| 研究实验 | 较小团队 | 较大团队 | 观察到的优势 |
|--------|--------|--------|--------|
| 训练步骤优化 | 5个 Agent | 20个 Agent | 用约一半时间达到较小团队的最终表现 |
| 14项研究测试 | 10个 Agent | 100个 Agent | 以约十倍速度达到较小团队最终得分的95% |
| 抗体设计 | 10个 Agent | 100个 Agent | 用约一半时间达到相当的预测质量 |

这些结果之间的差异尤其值得注意。

有些问题为并行探索提供了巨大的空间。另一些问题包含依赖关系，迫使研究者等待前序发现。

每个团队还要支付启动成本。

想象一下，让100个 Agent 去改一个拼写错误。等它们全部收到分工时，一个 Agent 早已完成了工作。

可是，如果把同一批 Agent 放进一个包含大量竞争性研究假设的广阔空间，经济学就开始改变。

**当搜索空间大到足以偿还组建团队的成本时，并行智能才开始产生价值。**

## 一个拥有四万三个 Agent 的组织

Anthropic 的内部经验，为这种新型组织提供了另一个视角。

其使用最广的内部 Agent 平台，从2026年3月约5,300个同时活跃 Agent，增至10月的43,000个。

Anthropic 在10月约有5,300名员工。

这个对比描述的是 Agent 同时活动的规模。要把它换算成人类等效就业人数，需要完全不同的证据。

更令我感兴趣的是，Agent 如何组织自己，以及它们的任务如何演化。

| 内部活动 | 3月 | 10月 |
|--------|--------|--------|
| 同时活跃的 Agent | 5,300 | 43,000 |
| 在十个以上团队中工作的 Agent | 1% | 72% |
| 用于至少需要人类一周工作的任务的输出 | 4% | \~70% |
| 成功协作会话中的开放式工作 | 5% | 41% |

正在形成的模式非常鲜明。更大的团队越来越多地伴随更长、更开放的任务。

这八个月里，模型、软件、任务选择和组织实践同时发生变化。因此，观察性证据仍无法分离每项改变各自带来的贡献。

即便如此，它仍指向一个耐人寻味的 AI 原生企业方向。

委派的单位可以逐渐从一项任务，演化成整个问题。

研究者可以不再要求 Agent 执行一个特定方案，而是提出一个科学问题，让团队探索不同方法、挑战假设并合并发现。

人类提供问题。智能组织搜索。

## 谁来阅读四万三个 Agent？

Anthropic 的报告里，藏着一个荒诞得十分精彩的经济问题。

公司估算，2026年5月，一名工程师需要超过十个工作周，才能读完 Agent 一周的输出。

想象一下，度假一周后回来，发现智能助手为你准备了两个半月的阅读材料。

你的企业成功自动化了生产，同时创造了对你注意力的巨量新需求。

到10月，约三分之一的 Agent 输出 token 用于检查。Agent 在约三分之二的会话中纠正了自己。

验证本身已经成为工作的重要组成部分。

多 Agent 系统的经济学在这里变得格外有趣。增加 Agent 可以加快发现，而审查这些发现又会产生另一层智能需求。

一个有用的研究团队需要探索者、批评者，以及解决分歧的机制。它的所有者最终需要的是一个可信结果，而且要能在人类可承受的时间内理解它。

Anthropic 还描述了工程控制：为每个 Agent 提供身份、默认阻止对外访问、只允许获批目的地、隔离敏感分区，并让 Agent 相互审查工作。

这些控制有助于限制分布式活动的后果。它们面对全部可能故障时的有效性，仍是一个需要实证回答的问题。

当智能变得充裕，验证与隔离也会成为其生产经济学的一部分。

## 给 RobinOS 的一个实验

我很想在量化研究中探索这种现象。

设想一份大型历史市场数据集，以及一个研究问题：哪些交易假设可以经受真实交易成本、变化的市场环境和独立证伪尝试？

一组 Agent 可以同时探索不同假设。另一些 Agent 可以检查统计弱点、调查过拟合，并尝试复现看似有希望的发现。

这个研究问题天然适合并行。可是，它的经济价值取决于最终存活下来的发现质量。

我会先从较小团队开始，把其结果保存为基线。然后，我会给较大团队同一个研究问题、数据、评估标准和权限。

四个指标可以决定增加的智能是否值得：

- **启动时间\:** 团队开始有效研究所需的时间。
- **并行度\:** 问题实际允许多少独立探索。
- **审查负担\:** 验证发现所需的人力与计算资源。
- **达到目标的时间\:** 每个团队多快达到同一个预先定义、可复现的证据标准。

财务比较还应包括 token、运行基础设施、工具调用、人工审查和故障恢复。

100个 Agent 的团队或许能更快发现一个稳健假设。它也可能产出同一个统计错误的一百种迷人变体。

两种结果都能教会我们一些东西。

目前，Anthropic 的结果为开展这项实验提供了一个令人信服的理由。独立复现仍在等待，RobinOS 也尚未根据这份证据建立自己的扩展曲线。

## 正在形成的发现价格

几个世纪以来，研究组织一直受到一项熟悉的约束：招募更多科学家需要时间，协调工作需要精力，专业知识只能逐步积累。

AI 带来了另一种可能：为一个问题的生命周期临时组建一支研究团队。

五个 Agent 处理一项适中的调查。20个处理困难的工程问题。100个处理广阔的科学搜索。

当证据显示并行探索存在生产机会时，团队可以扩大；当剩余工作变得顺序化时，团队可以缩小。

这种弹性比 Agent 的绝对数量更让我着迷。

最终的经济优势，可能来自只在问题能从中受益时，精确购买智能。

**我们的抱负，是缩短一个迷人问题与一个可信答案之间的距离。能够实现这一抱负的最小团队，才应该得到这份工作。**

## 来源

- Anthropic Institute，2026年12月15日：[Agent 扩展研究](https://www.anthropic.com/institute/scaling-agents)。
- Anthropic Institute：[完整技术报告](https://assets.claude.com/0cc541ea7ca88ae952caee54060fba473d45947d.pdf)。
- Anthropic Institute：[一页研究发现摘要](https://assets.claude.com/cf59910693c2c7a052a0ba62959907ca1ec2fcc3.pdf)。
- Anthropic：[就业与 Agent 输出研究](https://www.anthropic.com/research/employment-at-anthropic)。
- Anthropic：[多 Agent 治理研究](https://www.anthropic.com/research/multi-agent-governance)。
