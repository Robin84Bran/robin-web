import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flagshipLinks } from '../../src/lib/flagshipLinks.ts';
import { articleLastmod } from '../sitemap-dates.mjs';

const url = 'https://iamrobin.ai/ouroboros/202611/20261130/';
const html = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
test('specific topics produce contextual links; generic AI and unrelated subjects do not', () => {
  for (const text of ['AI infrastructure', 'data-center power', '数据中心', 'データセンター']) assert.equal(flagshipLinks([text])[0].path, '/intelligence/aidc101/');
  for (const text of ['multi-agent systems', 'swarm', '多智能体', 'マルチエージェント']) assert.equal(flagshipLinks([text])[0].path, '/intelligence/swarm-lab/');
  for (const text of ['AI', 'Intelligence', 'stablecoin', 'single agent', 'transformer model']) assert.deepEqual(flagshipLinks([text]), []);
  assert.equal(flagshipLinks(['AI infrastructure', 'multi-agent']).length, 2);
});
test('sitemap dates preserve authored updates, fallback to publication, and omit missing/invalid evidence', () => {
  const article = { '@type': 'Article', url, datePublished: '2026-11-29', dateModified: '2026-11-30' };
  assert.equal(articleLastmod(html([article]), url), '2026-11-30');
  assert.equal(articleLastmod(html({ ...article, dateModified: undefined }), url), '2026-11-29');
  assert.equal(articleLastmod(html({ ...article, dateModified: '2026-02-30' }), url), '2026-11-29');
  assert.equal(articleLastmod(html(article), url + 'other/'), undefined);
  assert.equal(articleLastmod(html({ '@type': 'CollectionPage', url }), url), undefined);
  assert.equal(articleLastmod('', url), undefined);
});
