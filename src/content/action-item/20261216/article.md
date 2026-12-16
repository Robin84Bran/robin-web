---
title: "When One Hundred Agents Beat Ten"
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
thesis: "Larger agent teams create a time advantage when parallel work clears setup cost and review scales with production."
excerpt: "Anthropic found that 100 agents could reach a useful research target about ten times faster than ten with only a modest output-token premium. The operating question is where that scaling curve begins and ends."
canonical: "https://iamrobin.ai/ouroboros/202612/20261216/action_item/"
inLanguage: en
---
# When One Hundred Agents Beat Ten

Ten times faster. Only 14% more output tokens.

On December 15, Anthropic published a technical report containing one of the most intriguing discoveries I have encountered about multi-agent intelligence.

Across fourteen research tests, a team of one hundred AI agents reached 95% of a ten-agent team's final score in approximately one tenth of the elapsed time, using only about 1.14 times as many output tokens to reach that target.

Ten times the agents. A modest token premium. A dramatically shorter wait.

For certain research problems, intelligence appears to possess an economically fascinating property: we can distribute exploration across many minds and compress the time required for discovery.

The interesting question is where that advantage begins, and where it disappears.

## Buying time with intelligence

Imagine investigating a hundred competing scientific hypotheses.

One researcher could examine them consecutively. Ten researchers could divide the work. A hundred researchers could explore the entire landscape simultaneously.

The economics depend on how independently each investigation can proceed, how much preparation the researchers share and how efficiently their findings can be combined.

Anthropic's controlled experiments offer a glimpse of this mechanism.

In one AI research task, a twenty-agent team made a model training step 1.9 times faster after three hours. A five-agent team achieved a 1.5-fold speedup over the same period.

More interestingly, the larger team reached the smaller team's final performance in roughly half the elapsed time.

A separate antibody-design experiment produced another result: one hundred agents matched the predicted design quality achieved by ten agents in approximately half the time.

| Research experiment | Smaller team | Larger team | Observed advantage |
|--------|--------|--------|--------|
| Training-step optimisation | 5 agents | 20 agents | Roughly half the time to the smaller team's final performance |
| Fourteen research tests | 10 agents | 100 agents | Approximately ten times faster to 95% of the smaller team's final score |
| Antibody design | 10 agents | 100 agents | Approximately half the time to comparable predicted quality |

The variation between these results is particularly revealing.

Some problems offer enormous opportunities for parallel exploration. Others contain dependencies that force researchers to wait for earlier discoveries.

Every team also pays a setup cost.

Imagine asking one hundred agents to correct a spelling mistake. By the time they have received their assignments, a single agent could have finished the work.

Give those same agents a vast landscape of competing research hypotheses, however, and the economics begin to change.

**The value of parallel intelligence emerges when the search space is large enough to repay the cost of assembling the team.**

## An organisation of forty-three thousand agents

Anthropic's internal experience offers another perspective on this emerging form of organisation.

Its most-used internal agent platform grew from approximately 5,300 concurrently active agents in March 2026 to 43,000 in October.

Anthropic had approximately 5,300 employees in October.

That comparison describes the scale of concurrent agent activity. Translating it into human-equivalent employment would require entirely different evidence.

What interests me more is how the agents organised themselves and how their assignments evolved.

| Internal activity | March | October |
|--------|--------|--------|
| Concurrently active agents | 5,300 | 43,000 |
| Agents working in teams of ten or more | 1% | 72% |
| Output devoted to tasks requiring at least one human workweek | 4% | \~70% |
| Open-ended work among successful collaboration sessions | 5% | 41% |

The emerging pattern is striking. Larger teams increasingly accompanied longer, more open-ended assignments.

Models, software, task selection and organisational practices evolved together during these eight months. The observational evidence therefore leaves the individual contribution of each change unresolved.

Still, it suggests an intriguing direction for AI-native enterprises.

The unit of delegation could gradually evolve from a task to an entire problem.

Instead of asking an agent to implement a particular solution, a researcher could present a scientific question and allow a team to explore competing approaches, challenge assumptions and combine discoveries.

The human supplies the question. The intelligence organises the search.

## Who reads forty-three thousand agents?

There is a wonderfully absurd economic problem hidden inside Anthropic's report.

In May, the company estimated that an engineer would have needed more than ten workweeks to read one workweek of agent output.

Imagine returning from a week's holiday to discover that your intelligent assistants have prepared two and a half months of reading material.

Your enterprise has successfully automated production and created an extraordinary new demand for your attention.

By October, approximately one third of agent output tokens went toward checks. Agents corrected themselves in roughly two thirds of sessions.

Verification itself had become a substantial part of the work.

This is where the economics of multi-agent systems become especially interesting. Adding agents can accelerate discovery, while reviewing their discoveries creates another layer of demand for intelligence.

A useful research team needs explorers, critics and mechanisms for resolving disagreements. Its owner ultimately needs a trustworthy result that can be understood within a reasonable amount of human time.

Anthropic also describes engineering controls that give individual agents identities, block outbound access by default, allowlist approved destinations, separate sensitive compartments and enable agents to review one another's work.

These controls help contain the consequences of distributed activity. Their effectiveness against the full range of possible failures remains an empirical question.

As intelligence becomes abundant, verification and containment become part of its production economics.

## An experiment for RobinOS

I would love to explore this phenomenon in quantitative research.

Consider a large historical market dataset and a research question: which trading hypotheses survive realistic transaction costs, changing market conditions and independent attempts at falsification?

A team of agents could explore different hypotheses simultaneously. Other agents could examine statistical weaknesses, investigate overfitting and attempt to reproduce promising findings.

The research problem offers a natural opportunity for parallelism. Its economic value, however, depends on the quality of the surviving discoveries.

I would begin with a smaller team and preserve its results as a baseline. Then I would give a larger team the same research question, data, evaluation criteria and authority.

Four measurements would determine whether the additional intelligence earns its place\:

- **Setup time\:** how long the team takes to begin useful research.
- **Parallelism\:** how much independent exploration the problem actually permits.
- **Review load\:** the human and computational resources required to verify the findings.
- **Time to target\:** how quickly each team reaches the same predefined, reproducible standard of evidence.

The financial comparison would include tokens, runtime infrastructure, tool calls, human review and failure recovery.

A hundred-agent team might discover a robust hypothesis considerably sooner. It might also produce a hundred attractive variations of the same statistical mistake.

Both outcomes would teach us something.

For now, Anthropic's results provide a compelling reason to conduct the experiment. Independent replication remains pending, and RobinOS has yet to establish its own scaling curve from this evidence.

## The emerging price of discovery

For centuries, research organisations have faced a familiar constraint: recruiting more scientists takes time, coordinating their work takes effort, and intellectual expertise accumulates gradually.

AI introduces the possibility of assembling a research team for the lifetime of a single question.

Five agents for a modest investigation. Twenty for a difficult engineering problem. A hundred for an expansive scientific search.

The team could grow when the evidence reveals a productive opportunity for parallel exploration and shrink when the remaining work becomes sequential.

That flexibility fascinates me more than the absolute number of agents.

The ultimate economic advantage may lie in purchasing intelligence precisely when a problem can benefit from it.

**The ambition is to shorten the distance between a fascinating question and a trustworthy answer. The smallest team that achieves that ambition deserves the job.**

## Sources

- Anthropic Institute, December 15, 2026: [Scaling agents](https://www.anthropic.com/institute/scaling-agents).
- Anthropic Institute: [Full technical report](https://assets.claude.com/0cc541ea7ca88ae952caee54060fba473d45947d.pdf).
- Anthropic Institute: [One-page research findings](https://assets.claude.com/cf59910693c2c7a052a0ba62959907ca1ec2fcc3.pdf).
- Anthropic: [Research on employment and agent output](https://www.anthropic.com/research/employment-at-anthropic).
- Anthropic: [Research on multi-agent governance](https://www.anthropic.com/research/multi-agent-governance).
