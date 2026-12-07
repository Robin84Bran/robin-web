import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const body = value => value.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim();
const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const source = read('src/content/action-item/20261204/article.md');
const urls = value => [...new Set([...value.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(x => x[1]))].sort();

test('the owner-approved Teddy English prose remains verbatim', () => {
  assert.equal(createHash('sha256').update(body(source)).digest('hex'), '07f022a498a4eb4eb7ec5a410b9fd28c4d8d7cf18a65d4792fea9d61d8ca6239');
});

test('all four complete editions keep the sections, tables and original source set', () => {
  for (const language of ['article', 'zh-hans', 'zh-hant', 'ja']) {
    const text = read(`src/content/action-item/20261204/${language}.md`);
    assert.equal((body(text).match(/^## /gm) ?? []).length, 10, language);
    assert.equal((body(text).match(/^\| ---/gm) ?? []).length, 4, language);
    assert.deepEqual(urls(text), urls(source), language);
    if (language !== 'article') assert.ok(text.includes('translationReview: PASS'));
  }
});

test('the visual companion ships in all four editions with honest observation labels', () => {
  for (const language of ['', 'zh-hans/', 'zh-hant/', 'ja/']) {
    const html = read(`dist/ouroboros/202612/20261204/action_item/${language}index.html`);
    assert.equal((html.match(/id="gamestop-explorer"/g) ?? []).length, 1);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
    for (const fragment of ['data-cover-input', 'data-gross-profit', '$19.95', '$31.40', '$347.51', '$483.00', 'hero-teddy.webp']) assert.ok(html.includes(fragment), language + fragment);
    assert.ok(html.indexOf('id="gamestop-explorer"') > html.indexOf('class="publication-body"'), 'Companion stays outside the manuscript');
  }
  const unrelated = read('dist/ouroboros/202612/20261205/action_item/index.html');
  assert.ok(!unrelated.includes('id="gamestop-explorer"'), 'Other approved articles do not gain GameStop widgets');
});
