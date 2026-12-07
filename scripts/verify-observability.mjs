#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import handler from '../public/_worker.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const worker = read('public/_worker.js');
const headers = read('public/_headers');
const wrangler = read('wrangler.jsonc');

const beaconHost = 'https://static.cloudflareinsights.com';
for (const source of [worker, headers]) {
  assert.ok(source.includes(beaconHost), 'CSP must allow the automatically injected script');
  assert.doesNotMatch(source, /data-cf-beacon|https:\/\/cloudflareinsights\.com\b/);
}

const body = '<!doctype html><html><body>Fixture</body></html>';
const env = { ASSETS: { fetch: async () => new Response(body, {
  headers: { 'Content-Type': 'text/html', 'Cache-Control': 'public, max-age=0' },
}) } };
for (const [pathname, isArcade] of [['/', false], ['/asymmetry/bitfire-bitcoin-overlay-lab/', false],
  ['/meaning/Bran_lab/', true], ['/meaning/Bran_lab/basecamp-steal-an-egg-adventure/', true]]) {
  const response = await handler.fetch(new Request(`https://iamrobin.ai${pathname}`), env);
  const csp = response.headers.get('Content-Security-Policy');
  const directives = response.headers.get('Cache-Control').split(',').map(value => value.trim());
  assert.equal(await response.text(), body, pathname);
  assert.ok(directives.includes('max-age=0'), pathname);
  assert.equal(directives.includes('no-transform'), isArcade, pathname);
  assert.equal(csp.includes(beaconHost), !isArcade, pathname);
  assert.match(csp, /connect-src 'self'(?:\s|;)/, pathname);
}

if (!/"invocation_logs"\s*:\s*false/.test(wrangler)) {
  throw new Error('Per-request Worker invocation logs must remain disabled.');
}

const forbiddenVisitorIdentifiers = [
  /console\.(?:log|info|debug)\s*\(/,
  /request\.headers\.get\(['"](?:cookie|cf-connecting-ip|x-forwarded-for|user-agent)['"]\)/i,
  /visitor[_-]?id/i,
];

for (const pattern of forbiddenVisitorIdentifiers) {
  if (pattern.test(worker)) throw new Error(`Visitor-identifying telemetry is forbidden: ${pattern}`);
}

process.stdout.write('Observability contract verified: aggregate Web Analytics, aggregate AI Crawl Control, no request-level visitor logging.\n');
