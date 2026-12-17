# Where the intelligence stops

Published: 17 December 2026

Research cutoff: 17 December 2026, 09:49 Hong Kong time

## The useful question

Anthropic, Arm and HHMI Janelia announced on 16 December that they are extending
the Model Hardware Standard, or MHS, from scientific instruments toward chips,
sensors, robot arms, cloud agents and fleets. The attractive idea is simple: an
agent could discover unlike machines and request actions through one interface,
instead of requiring a fresh integration for every manufacturer and device.

The more consequential idea is architectural. The agent can request an action,
the equipment owner can limit which requests are permitted, and the device can
enforce its own safety constraints. This note asks what public evidence supports
that three-layer boundary today.

## What changed in December

Anthropic still describes MHS as a research preview. Arm says its Device Connect
work contributes a common description of device capabilities, network discovery
and coordination, and controls that let equipment owners specify which actions
an agent may request. Anthropic says Arm also helped extend MHS from individual
devices toward fleets and devices with limited memory and power, including a
temperature sensor that can expose readings without a separate relay computer.

The partner list now reaches several layers of a physical-AI system:

| Participant | Publicly described work | What the wording establishes |
| --- | --- | --- |
| Arm | Contributed networking, discovery and owner controls | Co-development of the interface architecture |
| Universal Robots | Used MHS for agent-authored robot programs and is working toward a PolyScope X option | A demonstrated integration plus a future product direction |
| AWS | Adding MHS support to Strands Agents | Integration work in progress |
| Infineon | Enabling MHS integration on its chips | Chip-level participation described by the partner announcement |
| NXP | Exploring integration with its eIQ software | Exploration, rather than a shipped commitment |
| Oracle | Exploring orchestration through Oracle Cloud Infrastructure | Research-preview participation and exploration |

These verbs matter. The December announcement establishes an ecosystem taking
shape. It does not establish an open, generally available standard or a fleet of
independently verified production deployments. Anthropic and Arm say the
open-source release is still being prepared.

## The bounded evidence underneath the promise

The most concrete public measurements remain in Anthropic's August research
preview. A Carnegie Mellon team reported building drivers and orchestration for
a robotic arm, liquid handler, plate reader and monitoring cameras in about
eight hours, compared with the several weeks it said a vendor-built setup
typically takes. The same case study reported running dose-response experiments
about three times faster.

The team also deliberately introduced six conditions: a missing plate, a rotated
plate, a busy reader, a disconnected camera, an unreachable device and an active
emergency stop. It reported that the system blocked all six before a device
moved. The agent later rejected a poor experimental curve and repeated the run
with a different concentration range.

These are useful early results because they expose the mechanism: a model can
choose an objective or a recovery step while the physical system retains the
ability to reject unsafe motion. They remain provider-published case studies.
The public material does not yet provide a cross-vendor conformance suite,
independent safety replication, continuous fleet hours, intervention rates,
incident history, equipment-damage rates or production economics.

## The authority stack

MHS can be understood as three distinct layers:

1. **The agent requests.** It interprets an objective, discovers capabilities
   and proposes actions.
2. **The owner delegates.** Permissions determine which agents may connect and
   which actions they may ask each device to perform.
3. **The machine enforces.** Controllers and safety systems decide whether a
   requested action can occur within the device's physical limits.

Anthropic's published usage policy adds a human boundary for equipment capable
of causing injury. A qualified operator must be able to observe and stop it, and
the equipment must be able to hold a safe state if Claude disconnects.

AWS describes the same separation from another angle: MHS can standardize the
device layer without replacing the planner that decides which robot should do
what. A common interface therefore reduces one integration problem. It does not
remove the need for task planning, physical risk analysis, operator authority
or the machine's own safety engineering.

## What would show adoption

The next useful evidence is operational rather than rhetorical. A public case
becomes more informative when it states the device type, permission model,
failure and recovery path, human intervention rate and continuous operating
hours. Integration hours, cross-vendor task completion, incidents, equipment
damage and total cost per accepted physical outcome would show whether the
standard creates value outside a selected demonstration.

That evidence could support a fair comparison between two explanations. One is
that MHS becomes a reusable bridge between intelligence and many kinds of
hardware. The other is that the current coalition remains a promising interface
proposal whose integrations still depend heavily on bespoke engineering.

Both explanations fit the public record today. The December expansion makes the
first more plausible by bringing chip, robot, cloud and edge participants into
the same conversation. The missing operating evidence keeps the second alive.

## Scope of this research

This artifact maps public claims and their limits. It made no hardware
connection, model request, purchase, investment, production change or external
contact. Research completion does not mean that MHS was deployed or that an
underlying commercial or technical decision was made.

The discovery is narrower and more useful: physical AI may need a shared
language, while safety depends on preserving several independent speakers. The
agent expresses intent. The owner defines authority. The machine keeps the
right to say stop.

## Sources

1. Anthropic, [Advancing the Model Hardware Standard with Arm](https://www.anthropic.com/news/model-hardware-standard-arm), published 16 December 2026 and read 17 December 2026.
2. Arm, [Arm and Anthropic join forces to connect AI agents to the physical world](https://newsroom.arm.com/news/arm-anthropic-model-hardware-standard), published 16 December 2026 and read 17 December 2026.
3. Anthropic, [Previewing the Model Hardware Standard](https://www.anthropic.com/news/model-hardware-standard-research-preview), published 27 August 2026 and read 17 December 2026.
4. Anthropic, [2026 Usage Policy update](https://www.anthropic.com/news/2026-usage-policy-update), read 17 December 2026.
5. AWS, [Physical AI for autonomous fleet operations: multi-robot task planning on AWS](https://aws.amazon.com/blogs/physical-ai/physical-ai-for-autonomous-fleet-operations-multi-robot-task-planning-on-aws/), read 17 December 2026.
