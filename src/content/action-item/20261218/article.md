---
title: "Seven Minutes of Physical Autonomy"
date: 2026-12-18
updated: 2026-12-18
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261218/hero.webp
ogImage: /action-item/20261218/og.webp
ledgerId: PHYSICAL-TASK-HORIZON-20261218
draft: false
categories:
  - Artificial Intelligence
  - Robotics
  - Human Machine Collaboration
tags:
  - physical AI
  - robotics
  - task horizon
  - Physical Intelligence
keywords:
  - physical task horizon
  - long-horizon robotics
  - robot task completion
  - human time returned
author: https://iamrobin.ai/#person
sourceAction: "2026-12-18 Daily Briefing, item 5"
visualHeadline: "SEVEN MINUTES"
visualSubhead: "From one movement to a mission"
visualFooter: "Progress · recovery · time returned."
visualNodes: "PLAN|ACT|RECOVER|COMPLETE"
thesis: "Physical autonomy becomes valuable when longer task horizons return human time with reliable completion and recovery."
excerpt: "Physical Intelligence's π1 moves its fitted physical task horizon from seconds toward seven minutes. The useful question is how much reliable human time comes back."
canonical: "https://iamrobin.ai/ouroboros/202612/20261218/action_item/"
inLanguage: en
---
# Seven Minutes of Physical Autonomy

Eight seconds. Thirty-nine seconds. Almost seven minutes.

These three numbers describe the evolution of physical autonomy across three generations of robotic intelligence developed by Physical Intelligence.

On December 16, the company introduced π1, an action-native multimodal model that learns robot actions alongside images, video and language.

Its most fascinating contribution may be a new way of measuring robotic intelligence: the physical task horizon.

How much work can a robot carry through before the complexity of the assignment overwhelms its ability to continue?

For anyone dreaming of a robot that can unpack groceries, prepare dinner and put away the laundry, this question matters considerably more than watching another spectacular demonstration of robotic dexterity.

Picking up a strawberry is impressive.

Preparing dinner is a different order of intelligence.

## From a movement to a mission

Imagine giving a robot a basket of freshly washed clothes.

It needs to identify the garments, determine where they belong, manipulate unfamiliar fabrics, open drawers and keep track of what remains inside the basket.

Every completed action changes the environment in which the next action takes place.

A shirt falls. A drawer contains unexpected objects. A garment turns out to belong somewhere else.

The robot must continually reconcile its understanding of the assignment with the physical world unfolding before it.

Physical Intelligence designed π1 to combine reasoning and physical action. The model maintains a textual plan and object memory, reasons about both the overall task and individual movements, and generates robot actions.

The company's ablation experiments report that removing reasoning reduced both task progress and throughput.

This suggests that reasoning may have a measurable economic role in robotics. It helps the machine organise successive physical actions into a coherent assignment.

Dexterity allows a robot to pick up an object.

Memory helps it remember where the object belongs.

Reasoning helps it decide what to do next.

## Measuring intelligence in minutes

Physical Intelligence evaluated π1 and its predecessors across more than 300 procedurally generated instructions in cluttered environments, using more than 10,000 episodes and 600 hours of evaluation.

The company defines its physical task horizon using a fitted curve that estimates at least 50% task progress. Task duration is measured by the time an expert human teleoperator needs to perform the same assignment using the same robot.

| Model | Physical task horizon |
|--------|--------|
| π0.5 | 8 seconds |
| π0.7 | 39 seconds |
| π1 | Just under 7 minutes |

π0.7 appeared eight months before π1. Physical Intelligence reports that its newest model can complete tasks requiring roughly ten times as much human work as its previous best model.

The seven-minute figure deserves careful interpretation. It represents a fitted threshold for task progress, rather than a guaranteed duration of uninterrupted operation or a universal completion rate.

Its significance lies in the expanding complexity of the assignments the robot can undertake.

I particularly like the choice of reference: human teleoperation of the same machine.

Human performance provides a way to express the amount of physical work involved while accounting for the capabilities of the hardware itself.

A robot might take considerably longer than its human teleoperator to finish an assignment. Its task horizon still tells us something about the complexity of the work it can attempt.

For the development of robotic intelligence, this offers a richer measuring stick than the duration of an impressive video.

## The unfamiliar kitchen

Another set of numbers in the research caught my attention.

Physical Intelligence divided its evaluation tasks into four duration groups, spanning eight seconds to 32 minutes. A subsequent semantic similarity analysis examined how closely the evaluation instructions resembled material encountered during training.

| Task duration group | Prompts with semantic matches in training |
|--------|--------|
| Shortest | 49% |
| Second | 21% |
| Third | 3% |
| Longest | 0% |

According to the company's post-hoc analysis, the longest group contained entirely novel prompts by this measure.

That is particularly interesting because physical intelligence must eventually confront an almost inexhaustible supply of unfamiliar situations.

Every kitchen contains a different arrangement of utensils. Every household has its own habits. Every factory introduces variations in equipment, materials and operating conditions.

A robot that can combine familiar physical skills into unfamiliar assignments would have a considerable advantage over one that requires extensive preparation for every new task.

The similarity analysis remains the developer's own assessment, and independent replication would help establish the strength of that generalisation.

Still, the question it addresses is fundamental.

How much of a robot's competence comes from practising a particular assignment, and how much comes from understanding how to assemble its existing skills into something new?

## Thirty minutes at home and five hours at work

Physical Intelligence also demonstrated π1 in several adapted applications.

In unseen homes, with new objects or prompts, the system unpacked groceries, prepared a dish and put away laundry. These assignments can take up to thirty minutes.

In a separate industrial kitting experiment, the system packed complete kits for approximately five hours continuously.

Both demonstrations received additional task-specific data. They illustrate the potential of an adapted research system under the described conditions.

The distinction between the household demonstrations and the industrial experiment fascinates me.

A household presents a constantly changing collection of small, irregular problems. An industrial kitting operation offers more repetition and a clearer definition of a completed product.

One tests adaptability. The other offers an opportunity to examine sustained execution.

Both matter commercially.

A household robot earns its place by handling the delightful chaos of ordinary life. An industrial robot earns its place through reliable output, acceptable quality and predictable economics.

Five hours of continuous kitting is an encouraging demonstration. Establishing its industrial value would require measurements of completed kits, defects, interventions, recovery time and operating costs.

The model architecture and evaluations are public through Physical Intelligence's accompanying technical paper. Public availability of the model weights and independent reproduction of the physical-task results remain unestablished by the reviewed materials.

External customer deployments and third-party safety testing also remain open areas for investigation.

## The economics of leaving the room

Suppose I give a household robot thirty minutes of work.

If I spend twenty-five minutes watching it, correcting its mistakes and helping it recover dropped objects, the economic value of that delegation is limited.

If the same assignment requires only a brief instruction and a final inspection, the proposition changes considerably.

The robot has returned something valuable to me: discretionary time.

This is where I would like the physical task horizon to acquire an economic companion.

**How much useful human time does a completed robotic assignment return?**

Measuring that would require several additional quantities\:

- The proportion of assignments completed to an acceptable standard.
- The frequency and duration of human interventions.
- The robot's ability to recover from ordinary physical mistakes.
- Hardware, energy, maintenance and supervision costs per accepted assignment.

Physical Intelligence's public materials leave intervention rates, task-specific recovery rates, hardware costs, energy consumption, deployment uptime and cost per completed useful assignment unreported.

Those measurements would help translate an advance in robotic intelligence into a commercial proposition.

For a factory, the relevant outcome might be a correctly packed kit. For a household, it might be an empty laundry basket and clothes returned to their proper places.

The research system offers an intriguing reason to investigate both. Its production economics remain to be established.

## Seven minutes closer

Over the past few days, I have been thinking about AI agents that continue working after a conversation ends, and hardware interfaces that allow intelligence to coordinate physical equipment within independently enforced safety boundaries.

Physical Intelligence adds another dimension to that emerging picture.

The duration and complexity of the physical assignment itself.

A robot capable of carrying a longer sequence of actions can potentially assume responsibility for a larger portion of everyday work.

Eight seconds might accommodate a movement.

Seven minutes begins to approach a chore.

Thirty minutes could encompass a meaningful part of a household routine.

The progression is fascinating, provided that reliability, safety and recovery improve alongside the expanding horizon.

Ultimately, the robot I would find most impressive is one that can receive an ordinary assignment, navigate the little surprises that arise along the way and leave me free to enjoy something else.

**Physical autonomy is measured in the work a robot can carry. Its human value is measured in the time we get back.**

## Sources

- Physical Intelligence, December 16, 2026: [π1: Expanding the Horizon of Physical Autonomy](https://www.pi.website/blog/pi1).
- Physical Intelligence: [π1: Action-native pre-training for long-horizon reasoning and dexterous control](https://www.pi.website/download/pi1.pdf).
