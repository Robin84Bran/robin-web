import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../public/_worker.js';

const body = '<html><body>Play</body></html>';
const env = { ASSETS: { fetch: async () => new Response(body, {
  headers: { 'Content-Type': 'text/html', 'Cache-Control': 'public, max-age=0' },
}) } };
test('arcade pages opt out of automatic analytics without rewriting HTML', async () => {
  for (const path of ['/meaning/Bran_lab/', '/meaning/Bran_lab/SuperRun/', '/meaning/Bran_lab/StarboundMath/', '/meaning/Bran_lab/basecamp-steal-an-egg-adventure/']) {
    const response = await worker.fetch(new Request('https://iamrobin.ai' + path), env);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), body);
    assert.match(response.headers.get('Cache-Control'), /\bno-transform\b/);
    assert.match(response.headers.get('Cache-Control'), /\bmax-age=0\b/);
    assert.match(response.headers.get('Content-Security-Policy'), /default-src 'self'/);
    assert.doesNotMatch(response.headers.get('Content-Security-Policy'), /static\.cloudflareinsights\.com/);
  }
  const response = await worker.fetch(new Request('https://iamrobin.ai/meaning/'), env);
  assert.equal(await response.text(), body);
  assert.equal(response.headers.get('Cache-Control'), 'public, max-age=0');
  assert.match(response.headers.get('Content-Security-Policy'), /static\.cloudflareinsights\.com/);
});

test('arcade casing aliases preserve game paths and query parameters', async () => {
  for (const spelling of ['bran_lab','Bran_lab','Bran_Lab']) {
    for (const tail of ['', '/', '/StarboundMath/?grade=4', '/basecamp-steal-an-egg-adventure/?mission=1', '/shared/arcade.css?v=2']) {
      const url = new URL('https://iamrobin.ai/meaning/' + spelling + tail);
      const expected = new URL(url);
      expected.pathname = expected.pathname.replace('/'+spelling, '/Bran_lab');
      if (tail === '') expected.pathname += '/';
      const response = await worker.fetch(new Request(url), env);
      if (url.href === expected.href) assert.equal(response.status, 200);
      else { assert.equal(response.status, 301); assert.equal(response.headers.get('Location'),expected.href); }
    }
  }
  const unrelated = await worker.fetch(new Request('https://iamrobin.ai/meaning/bran_laboratory/'), env);
  assert.equal(unrelated.status, 200);
});

test('short egg address opens the existing camp and keeps the query', async () => {
  for (const path of ['/egg', '/egg/', '/EGG', '/Egg/']) {
    const response = await worker.fetch(new Request('https://iamrobin.ai' + path + '?mission=1'), env);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('Location'), 'https://iamrobin.ai/meaning/Bran_lab/basecamp-steal-an-egg-adventure/?mission=1');
  }
  for (const path of ['/eggplant', '/egg/other']) {
    const response = await worker.fetch(new Request('https://iamrobin.ai' + path), env);
    assert.equal(response.headers.get('Location'), null);
  }
});
