import { mkdir, open } from 'node:fs/promises';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

export const origin = 'https://iamrobin.ai';
export const key = '0bd272f50163c57bd649d683f0462f5d'; // Public ownership token, intentionally committed.
export const keyLocation = `${origin}/${key}.txt`;
const endpoint = 'https://api.indexnow.org/indexnow';

function decodeXml(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, entity) => {
    if (entity.startsWith('#')) return String.fromCodePoint(parseInt(entity.slice(entity[1] === 'x' ? 2 : 1), entity[1] === 'x' ? 16 : 10));
    return {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"}[entity];
  });
}

function tag(block, name) {
  const value = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1]?.trim();
  return value ? decodeXml(value.replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')) : null;
}

export function parseSitemap(xml) {
  xml = xml.replace(/<!--[\s\S]*?-->/g, '');
  const index = /<sitemapindex(?:\s|>)/.test(xml);
  if (!index && !/<urlset(?:\s|>)/.test(xml)) throw new Error('Expected sitemapindex or urlset XML');
  const name = index ? 'sitemap' : 'url';
  const blocks = [...xml.matchAll(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'g'))];
  const entries = blocks.map(([, block]) => ({loc: tag(block, 'loc'), lastmod: tag(block, 'lastmod')}));
  if (entries.some(entry => !entry.loc)) throw new Error('Sitemap entry missing loc');
  return {index, entries};
}

export function canonicalUrl(value) {
  try {
    const url = new URL(value);
    if (url.origin !== origin || url.username || url.password) return null;
    url.hash = '';
    return url.href;
  } catch { return null; }
}

export function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value ?? '') &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export function selectUrls(entries, {since, all = false, urls} = {}) {
  if (!all && !urls && !validDate(since)) throw new Error('Provide --since YYYY-MM-DD, --urls, or --all');
  const candidates = urls ?? entries.filter(entry => all ||
    (entry.lastmod && validDate(entry.lastmod.slice(0, 10)) &&
      Number.isFinite(Date.parse(entry.lastmod)) && Date.parse(entry.lastmod) >= Date.parse(since)))
    .map(entry => entry.loc);
  return [...new Set(candidates.map(canonicalUrl).filter(Boolean))].sort();
}

export function parseOptions(args) {
  const options = {submit: false};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--submit') options.submit = true;
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--all') options.all = true;
    else if (arg === '--urls') {
      options.urls ??= [];
      while (args[i + 1] && !args[i + 1].startsWith('--')) options.urls.push(...args[++i].split(/[\s,]+/).filter(Boolean));
      if (!options.urls.length) throw new Error('--urls requires at least one URL');
    } else if (arg === '--since' || arg === '--receipt') {
      if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`${arg} requires a value`);
      options[arg.slice(2)] = args[++i];
    } else throw new Error(`Unknown option: ${arg}`);
  }
  if (options.submit && options.dryRun) throw new Error('--submit and --dry-run are mutually exclusive');
  if ([!!options.since, !!options.all, !!options.urls].filter(Boolean).length !== 1) throw new Error('Choose exactly one of --since YYYY-MM-DD, --urls, --all');
  if (options.since && !validDate(options.since)) throw new Error('Invalid --since date');
  if (options.submit && !options.receipt) throw new Error('--submit requires --receipt PATH');
  return options;
}

async function get(url, fetcher) {
  const response = await fetcher(url, {redirect: 'error', signal: AbortSignal.timeout(30000)});
  if (response.status !== 200) throw new Error(`${url}: HTTP ${response.status}`);
  return response;
}

export async function readLiveSitemap(fetcher = fetch) {
  const pending = [`${origin}/sitemap-index.xml`];
  const seen = new Set();
  const entries = [];
  while (pending.length) {
    const url = pending.shift();
    if (seen.has(url)) continue;
    if (seen.size >= 1000) throw new Error('Sitemap traversal exceeded 1,000 files');
    seen.add(url);
    const sitemap = parseSitemap(await (await get(url, fetcher)).text());
    if (sitemap.index) {
      for (const entry of sitemap.entries) {
        const child = canonicalUrl(entry.loc);
        if (!child) throw new Error(`Noncanonical child sitemap: ${entry.loc}`);
        pending.push(child);
      }
    } else entries.push(...sitemap.entries);
  }
  return entries;
}

export async function run(options, {fetcher = fetch, sleep = ms => new Promise(resolve => setTimeout(resolve, ms)), log = console.log} = {}) {
  let receiptFile;
  if (options.receipt) {
    await mkdir(dirname(options.receipt), {recursive: true});
    receiptFile = await open(options.receipt, 'wx');
  }
  const receipt = {time: new Date().toISOString(), mode: options.submit ? 'submit' : 'dry-run',
    host: 'iamrobin.ai', keyLocation, count: null, status: 'UNKNOWN', firstUrl: null, lastUrl: null, batches: []};
  try {
    try {
      const response = await get(keyLocation, fetcher);
      if (!/^text\/plain(?:;|$)/i.test(response.headers.get('content-type') ?? '') || await response.text() !== key) {
        throw new Error('Live key must be text/plain and contain exactly the public key');
      }
      receipt.keyVerified = true;
      log('Key file: HTTP 200, verified');
    } catch (error) {
      receipt.keyVerified = false;
      if (options.submit) throw error;
      receipt.warning = `DRY RUN ONLY: live key verification failed; submission would abort: ${error.message}`;
      log(`WARNING: ${receipt.warning}`);
    }
    const entries = await readLiveSitemap(fetcher);
    const urls = selectUrls(entries, options);
    Object.assign(receipt, {count: urls.length, firstUrl: urls[0] ?? null, lastUrl: urls.at(-1) ?? null});
    log(`${receipt.mode}: ${urls.length} canonical URLs selected`);
    if (!options.submit) { receipt.status = 'DRY_RUN'; return receipt; }
    receipt.status = urls.length ? 'UNKNOWN' : 'NO_URLS';
    for (let offset = 0; offset < urls.length; offset += 10000) {
      const urlList = urls.slice(offset, offset + 10000);
      const batch = {count: urlList.length, status: null, firstUrl: urlList[0], lastUrl: urlList.at(-1), attempts: []};
      receipt.batches.push(batch);
      for (let attempt = 0; attempt < 3; attempt++) {
        const response = await fetcher(endpoint, {method: 'POST', redirect: 'error',
          headers: {'Content-Type': 'application/json; charset=utf-8'},
          body: JSON.stringify({host: 'iamrobin.ai', key, keyLocation, urlList}), signal: AbortSignal.timeout(30000)});
        batch.status = response.status;
        batch.attempts.push(response.status);
        log(`Batch ${receipt.batches.length}: HTTP ${response.status} (${urlList.length} URLs)`);
        await response.body?.cancel();
        if (response.status === 200 || response.status === 202) break;
        if (attempt < 2 && (response.status === 429 || response.status >= 500)) {
          await sleep(1000 * 2 ** attempt);
        } else throw new Error(`IndexNow rejected batch: HTTP ${response.status}`);
      }
    }
    if (urls.length) receipt.status = 'ACCEPTED';
    return receipt;
  } catch (error) {
    receipt.error = error.message;
    throw error;
  } finally {
    if (receiptFile) {
      try { await receiptFile.writeFile(JSON.stringify(receipt, null, 2) + '\n'); }
      finally { await receiptFile.close(); }
      log(`Receipt: ${options.receipt} (notification evidence, not indexing evidence)`);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { await run(parseOptions(process.argv.slice(2))); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
