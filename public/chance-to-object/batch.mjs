import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { DEFAULTS, POLICY_IDS, POLICY_LABELS, VERSION, simulateWorld } from './model.mjs';

const here = new URL('.', import.meta.url);
const out = new URL('results.json', here);
const verify = process.argv.includes('--verify');

export const SCENARIOS = Object.freeze([
  { id: 'default', description: 'Six reviewers, one follow-up and visible opportunity receipts', config: { ...DEFAULTS } },
  { id: 'everyone-sees', description: 'Every reviewer sees the proposal on the first pass', config: { ...DEFAULTS, initialReach: 100 } },
  { id: 'low-reach', description: 'Only forty percent see the proposal on the first pass', config: { ...DEFAULTS, initialReach: 40 } },
  { id: 'many-abstain', description: 'Seventy percent of reached non-objectors abstain', config: { ...DEFAULTS, abstainChance: 70 } },
  { id: 'no-abstention', description: 'Every reached non-objector answers', config: { ...DEFAULTS, abstainChance: 0 } },
  { id: 'reliable-followup', description: 'A follow-up always reaches its selected reviewer', config: { ...DEFAULTS, followupReach: 100 } },
  { id: 'no-followup', description: 'No follow-up opportunity is available', config: { ...DEFAULTS, followups: 0 } },
  { id: 'high-risk', description: 'Forty-five percent of proposals contain the scripted defect', config: { ...DEFAULTS, defectChance: 45 } },
  { id: 'low-risk', description: 'Eight percent of proposals contain the scripted defect', config: { ...DEFAULTS, defectChance: 8 } },
  { id: 'costly-hold', description: 'Holding a safe proposal costs six units', config: { ...DEFAULTS, holdCost: 6 } },
]);

const round = (number) => Number(number.toFixed(6));

async function build() {
  const model = await readFile(new URL('model.mjs', here));
  const batches = [];
  for (const scenario of SCENARIOS) {
    const outcomes = [];
    const totals = Object.fromEntries(
      POLICY_IDS.map((id) => [id, { launches: 0, unsafeLaunches: 0, unnecessaryHolds: 0, decisionLoss: 0, followups: 0, leads: 0 }]),
    );
    for (let seed = 1; seed <= 512; seed += 1) {
      const world = simulateWorld(scenario.config, seed);
      const best = Math.min(...POLICY_IDS.map((id) => world.policies[id].decisionLoss));
      const policies = {};
      for (const id of POLICY_IDS) {
        const result = world.policies[id];
        const total = totals[id];
        total.launches += Number(result.launch);
        total.unsafeLaunches += Number(result.unsafeLaunch);
        total.unnecessaryHolds += Number(result.unnecessaryHold);
        total.decisionLoss += result.decisionLoss;
        total.followups += result.followed.length;
        if (result.decisionLoss === best) total.leads += 1;
        policies[id] = {
          launch: result.launch,
          unsafeLaunch: result.unsafeLaunch,
          unnecessaryHold: result.unnecessaryHold,
          decisionLoss: result.decisionLoss,
          followed: result.followed,
          objections: result.objections,
          unseen: result.unseen,
        };
      }
      outcomes.push({ seed, defective: world.proposal.defective, policies });
    }
    const summary = Object.fromEntries(
      POLICY_IDS.map((id) => {
        const total = totals[id];
        return [
          id,
          {
            label: POLICY_LABELS[id],
            launchRate: round(total.launches / 512),
            unsafeLaunchRate: round(total.unsafeLaunches / 512),
            unnecessaryHoldRate: round(total.unnecessaryHolds / 512),
            meanDecisionLoss: round(total.decisionLoss / 512),
            meanFollowups: round(total.followups / 512),
            leadSeeds: total.leads,
          },
        ];
      }),
    );
    batches.push({ ...scenario, summary, outcomes });
  }
  return {
    experiment: 'A Chance to Object',
    version: VERSION,
    frozenAt: '2026-12-28',
    seeds: { first: 1, last: 512, count: 512 },
    modelSha256: createHash('sha256').update(model).digest('hex'),
    scenarioCount: SCENARIOS.length,
    worlds: SCENARIOS.length * 512,
    policyOutcomes: SCENARIOS.length * 512 * POLICY_IDS.length,
    batches,
  };
}

const generated = await build();
const text = `${JSON.stringify(generated, null, 2)}\n`;
if (verify) {
  const current = await readFile(out, 'utf8');
  if (current !== text) throw new Error('results.json does not match the frozen model and scenarios');
  console.log(`Verified ${generated.worlds} matched worlds and ${generated.policyOutcomes} policy outcomes.`);
} else {
  await writeFile(out, text);
  console.log(`Wrote ${fileURLToPath(out)} with ${generated.worlds} matched worlds.`);
}
