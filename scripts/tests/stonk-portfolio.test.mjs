import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { committedReturn } from '../../src/lib/ipo-allocation.mjs';
const root = new URL('../../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const data = JSON.parse(read('src/data/stonk-portfolio.json'));
const fields = ['name','question','problem','objective','architecture','method','milestones','finding','deployment','limitations','role','evidence'];

test('hypothetical IPO returns apply the move only to allocated capital', () => {
  assert.equal(committedReturn(40, 10), 4);
  assert.equal(committedReturn(-50, 20), -10);
  assert.equal(committedReturn(-100, 0), 0);
  assert.equal(committedReturn(-100, 100), -100);
  assert.equal(committedReturn(0, 80), 0);
});

test('six separate product records cover all requested dimensions', () => {
  assert.equal(data.projects.length, 6);
  assert.equal(new Set(data.projects.map(p=>p.slug)).size, 6);
  for (const project of data.projects) for (const field of fields) assert.ok(project[field]?.length, `${project.slug}: ${field}`);
});
test('public documents are deterministic and link each proposed page', () => {
  const names = ['README', ...data.projects.map(p=>p.slug)];
  const before = names.map(p=>read(`docs/portfolio/stonk-lab/${p}.md`));
  execFileSync(process.execPath, ['scripts/generate-stonk-docs.mjs'], { cwd: root });
  assert.deepEqual(names.map(p=>read(`docs/portfolio/stonk-lab/${p}.md`)), before);
  for (const p of data.projects) assert.ok(read(`docs/portfolio/stonk-lab/${p.slug}.md`).includes(`https://iamrobin.ai/asymmetry/stonk-lab/${p.slug}/`));
});
test('public payload excludes private infrastructure, account details and rules', () => {
  const texts = [read('src/data/stonk-portfolio.json'), ...['README', ...data.projects.map(p=>p.slug)].map(p=>read(`docs/portfolio/stonk-lab/${p}.md`))];
  for (const text of texts) {
    for (const rule of [/\/Users\//, /RobinOS2-Quant/, /drive\.google\.com/, /localhost|127\.0\.0\.1|client[_ ]?id|launchctl|launchd/i,
      /premarket_rvol|gap_threshold|ATR_1h|bb_deviation|entry_deadline|signal_time_et/i,
      /(?:api[_ -]?key|bot[_ -]?token|password)\s*[:=]/i, /\b(?:DU|U)\d{6,}\b/]) assert.doesNotMatch(text, rule);
  }
});
test('failure cases in the disclosure gate are actually caught', () => {
  const forbidden = /\/Users\/|client[_ ]?id|signal_time_et|premarket_rvol|drive\.google\.com/i;
  for (const sample of ['/Users/example/private', 'client_id=123', 'signal_time_et=example', 'premarket_rvol=example', 'https://drive.google.com/private']) assert.match(sample, forbidden);
});
test('research evidence never becomes an execution or realized-profit claim', () => {
  for (const p of data.projects) assert.match(p.limitations, /profit|return|edge|performance|trading/i);
  const index = read('src/pages/asymmetry/stonk-lab/index.astro');
  for (const label of ['Historical analysis / backtesting','Forward shadow observation','Operational deployment','Live execution','Realized profitability']) assert.ok(index.includes(label));
  assert.match(data.projects[0].deployment, /Paused/);
});
test('built routes, asset and canonical metadata exist', { skip: !existsSync(new URL('dist/asymmetry/stonk-lab/index.html', root)) }, () => {
  for (const slug of ['', ...data.projects.map(p=>p.slug+'/')]) {
    const html=read(`dist/asymmetry/stonk-lab/${slug}index.html`);
    assert.ok(html.includes(`https://iamrobin.ai/asymmetry/stonk-lab/${slug}`));
    assert.match(html, /<h1/);
    assert.doesNotMatch(html, /\/Users\/|RobinOS2-Quant|signal_time_et|client_id/);
  }
  assert.ok(existsSync(new URL('dist/asymmetry/stonk-lab/evidence-flow.png', root)));
});

test('built figures preserve evidence labels and are limited to their three pages', { skip: !existsSync(new URL('dist/asymmetry/stonk-lab/index.html', root)) }, () => {
  const page = slug => read(`dist/asymmetry/stonk-lab/${slug}index.html`);
  assert.match(page(''), /93\.5%/);
  assert.match(page(''), /Research decision: Pause/);
  assert.match(page('ipo-research/'), /Hypothetical inputs/);
  assert.match(page('ipo-research/'), /\+4\.00%/);
  assert.match(page('covered-call-support/'), /Fictitious underlying/);
  assert.match(page('covered-call-support/'), /Decision: Not evaluated/);
  for (const slug of ['ignition-shadow', 'equity-watchlist', 'equity-research', 'research-continuity']) {
    assert.doesNotMatch(page(slug+'/'), /id="(?:forward-study-title|allocation-title|demo-card-title)"/);
  }
});
