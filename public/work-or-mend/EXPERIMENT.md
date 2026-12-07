# Frozen experiment declaration

Frozen before batch evaluation on 2026-12-07.

- Question: when does a repair earn back the work it delays?
- Unit: one 160-turn scripted workshop with three identical machines.
- Matched budget: one work-or-repair action per policy per turn.
- Matched information: every policy starts from the same health and receives the
  same seeded shock time, target and damage. Policies see current state and past
  events, never future shocks.
- Primary measure: completed deliveries.
- Secondary measures: repair actions, emergency-repair actions, breakdowns and
  ending health.
- Policies: keep working until no machine is ready; mend on a fixed schedule;
  protect a two-machine reserve; and a seeded random work-or-repair baseline.
- Seeds: 1–256 for every retained scenario, with no removal.
- Sensitivities: work wear, shock frequency and damage, repair gain, emergency
  repair time, scheduled-service interval and reserve threshold.
- Promotion boundary: this release is a playable scripted seed. It does not
  become a reliability, biological or AI-model claim without a separately
  authorized, verified empirical study.
