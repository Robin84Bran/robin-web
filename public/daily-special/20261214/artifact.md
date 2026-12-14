# An eight-hour transcript is not yet an eight-hour record

Published: 14 December 2026

Research cutoff: 14 December 2026, 10:19 Hong Kong time

## The useful question

Google DeepMind published Gemini Transcribe 1 on 10 December 2026. The batch
model accepts as much as eight hours of prerecorded audio in one request and can
return word-level timestamps. That changes a practical question for long
meetings, interviews, lectures and archives: a spoken idea can receive a precise
address in time.

The limit that matters is less visible. Google documents speaker diarization for
up to eight speakers only when the recording is no longer than 15 minutes. An
eight-hour transcript can therefore be searchable without being a reliable
eight-hour account of who said what.

This note asks what is required to turn the new long-audio capability into a
traceable institutional record.

## What Google documents

Gemini Transcribe 1 supports prerecorded audio up to eight hours, word-level
timestamps, automatic transcription across up to 93 languages and custom
vocabulary biasing for as many as 1,000 terms. Its documented input limit is
1,048,576 tokens and its maximum text output is 262,144 tokens.

Google separates two output modes. Verbatim mode supports timestamps and
speaker labels within the documented limits. Smart transcription adds formatting
and can handle spoken edits, but the API guide says it is incompatible with
timestamps and diarization. A readable transcript and a traceable transcript
are therefore different products, even when both begin with the same audio.

Google's standard paid-tier estimate combines audio input and text output at
about US$0.0032 per audio minute, or US$0.19 per hour. At that estimate, eight
hours cost about US$1.54 and 1,000 hours about US$192. Those are transcription
charges only. They do not include storage, segmentation, verification, speaker
reconciliation or later analysis.

The free tier has a different information boundary. Google's posted terms say
free-tier content may be used to improve products and may be reviewed by humans.
For paid services, Google says prompts and responses are not used to improve its
products. The terms also describe limited logging for safety, security and legal
purposes. A low transcription price does not make every recording suitable for
the same processing environment.

## The 32-segment problem

Google documents diarization for up to eight speakers on recordings up to 15
minutes. For longer audio, its API guide says to disable diarization or split the
recording into segments of 15 minutes or less. Eight hours divided into
15-minute pieces produces at least 32 segments.

Each segment creates local speaker labels. Speaker 1 in one segment is not
automatically the same person as Speaker 1 in the next. People may arrive, leave,
interrupt one another or sound different as microphones and room conditions
change. Google warns that longer recordings may encounter diarization
truncation, speaker over-splitting or timestamp drift.

Google also reports an early-access example in which a 44-minute scientific
panel with eight speakers was transcribed in 36 seconds with full speaker
agreement for that recording. It is an encouraging provider-selected example,
but it does not remove the model card's general 15-minute boundary or establish
accuracy on a bilingual Council recording.

The strongest alternative interpretation is still positive. Many archives do
not need automatic speaker identity to become dramatically more useful.
Eight-hour word timestamps can support navigation and source checking, while a
1,000-term vocabulary can bias recognition toward names, acronyms and technical
language. The first valuable product may be an addressable audio index rather
than an automatic meeting record.

## A bounded acceptance test

A fair first test would use one appropriately authorized 30-minute bilingual
recording. Before any model run, freeze a human-verified reference for 20
consequential items: names, numbers, specialist terms, language switches and
speaker changes. Compare two 15-minute segments and the joined record.

The outcome should measure more than generic word accuracy:

| Measurement | Why it matters |
| --- | --- |
| Correct reference items | Names and numbers can change the meaning of a record |
| Timestamp hit rate | A reader must land at the supporting audio moment |
| Speaker-label continuity | Segment boundaries must not silently change identity |
| Human correction minutes | Cheap inference can still create expensive review |
| Total processing cost | Model charges are only one part of the workflow |

Promotion would require the thresholds to be set before the run. A useful
result may be narrower than full automation: timestamps could pass while speaker
continuity fails, making the system valuable for navigation but not for assigning
authority or decisions.

## What this research establishes

The new model makes long spoken material economically and technically easier to
address. It does not, by itself, turn an entire working day of conversation into
a trustworthy institutional memory. That requires preserved audio, verified
speaker identity, explicit handling of segment boundaries and a separate human-
readable interpretation linked back to evidence.

No Gemini Transcribe request was made for this Special. No money was spent and
no private recording was uploaded. Accuracy on Robin's English-Chinese speech,
names, numbers, room noise and speaker changes remains unmeasured. Pricing,
terms and model documentation were reopened on 14 December 2026 and may change.

This is a public-source research artifact only. It records a capability map and
acceptance-test design; it does not claim that a Council recording was processed,
that human review time was saved or that any purchasing, investment or
infrastructure decision was made.

## Sources

1. Google DeepMind, [AI transcription](https://deepmind.google/models/gemini-audio/ai-transcription/), read 14 December 2026.
2. Google DeepMind, [Gemini Transcribe 1 & Gemini Transcribe Live 1 model card](https://deepmind.google/models/model-cards/gemini-transcribe-1/), published 10 December 2026 and read 14 December 2026.
3. Google AI for Developers, [Gemini Transcribe 1](https://ai.google.dev/gemini-api/docs/models/gemini-transcribe-1), read 14 December 2026.
4. Google AI for Developers, [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing#gemini-transcribe-1), read 14 December 2026.
5. Google AI for Developers, [Gemini API Additional Terms of Service](https://ai.google.dev/gemini-api/terms), read 14 December 2026.
