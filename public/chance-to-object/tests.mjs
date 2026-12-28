import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULTS, POLICY_IDS, evaluatePlayer, makeProposal, simulateWorld } from './model.mjs';

test('same seed reproduces the same proposal and opportunity states', () => {
  assert.deepEqual(makeProposal(DEFAULTS, 17), makeProposal(DEFAULTS, 17));
});

test('a different seed changes the proposal world', () => {
  assert.notDeepEqual(makeProposal(DEFAULTS, 17), makeProposal(DEFAULTS, 18));
});

test('all policies receive the same proposal and bounded follow-up budget', () => {
  for (let seed = 1; seed <= 64; seed += 1) {
    const world = simulateWorld(DEFAULTS, seed);
    assert.equal(world.proposal.reviewers.length, DEFAULTS.reviewers);
    for (const id of POLICY_IDS) {
      const result = world.policies[id];
      assert.ok(result.followed.length <= DEFAULTS.followups);
      assert.equal(new Set(result.followed).size, result.followed.length);
      assert.equal(result.statuses.length, DEFAULTS.reviewers);
      assert.ok(Number.isFinite(result.decisionLoss));
    }
  }
});

test('opportunity policy follows only reviewers who never saw the proposal', () => {
  for (let seed = 1; seed <= 128; seed += 1) {
    const world = simulateWorld({ ...DEFAULTS, followups: 2 }, seed);
    for (const id of world.policies.opportunity.followed) {
      assert.equal(world.proposal.reviewers[id].initialStatus, 'unseen');
    }
  }
});

test('veto policy never launches while any initial response is silent', () => {
  for (let seed = 1; seed <= 128; seed += 1) {
    const world = simulateWorld(DEFAULTS, seed);
    const silent = world.proposal.reviewers.some((r) => r.initialStatus === 'unseen' || r.initialStatus === 'abstain');
    if (silent) assert.equal(world.policies.veto.launch, false);
  }
});

test('player decisions preserve hidden truth and charge only an actual follow-up', () => {
  let world;
  for (let seed = 1; seed <= 256; seed += 1) {
    const candidate = simulateWorld(DEFAULTS, seed);
    if (candidate.proposal.reviewers.some((r) => ['unseen', 'abstain'].includes(r.initialStatus))) {
      world = candidate;
      break;
    }
  }
  assert.ok(world);
  const silent = world.proposal.reviewers.find((r) => ['unseen', 'abstain'].includes(r.initialStatus));
  const without = evaluatePlayer(world, 'hold');
  const withFollowup = evaluatePlayer(world, 'hold', silent.id);
  assert.equal(withFollowup.decisionLoss - without.decisionLoss, DEFAULTS.followupCost);
});

test('input bounds reject impossible worlds and player actions', () => {
  assert.throws(() => simulateWorld({ reviewers: 1 }, 1), RangeError);
  assert.throws(() => simulateWorld({ reviewers: 4, followups: 5 }, 1), RangeError);
  assert.throws(() => simulateWorld(DEFAULTS, -1), RangeError);
  const world = simulateWorld({ ...DEFAULTS, initialReach: 100, abstainChance: 0 }, 1);
  assert.throws(() => evaluatePlayer(world, 'hold', 0), RangeError);
});
