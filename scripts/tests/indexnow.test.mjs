import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import worker from '../../public/_worker.js';
import { key, keyLocation, parseSitemap, parseOptions, selectUrls, run } from '../indexnow-submit.mjs';

const fixture = readFileSync(new URL('./fixtures/indexnow-sitemap.xml', import.meta.url), 'utf8');
const {entries} = parseSitemap(fixture);
const index = '<sitemapindex><sitemap><loc>https://iamrobin.ai/sitemap-0.xml</loc></sitemap></sitemapindex>';

test('since selects inclusive UTC boundary, decodes XML, deduplicates, filters host and missing/invalid dates', () => {
  assert.deepEqual(selectUrls(entries, {since: '2026-11-30'}), [
    'https://iamrobin.ai/boundary/', 'https://iamrobin.ai/new/?a=1&b=2',
  ]);
  assert.equal(selectUrls(entries, {all: true}).length, 6);
  assert.deepEqual(selectUrls(entries, {urls: ['https://iamrobin.ai/deleted/', 'https://evil.example/',
    'https://iamrobin.ai/deleted/#fragment', 'https://iamrobin.ai:444/wrong-port/']}), ['https://iamrobin.ai/deleted/']);
  assert.throws(() => selectUrls(entries), /Provide/);
  assert.throws(() => parseSitemap('<html>not a sitemap</html>'), /Expected/);
  assert.throws(() => parseSitemap('<urlset><url><lastmod>2026-11-30</lastmod></url></urlset>'), /missing loc/);
  assert.equal(parseSitemap(index).index, true);
});

test('CLI defaults to dry-run, validates dates, requires explicit mode and receipt for submission', () => {
  assert.equal(parseOptions(['--all']).submit, false);
  assert.deepEqual(parseOptions(['--urls', 'https://iamrobin.ai/a/,https://iamrobin.ai/b/', 'https://iamrobin.ai/c/']).urls,
    ['https://iamrobin.ai/a/', 'https://iamrobin.ai/b/', 'https://iamrobin.ai/c/']);
  for (const args of [[], ['--since', '2026-02-30'], ['--since'], ['--urls'], ['--all', '--since', '2026-11-30'],
    ['--all', '--submit'], ['--all', '--submit', '--dry-run'], ['--bogus']]) assert.throws(() => parseOptions(args));
});

function fakeFetch({statuses = [202], badKey = false, sitemap = fixture} = {}) {
  const posts = [];
  const gets = [];
  return {posts, gets, fetcher: async (url, init) => {
    if (init?.method === 'POST') {
      assert.equal(url, 'https://api.indexnow.org/indexnow');
      posts.push(JSON.parse(init.body));
      return new Response(null, {status: statuses[Math.min(posts.length - 1, statuses.length - 1)]});
    }
    gets.push(url);
    if (url === keyLocation) return new Response(badKey ? 'missing' : key, {status: badKey ? 404 : 200, headers: {'Content-Type': 'text/plain'}});
    if (url === 'https://iamrobin.ai/sitemap-index.xml') return new Response(index);
    assert.equal(url, 'https://iamrobin.ai/sitemap-0.xml');
    return new Response(sitemap);
  }};
}
const quiet = {log() {}};

async function withReceipt(callback) {
  const dir = await mkdtemp(join(tmpdir(), 'indexnow-test-'));
  try { await callback(join(dir, 'receipt.json')); }
  finally { await rm(dir, {recursive: true, force: true}); }
}

test('dry-run traverses index and child but never POSTs; missing live key is clearly recorded', async () => {
  const mock = fakeFetch({badKey: true});
  const result = await run({since: '2026-11-30'}, {...mock, ...quiet});
  assert.equal(result.count, 2);
  assert.equal(result.status, 'DRY_RUN');
  assert.match(result.warning, /submission would abort/);
  assert.equal(mock.posts.length, 0);
  assert.equal(mock.gets.length, 3);
});

test('submission aborts before reading sitemap or POSTing if live key is missing', async () => withReceipt(async receipt => {
  const mock = fakeFetch({badKey: true});
  await assert.rejects(run({all: true, submit: true, receipt}, {...mock, ...quiet}), /HTTP 404/);
  assert.equal(mock.gets.length, 1);
  assert.equal(mock.posts.length, 0);
  const saved = JSON.parse(await readFile(receipt, 'utf8'));
  assert.equal(saved.count, null);
  assert.equal(saved.status, 'UNKNOWN');
}));

test('batching caps at 10,000 and accepts 200/202; receipt records exact range and statuses', async () => withReceipt(async receipt => {
  const urls = Array.from({length: 10001}, (_, i) => `https://iamrobin.ai/item/${i}/`);
  const mock = fakeFetch({statuses: [200, 202]});
  const result = await run({urls, submit: true, receipt}, {...mock, ...quiet});
  assert.deepEqual(mock.posts.map(post => post.urlList.length), [10000, 1]);
  for (const post of mock.posts) {
    assert.equal(post.host, 'iamrobin.ai');
    assert.equal(post.key, key);
    assert.equal(post.keyLocation, keyLocation);
  }
  assert.equal(result.status, 'ACCEPTED');
  const saved = JSON.parse(await readFile(receipt, 'utf8'));
  assert.equal(saved.count, 10001);
  assert.equal(saved.firstUrl, [...urls].sort()[0]);
  assert.equal(saved.lastUrl, [...urls].sort().at(-1));
  assert.deepEqual(saved.batches.map(batch => batch.status), [200, 202]);
}));

test('429 and 5xx retry at most twice with backoff; 4xx never retries; failures retain receipt', async () => {
  for (const statuses of [[429, 503, 202], [503, 503, 503], [422]]) {
    await withReceipt(async receipt => {
      const mock = fakeFetch({statuses});
      const delays = [];
      const pending = run({all: true, submit: true, receipt}, {...mock, ...quiet, sleep: async ms => delays.push(ms)});
      if (statuses.at(-1) === 202) assert.equal((await pending).status, 'ACCEPTED');
      else await assert.rejects(pending, /rejected batch/);
      assert.equal(mock.posts.length, statuses.length);
      assert.deepEqual(delays, statuses.length === 3 ? [1000, 2000] : []);
      assert.deepEqual(JSON.parse(await readFile(receipt, 'utf8')).batches[0].attempts, statuses);
    });
  }
});

test('an existing receipt blocks all network work before submission', async () => withReceipt(async receipt => {
  await writeFile(receipt, 'preserve');
  const mock = fakeFetch();
  await assert.rejects(run({all: true, submit: true, receipt}, {...mock, ...quiet}), /EEXIST/);
  assert.equal(mock.posts.length, 0);
  assert.equal(mock.gets.length, 0);
  assert.equal(await readFile(receipt, 'utf8'), 'preserve');
}));

test('Worker serves the actual public key as text/plain with 200; missing files remain 404', async () => {
  const body = readFileSync(new URL(`../../public/${key}.txt`, import.meta.url), 'utf8');
  assert.match(key, /^[a-f0-9]{32}$/);
  assert.equal(body, key);
  for (const method of ['GET', 'HEAD']) {
    const response = await worker.fetch(new Request(keyLocation, {method}), {
      ASSETS: {fetch: async () => new Response(method === 'HEAD' ? null : body)},
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^text\/plain/);
    assert.equal(await response.text(), method === 'HEAD' ? '' : key);
  }
  const missing = await worker.fetch(new Request(keyLocation), {
    ASSETS: {fetch: async () => new Response('missing', {status: 404, headers: {'Content-Type': 'text/plain'}})},
  });
  assert.equal(missing.status, 404);
});
