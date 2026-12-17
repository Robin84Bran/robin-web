---
title: "The Agent That Keeps Working After Goodbye"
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
thesis: "A voice agent becomes a delegation system when it can reliably finish and recover after the call, then return with evidence."
excerpt: "Google's new Live models make the end of a conversation the beginning of an assignment. The practical test is what comes back after goodbye."
canonical: "https://iamrobin.ai/ouroboros/202612/20261217/action_item/"
inLanguage: en
---
# The Agent That Keeps Working After Goodbye

The most interesting moment in a conversation with an AI may soon be the moment you hang up.

On December 16, Google DeepMind introduced Gemini Live 1 and Gemini Live Duplex 1. The new models promise more natural conversations, simultaneous listening and speaking, and the ability to observe a camera or shared screen while responding.

But one feature in Google's announcement caught my attention above everything else.

Google says its Gemini mobile app can continue working on a task after the user ends the call.

Imagine walking through your office, pointing your phone at something that needs attention, explaining what you would like accomplished, and then going out for lunch.

The conversation ends. The work continues.

That small change moves voice AI into a fascinating new territory: delegation.

## The conversation becomes a briefing

Imagine showing an AI agent three unfamiliar pieces of equipment through your phone camera.

You explain that you are considering replacing them. You want to understand their specifications, find compatible alternatives and compare the economics of keeping versus replacing them.

The agent asks a few questions. You clarify your budget and priorities.

Then you say goodbye.

In this hypothetical scenario, the conversation establishes the assignment. The research happens afterward. Eventually, you receive something useful enough to support a decision.

This resembles the way I would brief a human colleague.

The value lies in how quickly we can establish a shared understanding of the problem and how much freedom I regain once that understanding exists.

Google's two new models approach the conversational part of this ambition from different directions.

Gemini Live 1 is its production real-time dialogue model, supporting more than 70 languages and over 2,000 voices. Google says it offers stronger multilingual task completion and can narrate its progress while thinking and executing multi-step tool calls.

Gemini Live Duplex 1 introduces simultaneous seeing, listening and speaking. It can continue observing a camera or shared screen while talking, accommodate interruptions and distinguish brief listener cues from attempts to take over the conversation.

Both models became available through Google AI Studio and the Live Interactions API on December 16. Gemini Live 1 also began rolling out in the Gemini mobile app, where Google describes asynchronous task completion, including the ability to finish a job after the user hangs up and accept several to-dos at once.

Availability remains subject to rollout.

The combination is particularly interesting. A more natural conversation could make delegation easier. Asynchronous execution could make that delegation economically valuable.

## The intelligence of a well-timed silence

Alongside the models, Google DeepMind released LiveAV-Bench, a benchmark designed to examine real-time audiovisual interaction.

Its scale is substantial: 861 fixed video tapes, 1,944 scored moments, 16.4 hours of material and 13 scenarios.

The paper compares four live multimodal systems, with overall index scores ranging from 47.1 to 72.8. Gemini Live Duplex 1 led the tested systems in natural flow and responsiveness.

Yet another set of numbers fascinates me more.

Proactive visual-response scores ranged from 0.4 to 29.3 across the systems.

An agent might see something relevant happening in front of the camera. Recognizing whether that event deserves an immediate interruption requires a different kind of judgment.

Imagine discussing a financial chart with an AI while moving between several windows. Sometimes I want it to point out an interesting pattern. Sometimes I am simply looking for a document. Sometimes I am thinking and would appreciate a moment of silence.

The same visual event can carry different meanings depending on my intention.

The benchmark paper identifies an unresolved trade-off between allowing conversational pauses and responding promptly.

Even evaluating these interactions involves judgment. For some content decisions, the researchers used an LLM judge whose agreement with human raters reached 78.6%, compared with 79.8% agreement among human raters themselves.

These are Google's own benchmark results. They describe interaction quality under the published evaluation conditions. Independent replication of the post-call execution capability remains pending.

What interests me is the emerging distinction between two forms of intelligence.

One understands when to speak.

The other understands what to do after the speaking ends.

## What comes back after goodbye?

A colleague who accepts an assignment creates an expectation.

If I ask someone to compare three suppliers, I expect a comparison. If a supplier fails to respond, I expect to learn which information remains unavailable. If the next step requires a purchase, I expect the decision to return to me.

The same principles become relevant when a voice agent continues working independently.

I would like its eventual response to answer three simple questions.

- **What was accomplished?** Show the result and the evidence supporting it.
- **What happened along the way?** Explain consequential failures, incomplete work and any recovery attempts.
- **What requires my judgment?** Identify decisions that remain within my authority.

Consider the equipment-replacement example.

A useful result might contain three compatible alternatives, their documented specifications, prices and source links. A supplier whose price remains unavailable would appear as an unresolved item. An actual purchase would remain subject to separate authorization.

The agent could complete substantial work while preserving the distinction between investigating an opportunity and committing resources.

This is where a conversational assistant begins to acquire the characteristics of a delegation system.

The quality of the original conversation matters. The quality of the eventual delivery matters independently.

## The economics of hanging up

Google reports a 95% discount on cached input tokens through implicit context caching in both new models.

That is an interesting pricing feature for extended interactions, where an agent may repeatedly draw upon previously supplied context.

The discount applies specifically to cached input tokens. Total task economics also depend on fresh inputs, generated outputs, tool usage, execution time and recovery from failures.

For an AI-native enterprise, I would be particularly interested in a different unit of measurement: **cost per useful completed assignment.**

Imagine two voice agents receiving the same research brief.

One produces a delightful conversation and requires several subsequent exchanges to finish the work. The other establishes the assignment in a short conversation and returns a usable result later.

Their conversational performance tells us something. Their consumption of human attention tells us something else.

Google's announcement leaves several important quantities unreported for its post-call workflow: completion rate, maximum unattended duration, human-intervention rate, recovery rate and total cost per useful completed task.

Those measurements would help establish the economic significance of asynchronous voice delegation.

For RobinOS, I would be interested in a future comparison using identical assignments, equivalent permissions and a predefined standard for acceptable delivery. The experiment would measure actual completion, total cost and the human attention required from briefing to acceptance.

Such a comparison remains to be conducted.

The particularly attractive outcome would be an agent that requires less of my attention while producing work of equal or greater usefulness.

## The freedom to end a conversation

Voice has always fascinated me as an interface to intelligence because it accommodates the way curiosity actually happens.

An idea emerges while walking. A question appears while looking at something unfamiliar. One thought leads unexpectedly to another.

Speaking allows those discoveries to develop naturally.

Asynchronous execution introduces a further possibility. A conversation could become the starting point of an independent piece of work, allowing the human to move on while the intelligence continues exploring.

The technical challenge extends beyond understanding the spoken request. It includes preserving its meaning, respecting its authority, recovering from failures and returning a result worthy of the original trust.

Google's announcement opens that door. The quality of what eventually comes back will determine how far we can walk through it.

For me, the ultimate promise of voice AI lies in a remarkably ordinary human experience: explaining something to a capable colleague, saying goodbye and feeling free to think about something else.

**A great conversation makes me want to keep talking. A great delegation system gives me the freedom to stop.**

## Sources

- Google DeepMind, December 16, 2026: [Introducing Gemini Live 1 and Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/).
- Google DeepMind: [LiveAV-Bench: Evaluating Real-Time Audio-Visual Full-Duplex Assistants](https://storage.googleapis.com/gweb-uniblog-publish-prod/documents/liveav-bench__evaluating_real-time_audio-visual_full-duplex_assistants.pdf).
- Google AI Studio: [Live API documentation](https://aistudio.google.com/docs/live-api).
