# SEO and GEO for iamrobin.ai: executive summary

Updated 2026-11-30 HKT. Owner: Claude (strategy, measurement, review). Codex: website engineering and an independent second view. Robin: account steps that only a human can take.

## The goal

Make Robin Xie (谢玢) easy to find and easy to cite: in search engines (Google, Bing, Brave), in AI answer engines (ChatGPT, Perplexity, Gemini, Copilot), and for autonomous agents that read the web.

## What we found

1. **The site is already technically clean.** All 1,756 pages answered 200. None were noindex, no canonical was wrong, every page had one H1 and JSON-LD, AI crawlers were allowed, and llms.txt existed. Further technical polish would add little.
2. **The site barely shows up elsewhere.** Five fixed search probes (name, role, `site:`, and the two flagship questions) returned iamrobin.ai **0 times out of 5**. This shows the site was absent from one provider, not that it is unindexed everywhere. Search Console or Bing will confirm.
3. **The name is crowded.** "Robin Xie" and "谢玢" collide with a legal-tech company, the robin.ai domain, and several researchers with similar names. Search engines and AI systems need clear signals to tell these apart.
4. **Daily publishing created near-duplicate pages.** It left 388 duplicate descriptions, 10 duplicate titles and 8 pages with no language set.

AI answer engines mostly retrieve from ordinary search indexes, so a page that was never indexed cannot be cited. The plan follows that order: **get indexed → make the identity unambiguous → earn citations with flagship works.**

## What shipped (all merged, deployed and verified live on 2026-11-30)

| PR | What it does | Result |
|---|---|---|
| [#378](https://github.com/Robin84Bran/robin-web/pull/378) (Claude) | Adds the USTC alumni link and `mainEntityOfPage` to the Person schema, and a disambiguation section to llms.txt | One consistent identity across the site |
| [#379](https://github.com/Robin84Bran/robin-web/pull/379) (Codex) | Gives each daily edition its own description and title, and fixes the diary language tags | Duplicate descriptions 388 → **0**; duplicate titles 10 → **0**; pages without a language 8 → **0** |
| [#381](https://github.com/Robin84Bran/robin-web/pull/381) (Codex, revised after Claude's review) | Adds on-topic links to AIDC 101 and Swarm Lab in four languages, truthful sitemap dates, and flagship entries in llms.txt | Pages linking to AIDC 101: 3 → **66**. Swarm Lab: 25 → **50**. Truthful `lastmod` on **1,697** URLs |
| [#382](https://github.com/Robin84Bran/robin-web/pull/382) (Codex) | IndexNow key and an opt-in submission script ([runbook](INDEXNOW.md)) | **1,764** URLs accepted by IndexNow, plus 23 flagship URLs |

Off-site identity:
- **GitHub:** the profile now shows the name Robin Xie, a one-line bio and the website https://iamrobin.ai.
- **LinkedIn:** already linked to the site; no change needed.
- **Ghost:** dormant, so left out of `sameAs`.
- **Medium:** stays retired.

## How we measure

- **Leading indicators:**

  | Indicator | Baseline | Target |
  |---|---|---|
  | L1: probes returning iamrobin.ai | 0/5 | ≥2/5 by March 2027 |
  | L2: pages indexed in Bing and Google | unknown until the webmaster read | not set yet |
  | L3: duplicate descriptions | 388 | ≤10 (now **0**, met) |

- **Primary outcome:** unchanged from the September KPI contract: qualified opportunities.
- **Review cadence:** re-run the probes and the full crawl at each monthly review. Search engines take weeks to reprocess, so no outcome change is claimed yet.
- **After every verified release:** `node scripts/indexnow-submit.mjs --since <date> --submit --receipt <file>`.

## What still needs a human (about one hour in total)

1. **Bing Webmaster Tools** (5 minutes, free). Sign in at bing.com/webmasters with Google, then click Import next to Google Search Console. Bing also feeds ChatGPT search and Copilot, and this sign-in gives us the L2 baseline.
2. **Independent mentions** (optional, highest value). Podcasts, guest posts, talks and press that link to iamrobin.ai are the strongest identity signal, and they cannot be automated.
3. **Wikidata.** Only if independent published sources meet Wikidata's notability bar. Claude checks the evidence and drafts every statement first.

## Money

- **None is needed now.**
- Optional later, only once the free probes show a trend:
  - an AI-visibility tracker (about US$30–300/month);
  - a podcast or press-booking service, if qualified opportunities stay at zero after the flagship works mature.

## Next steps

- **Claude:** monthly probes and crawl, then a verdict.
- **Codex:** short, readable answers at the top of the AIDC 101 and Swarm Lab pages, so each flagship answers its question in the first paragraph.
- **Robin:** posts a question-led LinkedIn summary of each flagship, linking to the canonical page.
