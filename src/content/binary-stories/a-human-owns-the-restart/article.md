---
title: "The planner can stop the robot. A human owns the restart."
storySlug: "a-human-owns-the-restart"
date: "2026-12-17"
updated: "2026-12-17"
lane: "BUILD"
excerpt: "A shared interface expands what an AI planner can coordinate. The safer architecture gives each device the final veto and reserves restart authority for a signed human action."
hero: "/binary-stories/a-human-owns-the-restart/hero.webp"
ogImage: "/binary-stories/a-human-owns-the-restart/og.webp"
keywords: ["Model Hardware Standard", "physical AI", "robot safety", "human authority", "local control", "restart receipt"]
canonical: "https://iamrobin.ai/binary/stories/a-human-owns-the-restart/"
inLanguage: "en"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261217/special/"
sourceArtifactSha256: "d85aea8598b8ad9c17f6e9c5d1c6699c8a009b5ffb640342f62dfd333e8bce77"
carouselPdf: "/carousels/a-human-owns-the-restart.pdf"
carouselCaption: "/carousels/a-human-owns-the-restart.txt"
carouselPages: 7
draft: false
---

An AI planner can stop a robot.

A human owns the restart.

That small asymmetry may become one of the most important design patterns in physical AI.

On 16 December 2026, Anthropic and Arm described an expansion of the Model Hardware Standard, or MHS. The research preview gives AI agents a common way to discover physical devices, understand their capabilities and request actions across sensors, laboratory instruments, robot arms and fleets.

The exciting part is reach. One planner can coordinate equipment from different manufacturers through a shared interface.

The durable part is restraint. Equipment owners define which actions an agent may request. Each device enforces its own limits. A separate human path returns stopped equipment to motion.

## A stop and a restart carry different authority

AWS published a useful example in November. Its cloud planner assigns work to a small mixed robot fleet. Each robot runs its skills locally, so the fast control loop stays beside the machine. Five local safety rules remain beyond the cloud planner's authority.

The planner can issue an emergency stop. A signed operator command resumes the robot through a separate path.

This creates a safety ratchet:

- many parts of the system can move equipment toward a safe state;
- a narrow, authenticated path moves equipment back into operation; and
- the local machine preserves its state while the planner, network or model is unavailable.

The pattern turns restart into a governed decision. Intelligence can propose the next move. Local controls and human authority decide when motion may return.

![A cloud planner can request work or a stop. The robot enforces local limits, while a separate signed human path owns restart authority.](/binary-stories/a-human-owns-the-restart/hero.webp)

## Four layers give the system a clear shape

A useful physical-AI stack separates four jobs.

### 1. The planner chooses work

The planner receives a goal, discovers available equipment and assigns tasks. It can compare capabilities, sequence work and reassign a task when one machine becomes unavailable.

This is the natural home for flexible reasoning.

### 2. The device runs the skill

The machine executes a bounded local skill at the speed its control loop requires. A robot arm can follow a trained motion policy while its local controller reads sensors and regulates movement.

This is the natural home for timing.

### 3. The safety layer enforces invariants

Local interlocks, limits and state machines protect conditions that remain true across every planner request. Speed, force, workspace, collision, timeout and safe-state rules belong close to the equipment.

This is the natural home for veto authority.

### 4. The operator restores motion

A qualified person observes the equipment, understands why it stopped and signs the restart through a channel reserved for operators. The operator action creates a distinct identity, time and reason record.

This is the natural home for accountability.

Anthropic's October usage-policy update points in the same direction. For connected hardware capable of causing injury, a qualified operator must be able to observe and stop the equipment, and the equipment must hold a safe state when Claude disconnects.

## Give the restart its own receipt

An emergency stop is visible. The reasoning behind a restart can disappear unless the system records it deliberately.

A compact restart receipt can preserve:

- the equipment identity and last trusted state;
- the event that caused the stop;
- the local checks that passed before motion returned;
- the operator identity and signed authorization;
- the policy version and permitted action;
- the exact restart command and timestamp; and
- the first post-restart observation.

This record does more than support an audit. It gives engineers a clean object for incident review, fleet learning and future automation. A repeated stop can reveal a weak sensor, an ambiguous skill description or a planning assumption that deserves repair.

The receipt also protects the meaning of a successful run. “Finished” describes the end of a command. “Completed” requires a measured postcondition. “Safe to resume” requires a separate set of checks and authority.

## Test the failure path before celebrating the happy path

The most revealing acceptance test begins with interruption.

Disconnect the planner during a task. The machine should enter or preserve its declared safe state. Replay a stale command. The local controller should reject it. Send the same restart twice. The second request should remain harmless. Ask the planner to resume a human-stopped robot. The authority boundary should hold.

Then inspect the evidence:

- Which component detected the failure?
- Which rule moved the machine to safety?
- Which state persisted across the network gap?
- Which person authorized the restart?
- Which observation proved that the machine returned correctly?

These tests measure the architecture, rather than the fluency of the planner.

## The present evidence is promising and bounded

MHS remains a research preview ahead of its planned open-source release. Anthropic and Arm describe partner integrations across chips, robots and cloud tooling. Universal Robots has demonstrated agents authoring robot programs while its safety system retains control.

AWS describes a small example using two real SO-101 arms, a ROS 2 arm on mock hardware and a simulated yard. Its robot-side rules also held with an MHS-compatible driver. Broad production reliability, complete operating cost and results across different fleets remain unmeasured.

That boundary keeps the opportunity interesting. The common interface can reduce bespoke integration work. The local safety layer can preserve engineering discipline. The signed restart can turn recovery into inspectable authority.

Physical AI gains reach through a shared language.

It earns trust when every machine keeps the final veto and every restart leaves a human receipt.

## Sources

This story draws on Anthropic's [MHS and Arm announcement](https://www.anthropic.com/news/model-hardware-standard-arm), Arm's [MHS ecosystem announcement](https://newsroom.arm.com/news/arm-anthropic-model-hardware-standard), Anthropic's [MHS research preview](https://www.anthropic.com/news/model-hardware-standard-research-preview) and [2026 Usage Policy update](https://www.anthropic.com/news/2026-usage-policy-update), AWS's [multi-robot planning pattern](https://aws.amazon.com/blogs/physical-ai/physical-ai-for-autonomous-fleet-operations-multi-robot-task-planning-on-aws/), Arm's [Device Connect overview](https://deviceconnect.dev/), and the frozen [source Special](https://iamrobin.ai/ouroboros/202612/20261217/special/). Sources were checked on 17 December 2026.
