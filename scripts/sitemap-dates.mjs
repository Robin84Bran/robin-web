import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// Reviewed 2026-11-30: the flagship navigation changed in this revision.
// Advance individual constants only after a meaningful reviewed page change.
export const staticLastmod = {
  '/intelligence/': '2026-11-30',
  '/intelligence/aidc101/': '2026-11-30',
  '/intelligence/swarm-lab/': '2026-11-30',
};

function truthfulDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T[^\s]+)?$/.test(value)) return undefined;
  const parsed = new Date(value);
  if (!Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== value.slice(0, 10)) return undefined;
  return value;
}

// Article/BlogPosting dates are already rendered from collection updated/date
// (or the action-flow source's updated/date). Reuse that single source of truth.
// Require the schema URL to match: never borrow a referenced article's date.
export function articleLastmod(html, url) {
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const parsed = JSON.parse(match[1]);
    const nodes = Array.isArray(parsed) ? parsed : [parsed, ...(parsed['@graph'] ?? [])];
    for (const node of nodes) {
      if (['Article', 'BlogPosting'].includes(node['@type']) && node.url === url) {
        return truthfulDate(node.dateModified) ?? truthfulDate(node.datePublished);
      }
    }
  }
  return undefined;
}

export default function sitemapDates() {
  let outputDir;
  return {
    integration: { name: 'truthful-sitemap-dates', hooks: {
      'astro:build:done': ({ dir }) => { outputDir = fileURLToPath(dir); },
    } },
    serialize(item) {
      const path = new URL(item.url).pathname;
      let lastmod = staticLastmod[path];
      if (!lastmod && outputDir) {
        const file = join(outputDir, decodeURIComponent(path), 'index.html');
        if (existsSync(file)) lastmod = articleLastmod(readFileSync(file, 'utf8'), item.url);
      }
      return lastmod ? { ...item, lastmod } : item;
    },
  };
}
