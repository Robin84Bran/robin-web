import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'parse5';

const data = JSON.parse(readFileSync(new URL('../../src/data/model-olympics.json', import.meta.url)));
const document = parse(readFileSync(new URL('../../dist/asymmetry/model-olympics/index.html', import.meta.url), 'utf8'));
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const text = (node) => node.value ?? (node.childNodes ?? []).map(text).join('');
const find = (node, predicate) => [
  ...(predicate(node) ? [node] : []),
  ...(node.childNodes ?? []).flatMap((child) => find(child, predicate)),
];

test('rendered score chart preserves calendar spacing and breaks lines across unscored rounds', () => {
  const labels = find(document, (node) => attr(node, 'class') === 'olympics__x-label');
  const numbered = labels.filter((node) => /^W\d+$/.test(text(node)));
  const last = Math.max(...data.team_nav_series.flatMap((row) => row.points)
    .map((point) => Number(point.week_id.replace(/^W/, '')) || 0));
  assert.equal(numbered.length, last, 'Every calendar round retains an axis slot');
  for (let i = 0; i < numbered.length; i++) {
    assert.equal(text(numbered[i]), `W${String(i + 1).padStart(3, '0')}`);
  }
  const step = labels.length > 1 ? Number(attr(labels[1], 'x')) - Number(attr(labels[0], 'x')) : 0;
  const position = new Map(labels.map((node) => [text(node), Number(attr(node, 'x'))]));
  const groups = find(document, (node) => attr(node, 'data-chart-series') !== undefined);
  assert.equal(groups.length, data.team_nav_series.length);
  for (const row of data.team_nav_series) {
    const group = groups.find((node) => attr(node, 'data-chart-series') === row.seat);
    const path = find(group, (node) => node.tagName === 'path')[0];
    const commands = [...attr(path, 'd').matchAll(/([ML])([\d.]+),([\d.]+)/g)];
    const confirmed = row.points.filter((point) => point.evidence_status === 'CONFIRMED' && point.median_nav_usdc != null);
    assert.equal(commands.length, confirmed.length, 'Only verified source scores are drawn');
    assert.equal(find(group, (node) => node.tagName === 'circle').length, confirmed.length);
    let previous = null;
    for (let i = 0; i < row.points.length; i++) {
      const point = row.points[i];
      if (point.evidence_status !== 'CONFIRMED' || point.median_nav_usdc == null) {
        previous = null;
        continue;
      }
      const command = commands.shift();
      const x = position.get(point.week_id);
      assert.ok(Math.abs(Number(command[2]) - x) < 0.06);
      const adjacent = previous !== null && Math.abs(x - previous - step) < 0.001;
      assert.equal(command[1], adjacent ? 'L' : 'M', `${row.seat} ${point.week_id} must respect score gaps`);
      previous = x;
    }
  }
  // Recovery regression: these empty rounds must not be compressed or joined.
  if (position.has('W012')) {
    assert.ok(Math.abs(position.get('W012') - position.get('W009') - 3 * step) < 0.001);
  }
});
