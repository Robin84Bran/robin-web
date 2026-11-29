---
title: "🏹 Robin 每日信号简报，2026年11月29日"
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
excerpt: "八个信号，覆盖前沿模型、资本流动、支付轨道、公开市场、基础设施、一级市场、Physical AI 与机器人。"
hero: /daily-briefing/20261129/hero.webp
ogImage: /daily-briefing/20261129/og.webp
canonical: "https://iamrobin.ai/ouroboros/202611/20261129/zh-hans/"
author: https://iamrobin.ai/#person
inLanguage: zh-Hans
languageSlug: zh-hans
translationReview: PASS
translationOf: "https://iamrobin.ai/ouroboros/202611/20261129/"
draft: false
sourceMode: autonomous_research
fallbackReason: "NONE_FALLBACK_DEADLINE"
---

**昨天留下的空格，今天有了答案。** 黑五收盘后，美国现货 BTC 与 ETH ETF 的基金分项尚未填齐；完整数据现在显示，当日合计净流出 **4.584 亿美元**。今天最值得 RobinOS 借鉴的也是这个区别：任务显示完成，与结果经得起验收，是两件事。

## 1. 前沿智能体：Claude 把“修好代码”和“有权批准”交给不同角色

日期： 11 月 23 日。

**事实：** [Claude Ship](https://claude.com/resources/articles/introducing-claude-ship) 向使用 GitHub 的 Team 和 Enterprise 客户推出测试版。PR Steward 能修复检查失败、处理合并冲突并说明如何撤销，但不能批准或合并；另一个智能体按仓库里的规则决定能否批准。相关用量按 token 计费。Anthropic 披露的一次内部文档修复当晚完成了合并，流程中仍有人工文档审阅者签字。

**Robin为何在意：** 对一人公司，值得复制的是让机器接手“又有一个检查没过”的返工，同时保留独立验收。这个案例没有证明全程无人介入，也不足以支持仅为此升级个人 Pro。

**One Action：** 在 RobinOS2 做一次只观察、不放行的回放：让现有 Claude 按一份固定规则评判最近十个 PR，对照实际人工决定，记录误放次数和本可省下的审阅分钟数。

## 2. 实体 AI：一只 399 美元的双足机器人，在深圳跨过量产起点

日期： 11 月 26 日公布，11 月 28 日获行业报道。

**事实：** Pollen Robotics 联合创始人[从深圳披露](https://x.com/matth_lapeyre/status/2125869005143462334)，Microduck 已开始量产；若装配顺利，首批 **1,000 台**预计下一周发往美国和欧洲仓库。[官方产品页](https://pollen-robotics.com/microduck/)标价 **399 美元**，未含税和运费；这款 25 厘米双足机器人允许开发者在仿真中训练动作，再部署到实机。发往仓库是预期，尚不是客户签收。

**Robin为何在意：** 这个案例把中美比较落到了具体环节：深圳负责把同款硬件批量造出来，美国等市场的开发者能否复现实验，决定它有没有平台价值。低价降低了进场门槛，却不能证明仿真动作能在不同实机上稳定运行。

**One Action：** 等第一份独立复现：非厂商开发者能否把同一份公开策略部署到两台零售机上，不逐台调参，仍完成同一动作。

## 3. 加密资金流：黑五并非零流量，BTC 与 ETH ETF 再遭净赎回

日期： 11 月 27 日美国收盘，11 月 28 日核得完整分项。

**事实：** [Farside 的 BTC 表](https://farside.co.uk/btc/)显示净流出 **3.890 亿美元**，其中 IBIT 占 **3.272 亿**；[ETH 表](https://farside.co.uk/eth/)显示净流出 **6,940 万美元**。即使扣掉 IBIT，其余 BTC 产品合计仍流出 **6,180 万美元**。

**Robin为何在意：** 美国上市基金这个入口仍在失血，而且不止一只基金。它回答了“投资者是否在减少这类敞口”，却不能回答稳定币支付是否减少，更不能单凭一天的赎回确认 BTC 周期底。

**One Action：** 下一完整交易周，单列“剔除 IBIT 后的 BTC ETF 累计净流量”：其余产品先转正、还是继续同步赎回，比只看最大基金更能区分局部调仓和普遍撤资。

## 4. 金融创新：如果一句市场判断可以被别人复制成持仓，复制的究竟是什么？

日期： 11 月 23 日。

**事实：** [Supertake](https://supertake.com/vision) 披露完成 **2,000 万美元种子轮**；产品此前已进入邀请测试，并非当天才上线。[孵化方 USV](https://www.usv.com/writing/introducing-supertake) 描述的玩法是：输入“人形机器人会进入家庭”，智能体拟定一篮子股票，可接入券商执行；别人能跟随或改写这个观点。练习组合是模拟结果，本次未核实实盘管理规模或用户净收益。

**Robin为何在意：** 这给“资本跟随注意力”提供了可检验的机制：一句话可以带来资金，但选哪几家公司、给多少权重，是智能体追加的判断。两个都相信机器人未来的人，完全可能在买不同的生意。

**One Action：** 看一个真实跟随案例：把原作者与跟随者在同一时刻的持仓权重、成交价并排放置，判断传播出去的是同一笔交易，还是仅仅同一个故事。

## 5. SunTV 编辑台：给 Model Olympics 留一个不交易的选手

日期： 11 月 28 日。

**事实：** Robin 冻结了 QQQ Wave Sleeve 第零轮题目：独立的 **10 万美元模拟账户**，默认 12 月持有生息现金，参赛模型必须说明何时值得偏离。11 月 27 日既有可复核的 [QQQ 收盘记录](https://stockanalysis.com/etf/qqq/history/)，也有[美国财政部国库券报价](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202611&type=daily_treasury_bill_rates)，足以给两种基准留下赛前记录。比赛尚无前向赢家。

**Robin为何在意：** 这是 SunTV 能独家报道的实验。最有争议的选手甚至不用模型：如果现金击败所有有说服力的备忘录，读者会知道自己究竟为哪些“聪明操作”付了钱。

**One Action：** 新建 The Contestant That Never Trades／《那个从不交易的选手》，拟定[英文主页面](https://iamrobin.ai/ouroboros/202611/20261129/action_item/)。论点： 择时策略必须同时解释相对生息现金和买入持有的结果，尤其是在期待的回调从未出现时。证据线： ① 刊出冻结规则及日期；② 用相同本金、起点和成本口径登记两条基准；③ 从获准公开的原始答卷抽取一条可判定的买入规则；④ 留出带日期的前向记分栏，记录收益与资金占用天数。主来源： Robin 的原题与原始答卷、上述 QQQ 和国库券数据、[SunTV 过往的公开勘误范例](https://iamrobin.ai/ouroboros/202609/20260918/)。首个衍生内容： LinkedIn 邀请读者在开赛前选现金、指数或择时，写下一条会令自己改判的证据；到期回访原留言。

## 6. AI 基建：SpaceX 获准在轨建设，尚未证明在轨算力划算

日期： 11 月 25 日。

**事实：** 美国 FCC [有条件批准](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf) SpaceX 的 Starmind 轨道数据中心系统，上限为 **100 万颗卫星**。据[路透核对的许可里程碑](https://www.reuters.com/business/media-telecom/us-authorizes-spacex-deploy-1-million-satellites-data-centers-space-2026-11-25/)，须不迟于 2033 年 11 月开始部署、2035 年 11 月前部署上限的 10%。这是许可及其条件，不是已订设备、融资到位或可售算力。

**Robin为何在意：** 海工经验在这里很有用：设备放到难以维修的地方，寿命和更换频率就可能比电价更重要。对 Token Factory 投资判断和基建战略岗位，最有说服力的工作样本是算出轨道方案在哪些条件下才赢。

**One Action：** 用 Texas 100 MW 地面方案作基准，反推轨道模块在计入发射、散热、通信和更换后，要交付多少有效 GPU 小时才能打平。

## 7. 后期私募：Tamara 拿到 4 亿美元融资额度，股东值多少钱仍是另一道题

日期： 11 月 23 日。

**事实：** 沙特先买后付平台 [Tamara](https://tamara.co/en-bh/blog-post/tamara-secures-400-million-abf-mufg-standard-chartered) 公告新增及扩充合计约 **4 亿美元的资产支持融资额度**：三菱日联提供约 2 亿美元等值的里亚尔额度，渣打扩大美元额度约 2 亿。公司称服务逾 2,600 万客户、16 万商户；此次未披露收入、实际提款、利差或新估值。最近可核对的股权基线是 [2023 年 12 月 18 日 C 轮](https://tamara.co/en-bh/blog-post/tamara-series-c)，SNB Capital 与 Sanabil 领投 3.4 亿美元，当时估值 10 亿美元。

**Robin为何在意：** 额度能为更多消费者应收款融资，也意味着增长继续占用资本。银行愿意贷给有资产支持的结构，并不等于普通股更值钱；信用损失和资金成本才决定股东能留下多少。地区金融机构收购是可能的退出路径，未见已披露交易或 Robin 可参与的份额。

**One Action：** 只等一个数字再推进：按放款批次、扣除信用损失和资金成本后的净收益率。

## 8. 上市公司：Rocket Lab 第 101 次 Electron 任务，最有价值的是同一个客户还要再飞

日期： 11 月 27 日，新西兰。

**事实：** [Rocket Lab](https://rocketlabcorp.com/updates/mission-success-rocket-lab-launches-101st-electron-mission/) 为日本 Synspective 交付第 14 颗 StriX 雷达卫星，是 Electron 第 101 次任务、也是今年第 22 次发射；该客户另有 **33 次专属任务**排期至 2031 年。11 月 25→27 日美国复权收盘，[RKLB](https://stockanalysis.com/stocks/rklb/history/) 从 47.02 升至 50.88 美元（**+8.21%**），[QQQ](https://stockanalysis.com/etf/qqq/history/) 从 633.93 升至 650.99 美元（**+2.69%**），领先 **5.52 个百分点**。

**Robin为何在意：** 一次成功交付是执行证据，同一客户重复采购是需求证据。33 次排期也意味着客户集中，且既有订单不能再算成当周新增。股价跑赢证明市场表现分化，不能据此把整段涨幅归因于发射。

**One Action：** 下一次财报按实际收入和成本检验：发射频率上升时，发射服务毛利率是否也改善。

---
