import { POLICY_IDS, POLICY_LABELS, evaluatePlayer, simulateWorld } from './model.mjs';

const form = document.querySelector('#object-controls');
const board = document.querySelector('#review-board');
const status = document.querySelector('#lab-status');
const result = document.querySelector('#player-result');
const comparison = document.querySelector('#policy-comparison');
const decisionButtons = [...document.querySelectorAll('[data-decision]')];
let world;
let followedId = null;
let playerStatuses = [];
let playerOutcome = null;
let revealed = false;

const presets = {
  default: { reviewers: 6, followups: 1, defectChance: 25, initialReach: 70, abstainChance: 35, followupReach: 90 },
  seen: { reviewers: 6, followups: 1, defectChance: 25, initialReach: 100, abstainChance: 35, followupReach: 90 },
  missed: { reviewers: 6, followups: 1, defectChance: 25, initialReach: 40, abstainChance: 35, followupReach: 90 },
  quiet: { reviewers: 6, followups: 1, defectChance: 25, initialReach: 70, abstainChance: 70, followupReach: 90 },
  risky: { reviewers: 6, followups: 1, defectChance: 45, initialReach: 70, abstainChance: 35, followupReach: 90 },
};

const labels = {
  approve: 'Approved',
  object: 'Objected',
  abstain: 'Saw it · passed',
  unseen: 'Never saw it',
  acknowledge: 'Reached · no objection',
};

const read = () => Object.fromEntries(
  [...new FormData(form)]
    .filter(([key]) => key !== 'preset')
    .map(([key, value]) => [key, Number(value)]),
);

function applyPreset() {
  const values = presets[form.elements.preset.value];
  if (!values) return;
  for (const [key, value] of Object.entries(values)) form.elements[key].value = String(value);
}

function canFollow(statusName) {
  return !revealed && followedId === null && world.config.followups > 0 && ['unseen', 'abstain'].includes(statusName);
}

function renderBoard() {
  board.innerHTML = '';
  world.proposal.reviewers.forEach((reviewer) => {
    const statusName = playerStatuses[reviewer.id];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `reviewer reviewer-${statusName}`;
    button.dataset.id = String(reviewer.id);
    button.disabled = !canFollow(statusName);
    button.innerHTML = `<span>Reviewer ${reviewer.id + 1}</span><strong>${labels[statusName]}</strong>${revealed ? `<small>${reviewer.canDetect ? 'Held a red flag' : 'No red flag'}${followedId === reviewer.id ? ' · followed up' : ''}</small>` : `<small>${canFollow(statusName) ? 'Ask this person ↗' : followedId === reviewer.id ? 'Followed up' : 'Opportunity receipt'}</small>`}`;
    if (canFollow(statusName)) button.addEventListener('click', () => follow(reviewer.id));
    board.append(button);
  });
}

function follow(id) {
  const reviewer = world.proposal.reviewers[id];
  followedId = id;
  if (reviewer.followupDelivered) playerStatuses[id] = reviewer.canDetect ? 'object' : 'acknowledge';
  status.textContent = reviewer.followupDelivered
    ? `Reviewer ${id + 1} answered. Now launch the proposal or hold it.`
    : `The follow-up still did not reach Reviewer ${id + 1}. Now launch the proposal or hold it.`;
  renderBoard();
}

function resultText(outcome) {
  if (outcome.unsafeLaunch) return `The proposal had a hidden defect and launched. Decision loss: ${outcome.decisionLoss}.`;
  if (outcome.unnecessaryHold) return `The proposal was safe and was held. Decision loss: ${outcome.decisionLoss}.`;
  if (outcome.launch) return `The proposal was safe and launched. Decision loss: ${outcome.decisionLoss}.`;
  return `The proposal had a hidden defect and was held. Decision loss: ${outcome.decisionLoss}.`;
}

function reveal(outcome, headline) {
  revealed = true;
  playerOutcome = outcome;
  playerStatuses = outcome.statuses;
  result.hidden = false;
  result.textContent = `${headline} ${resultText(outcome)}`;
  comparison.hidden = false;
  comparison.innerHTML = '';
  for (const id of POLICY_IDS) {
    const policy = world.policies[id];
    const row = document.createElement('li');
    row.innerHTML = `<span>${POLICY_LABELS[id]}</span><strong>${policy.launch ? 'Launch' : 'Hold'} · ${policy.decisionLoss}</strong><small>${policy.unsafeLaunch ? 'unsafe launch' : policy.unnecessaryHold ? 'safe proposal held' : 'no decision loss'}${policy.followed.length ? ` · ${policy.followed.length} follow-up` : ''}</small>`;
    comparison.append(row);
  }
  status.textContent = `Seed ${world.seed} revealed. The hidden proposal was ${world.proposal.defective ? 'defective' : 'safe'}.`;
  decisionButtons.forEach((button) => { button.disabled = true; });
  renderBoard();
}

function decide(decision) {
  if (revealed) return;
  reveal(evaluatePlayer(world, decision, followedId), 'Your decision.');
}

function replayPolicy(id) {
  if (revealed) return;
  const policy = world.policies[id];
  followedId = policy.followed[0] ?? null;
  reveal(policy, `${POLICY_LABELS[id]}.`);
}

function start() {
  if (!form.reportValidity()) return;
  world = simulateWorld(read(), Number(form.elements.seed.value));
  followedId = null;
  playerOutcome = null;
  playerStatuses = world.proposal.reviewers.map((reviewer) => reviewer.initialStatus);
  revealed = false;
  result.hidden = true;
  comparison.hidden = true;
  decisionButtons.forEach((button) => { button.disabled = false; });
  status.textContent = world.config.followups
    ? 'Read the opportunity receipts. You may ask one silent reviewer, then launch or hold.'
    : 'No follow-up is available. Launch the proposal or hold it.';
  renderBoard();
}

form.addEventListener('submit', (event) => { event.preventDefault(); start(); });
form.addEventListener('change', (event) => {
  if (event.target.name === 'preset') applyPreset();
  else if (event.target.name !== 'seed') form.elements.preset.value = 'custom';
  start();
});
document.querySelector('#new-proposal').addEventListener('click', start);
document.querySelector('#next-seed').addEventListener('click', () => {
  form.elements.seed.value = String((Number(form.elements.seed.value) + 1) >>> 0);
  start();
});
document.querySelector('#defaults').addEventListener('click', () => { form.reset(); applyPreset(); start(); });
decisionButtons.forEach((button) => button.addEventListener('click', () => decide(button.dataset.decision)));
document.querySelectorAll('[data-policy-pick]').forEach((button) => button.addEventListener('click', () => replayPolicy(button.dataset.policyPick)));
document.querySelector('#download').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ ...world, player: { followedId, statuses: playerStatuses, outcome: playerOutcome } }, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `chance-to-object-seed-${world.seed}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 0);
});
addEventListener('pageshow', start);
applyPreset();
start();
