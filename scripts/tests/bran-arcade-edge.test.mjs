import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../public/_worker.js';

const body = '<html><body>Play</body></html>';
const env = { ASSETS: { fetch: async () => new Response(body, {
  headers: { 'Content-Type': 'text/html', 'Cache-Control': 'public, max-age=0' },
}) } };
test('arcade pages opt out of automatic analytics without rewriting HTML', async () => {
  for (const path of ['/meaning/Bran_lab/', '/meaning/Bran_lab/SuperRun/', '/meaning/Bran_lab/StarboundMath/', '/meaning/Bran_lab/basecamp-steal-an-egg-adventure/', '/meaning/Bran_lab/tycoon-titans/']) {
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
    for (const tail of ['', '/', '/StarboundMath/?grade=4', '/basecamp-steal-an-egg-adventure/?mission=1', '/tycoon-titans/?city=1', '/shared/arcade.css?v=2']) {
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

test('the short tycoon address keeps the query and leaves neighbouring paths alone', async () => {
  for (const path of ['/tycoon', '/tycoon/', '/TYCOON', '/Tycoon/']) {
    const response = await worker.fetch(new Request('https://iamrobin.ai' + path + '?city=1'), env);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('Location'), 'https://iamrobin.ai/meaning/Bran_lab/tycoon-titans/?city=1');
  }
  for (const path of ['/tycoons', '/tycoon/other']) {
    const response = await worker.fetch(new Request('https://iamrobin.ai' + path), env);
    assert.equal(response.headers.get('Location'), null);
  }
});

test('only Tycoon Titans HTML and its revalidation allow the three market data origins', async () => {
  const policy = async (path, assets = env) => {
    const response = await worker.fetch(new Request('https://iamrobin.ai' + path), assets);
    return response.headers.get('Content-Security-Policy');
  };
  const game = '/meaning/Bran_lab/tycoon-titans/';
  const arcade = await policy('/meaning/Bran_lab/');
  const marketOrigins = /ecb\.europa\.eu|getmarkethistory\.com|tigzig\.com/;
  assert.doesNotMatch(arcade, marketOrigins);
  const expected = arcade.replace("connect-src 'self'", "connect-src 'self' https://data-api.ecb.europa.eu https://getmarkethistory.com https://yfin-h.tigzig.com");
  for (const path of [game, game + 'index.html', game + '?city=1']) {
    assert.equal(await policy(path), expected);
  }
  for (const path of [game + 'other/', '/meaning/Bran_lab/basecamp-steal-an-egg-adventure/']) {
    assert.equal(await policy(path), arcade);
  }
  for (const headers of [{}, {'Content-Type':'text/html'}]) {
    const cached = { ASSETS: { fetch: async () => new Response(null, {status: 304, headers}) } };
    assert.equal(await policy(game, cached), expected);
    assert.equal(await policy(game + 'index.html', cached), expected);
    assert.equal(await policy(game + '?city=1', cached), expected);
    assert.doesNotMatch(await policy('/meaning/Bran_lab/', cached), marketOrigins);
    assert.doesNotMatch(await policy(game + 'app.js', cached), marketOrigins);
  }
  const json = { ASSETS: { fetch: async () => Response.json({}) } };
  assert.doesNotMatch(await policy(game, json), marketOrigins);
  const missing = { ASSETS: { fetch: async () => new Response(body, {status: 404, headers: {'Content-Type': 'text/html'}}) } };
  assert.equal(await policy(game, missing), arcade);
  assert.doesNotMatch(await policy('/meaning/'), marketOrigins);
  assert.doesNotMatch(await policy('/tycoon'), marketOrigins);
});
