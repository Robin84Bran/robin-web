# A Chance to Object

## Frozen question

When can a team count silence as a deliberate abstention, and when did someone
never receive the proposal in time to object?

## Scripted world

Each seeded world contains one proposal and six reviewers. The proposal may
contain a hidden defect. A reviewer who holds a red flag objects only if the
proposal reaches them. A reached reviewer without a red flag either approves or
deliberately abstains. An unreached reviewer never gets that choice.

Every policy sees the same opportunity receipts, initial answers and follow-up
possibilities. Every policy may use at most the same one-person follow-up budget:

1. **Silence means yes** launches unless someone explicitly objects.
2. **Silence means stop** holds whenever any reviewer is silent.
3. **Ask any silent reviewer** follows up with one seeded silent reviewer, then
   launches unless an objection appears.
4. **Ask someone who never saw it** follows up with one unreached reviewer,
   treats a seen abstention as a choice, and holds while more than one reviewer
   remains unreached.

The two simple policies choose not to spend their available follow-up. The two
follow-up policies use the same maximum action budget and the same pre-drawn
delivery outcomes. No policy sees the hidden defect or a reviewer's private red
flag before deciding.

## Frozen evaluation

- Seeds: 1–512, with no exclusions.
- Ten settings fixed before the batch: default, everyone sees, low reach, many
  abstain, no abstention, reliable follow-up, no follow-up, high risk, low risk
  and costly holds.
- Primary outcomes remain separate: unsafe launches, unnecessary holds and mean
  decision loss. The loss uses the setting's fixed failure, hold and follow-up
  costs; it is not a universal value judgment.
- Supporting outcomes: launch rate, follow-up use and per-seed lead counts.
- Every setting uses matched proposals, reviewers, receipts and potential
  follow-up outcomes across policies.
- The complete per-seed outcomes are retained in `results.json`.

The default has six reviewers, one available follow-up, a 25% proposal-defect
chance, a 70% chance that each reviewer can detect a present defect, 70% initial
reach, 35% abstention among reached non-objectors, and 90% follow-up reach. An
unsafe launch costs twelve units, holding a safe proposal costs two, and a
follow-up costs one quarter unit.

## Interpretation boundary

This is a toy mechanism, not a vote, organization, person or AI-model study.
Opportunity, detection, abstention and costs are scripted independent draws.
The empirical study is upcoming and keeps its own protocol, approval, evidence
and publication gates.
