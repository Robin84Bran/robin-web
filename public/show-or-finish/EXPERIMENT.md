# Show or Finish? — frozen experiment

Frozen before batch evaluation: 14 December 2026.

## Question

When should a worker reveal progress before the work is finished?

## Toy world

One worker and one helper act for 160 turns. A seeded priority points to one of
two work lanes and sometimes changes. The worker sees the current priority. The
helper follows the last priority the worker reported. On each turn the worker
either completes one useful unit or spends that action reporting; the helper
then completes one unit if its known priority is current. Eight useful units
make one packet.

Every policy receives the same seeded priority trace, two-agent clock, local
information, controls and ceiling of sixteen reports. Policies differ only in
when the worker reports: after finishing a packet, every tenth turn, when the
priority changes, or on sixteen seeded random turns. The random policy is a
learning-disabled baseline.

## Predeclared evaluation

Seeds 1–256 across the default world and nine sensitivity settings: steady,
rare changes, busy changes, near-whiplash, smaller packets, larger packets,
four reports, thirty-two reports and three work lanes. Primary measurement:
completed packets. Supporting measurements: useful actions, report actions and
helper actions spent on a stale priority. No seed may be removed after running.

## Boundary

This is a scripted coordination toy, not a model study or measurement of a
person, organization, production agent or real project. The rules assign the
priority changes and make every useful unit equal. The separate empirical
study remains upcoming and keeps its own approval and publication gates.
