export const VERSION = '1.0.0';

export const POLICY_IDS = Object.freeze(['consent', 'veto', 'lottery', 'opportunity']);
export const POLICY_LABELS = Object.freeze({
  consent: 'Silence means yes',
  veto: 'Silence means stop',
  lottery: 'Ask any silent reviewer',
  opportunity: 'Ask someone who never saw it',
});

export const DEFAULTS = Object.freeze({
  reviewers: 6,
  followups: 1,
  defectChance: 25,
  signalChance: 70,
  initialReach: 70,
  abstainChance: 35,
  followupReach: 90,
  unseenTolerance: 1,
  failureLoss: 12,
  holdCost: 2,
  followupCost: 0.25,
});

function integer(name, value, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(`${name} must be an integer from ${min} to ${max}`);
  }
  return value;
}

export function normalizeConfig(input = {}) {
  const c = { ...DEFAULTS, ...input };
  integer('reviewers', c.reviewers, 2, 24);
  integer('followups', c.followups, 0, c.reviewers);
  integer('defectChance', c.defectChance, 0, 100);
  integer('signalChance', c.signalChance, 0, 100);
  integer('initialReach', c.initialReach, 0, 100);
  integer('abstainChance', c.abstainChance, 0, 100);
  integer('followupReach', c.followupReach, 0, 100);
  integer('unseenTolerance', c.unseenTolerance, 0, c.reviewers);
  integer('failureLoss', c.failureLoss, 1, 100);
  integer('holdCost', c.holdCost, 0, 100);
  if (!Number.isFinite(c.followupCost) || c.followupCost < 0 || c.followupCost > 100) {
    throw new RangeError('followupCost must be a finite number from 0 to 100');
  }
  return c;
}

function mix32(value) {
  let x = value >>> 0;
  x ^= x >>> 16;
  x = Math.imul(x, 0x7feb352d);
  x ^= x >>> 15;
  x = Math.imul(x, 0x846ca68b);
  x ^= x >>> 16;
  return (x ^ (x >>> 16)) >>> 0;
}

function saltHash(text) {
  let x = 2166136261;
  for (const char of text) x = Math.imul(x ^ char.charCodeAt(0), 16777619);
  return x >>> 0;
}

export function draw(seed, item, index, salt) {
  return mix32(
    (seed >>> 0) ^
      Math.imul(item + 1, 0x9e3779b1) ^
      Math.imul(index + 17, 0x85ebca6b) ^
      saltHash(salt),
  ) / 0x100000000;
}

export function makeProposal(input = DEFAULTS, seed = 1) {
  const config = normalizeConfig(input);
  integer('seed', seed, 0, 0xffffffff);
  const defective = draw(seed, 0, 0, 'proposal-defect') < config.defectChance / 100;
  const reviewers = Array.from({ length: config.reviewers }, (_, id) => {
    const canDetect = defective && draw(seed, id, 1, 'private-red-flag') < config.signalChance / 100;
    const reached = draw(seed, id, 2, 'initial-reach') < config.initialReach / 100;
    const abstains = draw(seed, id, 3, 'initial-abstention') < config.abstainChance / 100;
    const initialStatus = !reached ? 'unseen' : canDetect ? 'object' : abstains ? 'abstain' : 'approve';
    const followupDelivered = draw(seed, id, 4, 'followup-reach') < config.followupReach / 100;
    return {
      id,
      canDetect,
      initialStatus,
      followupDelivered,
      followupRank: draw(seed, id, 5, 'followup-lottery'),
    };
  });
  return { defective, reviewers };
}

function followupCandidates(policy, statuses, reviewers) {
  const candidates = reviewers.filter((reviewer) => {
    if (policy === 'opportunity') return statuses[reviewer.id] === 'unseen';
    return statuses[reviewer.id] === 'unseen' || statuses[reviewer.id] === 'abstain';
  });
  return candidates.sort((a, b) => a.followupRank - b.followupRank || a.id - b.id);
}

function applyFollowups(policy, proposal, config) {
  const statuses = proposal.reviewers.map((reviewer) => reviewer.initialStatus);
  const followed = [];
  if (policy !== 'lottery' && policy !== 'opportunity') return { statuses, followed };
  for (const reviewer of followupCandidates(policy, statuses, proposal.reviewers).slice(0, config.followups)) {
    followed.push(reviewer.id);
    if (reviewer.followupDelivered) statuses[reviewer.id] = reviewer.canDetect ? 'object' : 'acknowledge';
  }
  return { statuses, followed };
}

function evaluate(policy, proposal, config) {
  const { statuses, followed } = applyFollowups(policy, proposal, config);
  const objections = statuses.filter((status) => status === 'object').length;
  const unseen = statuses.filter((status) => status === 'unseen').length;
  const silent = statuses.filter((status) => status === 'unseen' || status === 'abstain').length;
  let launch;
  if (policy === 'veto') launch = objections === 0 && silent === 0;
  else if (policy === 'opportunity') launch = objections === 0 && unseen <= config.unseenTolerance;
  else launch = objections === 0;
  const unsafeLaunch = launch && proposal.defective;
  const unnecessaryHold = !launch && !proposal.defective;
  const decisionLoss =
    (unsafeLaunch ? config.failureLoss : 0) +
    (unnecessaryHold ? config.holdCost : 0) +
    followed.length * config.followupCost;
  return { launch, unsafeLaunch, unnecessaryHold, decisionLoss, objections, unseen, silent, followed, statuses };
}

export function simulateWorld(input = DEFAULTS, seed = 1) {
  const config = normalizeConfig(input);
  integer('seed', seed, 0, 0xffffffff);
  const proposal = makeProposal(config, seed);
  const policies = {};
  for (const id of POLICY_IDS) policies[id] = evaluate(id, proposal, config);
  return { version: VERSION, seed, config, proposal, policies };
}

export function evaluatePlayer(world, decision, followedId = null) {
  if (!world || !['launch', 'hold'].includes(decision)) throw new RangeError('decision must be launch or hold');
  const statuses = world.proposal.reviewers.map((reviewer) => reviewer.initialStatus);
  let followupsUsed = 0;
  if (followedId !== null) {
    integer('followedId', followedId, 0, world.config.reviewers - 1);
    const reviewer = world.proposal.reviewers[followedId];
    if (!['unseen', 'abstain'].includes(statuses[followedId])) throw new RangeError('follow-up requires a silent reviewer');
    followupsUsed = 1;
    if (reviewer.followupDelivered) statuses[followedId] = reviewer.canDetect ? 'object' : 'acknowledge';
  }
  const launch = decision === 'launch';
  const unsafeLaunch = launch && world.proposal.defective;
  const unnecessaryHold = !launch && !world.proposal.defective;
  const decisionLoss =
    (unsafeLaunch ? world.config.failureLoss : 0) +
    (unnecessaryHold ? world.config.holdCost : 0) +
    followupsUsed * world.config.followupCost;
  return { launch, unsafeLaunch, unnecessaryHold, decisionLoss, statuses, followedId };
}
