import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flagshipLinks, flagshipHeadlines, flagshipLabels } from '../../src/lib/flagshipLinks.ts';
import { articleLastmod } from '../sitemap-dates.mjs';

const url = 'https://iamrobin.ai/ouroboros/202611/20261130/';
const html = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
test('specific topics produce contextual links; generic AI and unrelated subjects do not', () => {
  for (const text of ['data-center power', '数据中心', 'データセンター']) assert.equal(flagshipLinks([text])[0].path, '/intelligence/aidc101/');
  for (const text of ['multi-agent systems', 'swarm', '多智能体', 'マルチエージェント']) assert.equal(flagshipLinks([text])[0].path, '/intelligence/swarm-lab/');
  for (const text of ['AI', 'Intelligence', 'stablecoin', 'single agent', 'transformer model', 'AI infrastructure', 'AI基础设施', 'AIインフラ']) assert.deepEqual(flagshipLinks([text]), []);
  assert.equal(flagshipLinks(['data center', 'multi-agent']).length, 2);
  assert.deepEqual(flagshipLinks(['GPU', 'cluster']), []);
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

test('series tags, keywords, category labels and body prose cannot supply headline matches', () => {
  const headlines = flagshipHeadlines('Daily Briefing', '## 1. AI Infrastructure | GLM image coding\nData center prose does not qualify.\n## 2. Models | A new model');
  assert.deepEqual(flagshipLinks(headlines), []);
  assert.deepEqual(headlines, ['Daily Briefing', 'GLM image coding', 'A new model']);
  assert.equal(flagshipLinks(flagshipHeadlines('Daily Briefing', '## 1. Hardware | Data-center power delays'))[0].path, '/intelligence/aidc101/');
});
test('all four languages have authored headings and both contextual labels', () => {
  for (const language of ['en', 'zh-Hans', 'zh-Hant', 'ja']) {
    const links = flagshipLinks(['data center', 'multi-agent'], language);
    assert.equal(links[0].label, flagshipLabels[language].aidc);
    assert.equal(links[1].label, flagshipLabels[language].swarm);
    assert.ok(flagshipLabels[language].heading);
    if (language !== 'en') assert.notEqual(links[0].label, flagshipLabels.en.aidc);
  }
});
