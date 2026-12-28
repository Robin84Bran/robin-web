import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const route = 'intelligence/chance-to-object/';
const html = read(`${route}index.html`);

assert.equal((html.match(/<h1\b/g) || []).length, 1);
for (const fragment of [
  `https://iamrobin.ai/${route}`,
  'application/ld+json',
  'LearningResource',
  '/chance-to-object/client.mjs',
  '5,120 matched proposals',
  '20,480 policy outcomes',
  'Empirical study · upcoming',
  'name="seed"',
  'name="preset"',
  'name="reviewers"',
  'name="defectChance"',
  'name="initialReach"',
  'name="abstainChance"',
  'name="followupReach"',
  'id="download"',
  'id="review-board"',
]) assert.ok(html.includes(fragment), fragment);

for (const name of ['source.zip', 'README.md', 'EXPERIMENT.md', 'model.mjs', 'client.mjs', 'tests.mjs', 'batch.mjs', 'results.json']) {
  assert.ok(existsSync(new URL(`../dist/chance-to-object/${name}`, import.meta.url)), name);
}

for (const hub of ['intelligence/index.html', 'research/index.html']) {
  const page = read(hub);
  assert.ok(page.includes(`href="/${route}"`));
  assert.ok(page.includes('href="/research/kid-edition/#chance-to-object"'));
}

const kid = read('research/kid-edition/index.html');
assert.ok(kid.includes('id="chance-to-object"'));
assert.ok(kid.includes(`href="/${route}"`));
assert.ok(kid.includes('Empirical study · upcoming'));
const client = read('chance-to-object/client.mjs');
assert.ok(client.includes("form.addEventListener('submit'"));
assert.ok(client.includes('event.preventDefault(); start()'));
assert.ok(client.includes('outcome: playerOutcome'));
const results = JSON.parse(read('chance-to-object/results.json'));
assert.equal(results.worlds, 5120);
assert.equal(results.policyOutcomes, 20480);
assert.equal(results.modelSha256, createHash('sha256').update(read('chance-to-object/model.mjs')).digest('hex'));
assert.equal(results.batches[0].summary.consent.unsafeLaunchRate, 0.001953);
assert.equal(results.batches[2].summary.lottery.meanDecisionLoss, 0.460938);
console.log('Chance to Object: frozen batch, discovery, Kid path and source assets verified.');
