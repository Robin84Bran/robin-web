# One Strong Clue or Many?

A dependency-free, seeded evidence game about a team choosing between one
strong but shared clue and several weaker independent clues.

## Question

When should a team repeat one strong source, and when should it seek independent
evidence? The game keeps five observation actions per policy and changes source
error rates plus the rule for challenging the expert.

## Rules and matched budget

Each round hides a binary truth. One expert produces one clue; five scouts
produce independent clues. Every policy receives five observation-action slots:

- **Repeat one expert** reads the same cached expert clue five times.
- **Ask independent scouts** reads five separate scout clues and takes a majority.
- **Expert plus challenge** reads the expert once and four scouts, overturning the
  expert only when the chosen number of scouts disagree.
- **Ignore the clues** spends the same five action slots but guesses randomly. It
  is the learning-disabled baseline.

All policies face the same seeded truths and source outcomes. They never see the
future. An action count is not an assertion that repeated clues contain new
information.

## Reproduce

Node 22+; no dependencies or network:

```sh
node --test tests.mjs
node batch.mjs --verify
```

`results.json` retains eight settings × seeds 1–256 × four policies: **2,048
matched worlds / 8,192 policy outcomes**. The browser imports this exact model.

## Parameters

| Control | Meaning |
|---|---|
| Seed | Replays truths, source errors and random guesses |
| Expert error | Chance the shared expert clue is wrong |
| Scout error | Independent chance that each scout clue is wrong |
| Challenge rule | Number of four scouts needed to overturn the expert |

## Limits

This is a scripted binary-clue toy, not a model evaluation, organization,
scientific peer review, market, biological swarm or proof that independent
sources are truly independent. Error probabilities are supplied by the reader;
the game does not estimate source quality. No real AI model, person, credential,
order, money or capital appears.

No empirical study has run. The Research programme records that follow-up as
upcoming.
