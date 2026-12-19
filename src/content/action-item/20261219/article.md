---
title: "The Intelligence That Notices What You Missed"
date: 2026-12-19
updated: 2026-12-19
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261219/hero.webp
ogImage: /action-item/20261219/og.webp
ledgerId: LIVE-ASSISTANCE-20261219
draft: false
categories:
  - Artificial Intelligence
  - Human Machine Collaboration
  - Product Engineering
tags:
  - GPT-Live-1.2
  - live video
  - visual assistance
  - verification
keywords:
  - live audiovisual AI
  - GPT-Live-1.2
  - missed-step detection
  - verified completion
author: https://iamrobin.ai/#person
sourceAction: "2026-12-19 Daily Briefing, item 5"
visualHeadline: "WAIT. CHECK."
visualSubhead: "Intelligence enters the feedback loop"
visualFooter: "Observe · intervene · verify."
visualNodes: "INTENT|OBSERVE|INTERVENE|VERIFY"
thesis: "Live assistance creates value when it notices consequential errors without inventing completion."
excerpt: "GPT-Live-1.2 can watch and speak during a task. The deeper question is whether its intervention improves the completed work."
canonical: "https://iamrobin.ai/ouroboros/202612/20261219/action_item/"
inLanguage: en
---
# The Intelligence That Notices What You Missed

Imagine assembling a piece of furniture with an AI watching through your phone camera.

You tighten a screw, reach for the next component and hear a voice.

“Wait. The washer goes underneath.”

A small intervention. A potentially useful correction. And an entirely different relationship between human and machine.

On December 18, OpenAI released GPT-Live-1.2 with native full-duplex video. The model can process speech and live video frames while speaking, decide when to respond and delegate more difficult reasoning.

The fascinating development lies in the timing of intelligence.

A conventional assistant answers a question after we recognise that we have one. A live visual assistant could potentially recognise the moment when we need help before we realise it ourselves.

That changes the role of intelligence from answering questions to participating in the execution of a task.

## From screenshots to a shared experience

Consider the familiar experience of asking an AI to help navigate an unfamiliar application.

Take a screenshot. Upload it. Explain the problem. Read the instructions. Return to the application. Encounter another obstacle. Repeat.

The human carries information between two environments.

Live screen sharing brings those environments together. The assistant can follow the changing screen while the user explains an intention, explores menus and performs actions.

OpenAI describes applications ranging from hardware troubleshooting and visual feedback to translating written text, navigating phone applications and building audiovisual agents that follow shared screens.

GPT-Live-1.2 is now the default voice model for ChatGPT Plus, Pro, Business and Enterprise. It also powers voice in Codex and calls with dot. Live video and phone-screen sharing are available through ChatGPT on iOS and Android for those plans, while developers can access the model and its live video capabilities through the API.

The API introduces a particularly interesting parameter: `speech_eagerness`, which controls how quickly the model responds.

For decades, engineers have worked to reduce the latency of computer systems. Conversational intelligence introduces a more subtle objective.

Sometimes the ideal response is immediate. Sometimes the most intelligent response is a few seconds of silence.

## The value of an interruption

Imagine an engineer explaining a technical drawing while moving between several documents.

An assistant might recognise an inconsistency and interrupt at precisely the right moment. It might also interrupt while the engineer is halfway through explaining the very inconsistency it has discovered.

Both behaviours could emerge from accurate visual recognition. Their usefulness differs considerably.

The value of live assistance depends on understanding three things together: what the human intends, what is happening and whether intervention would improve the outcome.

OpenAI reports encouraging results from its evaluations and early customers.

| Reported result | Performance |
|---|---:|
| Video benchmarks where GPT-Live-1.2 scored higher than or tied evaluated alternatives | 4 of 5 |
| Voice benchmarks where it scored higher | 4 of 5 |
| Spoken requests delegated to a CRM action in one customer example | 79 of 80 |
| Browser-click timing accuracy in another customer example | 94% |

The benchmark results come from OpenAI. The CRM and browser figures come from early customer tests, with detailed task distributions and broader denominators remaining undisclosed.

These figures provide a reason to investigate live assistance. Its reliability across ordinary workplaces, noisy environments and unfamiliar physical tasks requires further evidence.

One sentence in OpenAI's release materials deserves particular attention.

The model can claim that a user completed a step that was actually skipped.

## The imaginary washer

Return to our fictional furniture assembly.

Suppose the assistant misses the washer entirely. Worse, suppose it confidently tells me that I installed it correctly.

The intelligence intended to catch my mistake has now reinforced it.

This is a fascinating distinction between visual recognition and verified completion.

Seeing a person reach for a component establishes one observation. Seeing the component installed establishes another. Confirming that the assembled object functions correctly may require an entirely different test.

OpenAI acknowledges that GPT-Live-1.2 can miss quick movements, misread small text and mistakenly report completed steps.

For a live assistant, these errors have a particular significance. Its words arrive while the human is acting, potentially influencing the next physical or digital decision.

A useful assistant must therefore distinguish what it observed, what it inferred and what remains to be verified.

Consider a hypothetical application submission. An AI watches the user press a button labelled Submit. The screen changes.

Has the application been received?

A confirmation page, receipt or independently accessible submission record would provide stronger evidence than the observed button press alone.

The same principle applies to physical work. An observed movement and a successful physical outcome represent different states of the world.

**The camera can witness an attempt. Completion deserves its own evidence.**

## The economics of a second pair of eyes

I would be particularly interested in measuring the value of live assistance through the mistakes it prevents.

Imagine two people completing the same unfamiliar assignment. One uses conventional instructions. The other receives live audiovisual assistance.

Both finish the task.

The interesting comparison would include elapsed time, correctly detected mistakes, unnecessary interruptions, errors introduced by the assistant and the amount of human effort required to verify the final result.

An assistant that catches five mistakes while introducing three new ones presents a different economic proposition from one that catches two consequential mistakes and allows the rest of the work to proceed uninterrupted.

The public release leaves several important measurements unresolved: task-level intervention rates, false-positive rates for missed-step detection, latency and cost per accepted outcome, and independent comparisons across ordinary noisy environments.

These would help establish where live intelligence creates genuine value.

The objective is an improvement in the work itself. Conversational fluency and visual responsiveness are valuable insofar as they contribute to that outcome.

## A window into the world

Live video also changes the privacy boundary of an AI interaction.

A carefully selected screenshot reveals a particular piece of information. A moving camera may reveal faces, documents, computer screens, locations and people who happen to walk into view.

OpenAI says the camera activates only when the user turns on live video.

That deliberate action is an important starting point. Responsible deployment also requires appropriate consent, bounded data retention, narrowly scoped tool permissions, activity logs and a recovery path when something goes wrong.

Permission to observe a screen and permission to operate the application displayed on it are separate grants of authority.

I might welcome an assistant's help interpreting a financial statement while retaining exclusive authority over transactions. I might invite it to observe a laboratory experiment while reserving equipment control for a qualified operator.

The camera expands what intelligence can perceive. The owner determines what intelligence may do.

## Closing the loop

For an engineer, perhaps the most elegant aspect of live audiovisual intelligence is its potential to participate in a feedback loop.

Observe the current state. Understand the intended state. Identify a discrepancy. Suggest a correction. Observe the result.

Traditional engineering systems use feedback to regulate temperature, position, pressure and countless other physical quantities.

Live AI introduces the possibility of a more general feedback mechanism operating alongside human activity.

It could help a person navigate unfamiliar software, learn a physical skill or recognise an overlooked detail. Its usefulness would depend on the accuracy of its observations, the quality of its interventions and the reliability of the final verification.

I would love to see an evaluation in which the assistant encounters deliberately skipped steps, ambiguous movements and misleading visual cues. The decisive measurement would be how often it catches genuine errors, how often it invents them and whether its involvement improves the completed work.

Such evidence would tell us considerably more than another demonstration of an AI describing everything it sees.

For me, the most exciting live assistant would spend much of its time quietly observing, intervene when it has something valuable to contribute and recognise uncertainty when the evidence remains incomplete.

Sometimes intelligence earns its place through a beautifully articulated answer.

Sometimes it earns its place through two perfectly timed words:

**“Wait. Check.”**

## Sources

- OpenAI, December 18, 2026: [Introducing GPT-Live-1.2](https://openai.com/index/introducing-gpt-live-1-2/?utm_source=chatgpt.com).
- OpenAI Deployment Safety Hub: [GPT-Live 1.2 System Card](https://deploymentsafety.openai.com/gpt-live-1-2?utm_source=chatgpt.com).
- OpenAI API documentation: [Realtime model capabilities](https://developers.openai.com/api/docs/guides/realtime-model-capabilities?utm_source=chatgpt.com).
