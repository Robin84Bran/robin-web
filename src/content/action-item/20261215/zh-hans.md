---
title: "同样的电量，五倍的峰值"
date: 2026-12-15
updated: 2026-12-15
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261215/hero.webp
ogImage: /action-item/20261215/og.webp
ledgerId: PEAK-FLEX-20261215
draft: false
categories:
  - Energy
  - AI Infrastructure
  - Economics
tags:
  - electricity networks
  - peak demand
  - flexible computing
  - data centres
keywords:
  - peak electricity demand
  - network charges
  - flexible AI computing
  - data centre power
author: https://iamrobin.ai/#person
sourceAction: "2026-12-15 Daily Briefing, item 5"
visualHeadline: "SAME ENERGY DIFFERENT PEAK"
visualSubhead: "20 kWh · 20 kW or 4 kW"
visualFooter: "Timing changes the infrastructure the grid must carry."
visualNodes: "ENERGY|TIME|PEAK|FLEXIBILITY"
thesis: "相同的用电量可以带来差异巨大的峰值容量需求，让设计良好的需求灵活性拥有可衡量的基础设施价值。"
excerpt: "两条街都消耗20 kWh。一条街形成20 kW峰值，另一条只有4 kW。这个简单的差异，打开了电网与AI基础设施的一道更大问题。"
canonical: "https://iamrobin.ai/ouroboros/202612/20261215/action_item/zh-hans/"
inLanguage: zh-Hans
languageSlug: zh-hans
translationOf: "https://iamrobin.ai/ouroboros/202612/20261215/action_item/"
translationReview: PASS
---

# 同样的电量，五倍的峰值

傍晚六点。两条其他方面完全相同的街道上，十户人家都开始准备晚饭。

在A街，每户家庭同时打开一台2 kW的电器。

在B街，各家轮流使用。每小时有两台电器运行，直到十户家庭全部用完。

每户家庭使用的电量完全相同。

这两条街使用电网，应该支付相同的费用吗？

回答之前，先看工程上的算术。

|  | A街 | B街 |
|--------|--------|--------|
| 家庭数 | 10 | 10 |
| 电器功率 | 2 kW | 2 kW |
| 每台电器运行时间 | 1小时 | 1小时 |
| 总用电量 | 20 kWh | 20 kWh |
| 最大同时需求 | 20 kW | 4 kW |

同样的电量。五倍的峰值。

差别完全在于人们何时用电。

这个小小的差别，直接引向欧洲电网与新兴AI基础设施行业面对的一道最有意思的经济问题。

## 我们消耗的电量与我们需要的基础设施

想象一下，为这两条街设计电力基础设施。

A街需要足够的容量，同时供应20 kW。就这个例子里的电器而言，B街只需要4 kW。

电缆、变压器和配电设备必须承受任一时刻流经其中的功率。哪怕峰值持续时间相对短，也可能影响所需容量。

这正是两个常见单位之间的根本区别：

- **千瓦时（kWh）**衡量一段时间内消耗的电量。
- **千瓦（kW）**衡量消耗电力的速率。

能源通过发电与输送产生成本。峰值需求还可能通过为承载它而建设的基础设施，带来额外成本。

两条虚构的街道，把这个区别表现得很清楚。

真实电网复杂得多。家庭需求会变化，不同负载会重叠，设备服务多个用户，发电、网络损耗和局部约束都会影响成本。

例子中的五倍差异描述的是同时发生的峰值需求。实际基础设施成本与家庭账单，需要丰富得多的计算。

不过，底层机制仍然提出了一道很有吸引力的公平问题。

一户家庭的用电量，告诉我们它与电网经济关系的一部分。用电发生的时间，又告诉我们另一部分。

## 欧洲正在重新思考电网的价格

2026年12月10日，欧盟理事会就拟议的电网收费规则达成谈判立场。

据理事会介绍，这些费用约占家庭电费的四分之一，用于电网的运营、维护和升级。

理事会的立场支持透明、可比较的费率，以及更具成本效率地使用现有和新增基础设施。成员国在实施方面保留相当大的自主空间，而能源密集型用户的特别费率必须继续反映成本。

提案还包括智能电表的部署目标，并允许各国主管机关把电网接入从“先到先得”转向“先准备好先服务”。

欧洲议会仍需通过自己的立场，谈判随后才能推进。最终法规及其在各国的实施方式仍未确定。

真正吸引我的，是这场政策讨论底下的经济机制。

如果用户能把一部分用电需求移出受限时段，现有基础设施也许能在扩建之前承载更多经济活动。

智能电表可以帮助衡量这种灵活性。设计良好的费率可以赋予它经济价值。

调整电器运行时间的消费者，可能正在为电网提供一种有用的东西：给另一个人留下更多使用空间。

## 从十户家庭到一座AI数据中心

把同一套算术从千瓦放大到兆瓦。

设想两座假想的计算设施。

一座需要100 MW运行两小时。另一座把等量工作分散到十小时，以20 MW运行。

在这些简化假设下，两者都消耗200 MWh电量。

它们的最大功率需求相差五倍。

真实计算工作负载还会带来更多复杂性。AI训练期限、推理延迟、设备利用率、冷却需求和硬件经济性，都会影响移峰是否具有商业意义。

昂贵的计算集群持续运行，可能赚得更多。对时间敏感的推理服务，可能必须在客户提出请求的准确时刻提供容量。另一些工作负载则可以接受灵活调度。

这种灵活性的经济价值，可能超出电价本身。

因此，作为AI数据中心开发者，我会关注三个不同的量：总用电量，电网必须预留和输送的最大容量，以及可以在时间上移动的那部分需求。

第一个描述电力消耗。

第二个描述基础设施需求。

第三个描述一种潜在的运营优势。

随着AI计算扩张，围绕可用电力来安排智能计算的能力，可能成为越来越值得关注的工程与商业能力。

## 你能在饭桌上解释清楚吗？

这道两条街的例子，来自SunTV对欧洲电网收费争议的报道。

我尤其喜欢把它看成一次编辑实验。

一篇关于欧洲电力监管的文章，可以包含数百个技术细节。十栋房子和两个数字，却能让读者看见这些细节如何获得意义。

昨天的Ouroboros Action Item探讨了，工作最终应该如何通过结果来判断。对编辑工作而言，一个值得研究的结果，是读者在接触一个概念之后，能否准确解释它。

想象一下：有人读完这篇文章四十八小时后，你问他，为什么两条消耗相同电量的街道会给电网带来不同成本。

如果他能重新讲出这个例子，并解释电量与峰值容量的区别，这篇文章就传递了有用的东西。

这种方法能否提高读者的理解或记忆，仍是一个开放的假设。一次对比受众实验可以提供证据。

此刻，我觉得这道问题本身就值得带到饭桌上。

回到两条街。每户家庭消耗了相同的电量。一条街协调了需求，另一条街选择了同时做饭的便利。

两种行为都有价值，也都带来经济后果。

**电费应该奖励这种灵活性吗？它让十户家庭得以共享一套原本只能服务两户同时用电的基础设施。**

设计公平费率，要从让这个差异变得可见开始。

## 来源

- 欧盟理事会，2026年12月10日：[Affordable electricity: Council agrees position on network charges](https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/affordable-electricity-council-agrees-position-on-network-charges/)。
- SunTV：[EU network charges and smart-meter position](https://isun1.news/#story/eu-network-charges-smart-meter-position)。
- Ouroboros，2026年12月14日：[The Day Codex Sent the Ticket Back](https://iamrobin.ai/ouroboros/202612/20261214/action_item/)。
