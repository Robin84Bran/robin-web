import { visiblePreyRoutes } from './src/data/visible-prey/copy.mjs';
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { sites } from '@openai/sites-vite-plugin';
import languagePages from './scripts/language-pages.mjs';
import sitemapDates from './scripts/sitemap-dates.mjs';
import supplyChainArchivePages from './scripts/supply-chain-archive-pages.mjs';
const dates = sitemapDates();

const isSitesBuild = process.env.SITES_BUILD === '1';
const modelOlympics = JSON.parse(readFileSync(new URL('./src/data/model-olympics.json', import.meta.url), 'utf8'));
const modelOlympicsPublic = ['PUBLIC_RELEASE_READY', 'PUBLISHED'].includes(modelOlympics.publication_status);

export default defineConfig({
  site: 'https://iamrobin.ai',
  output: 'static',
  integrations: [
    languagePages(),
    supplyChainArchivePages(),
    dates.integration,
    sitemap({
      serialize: dates.serialize,
      customPages: ["https://iamrobin.ai/asymmetry/black-friday-selloff/", "https://iamrobin.ai/intelligence/supply-chain-map/", "https://iamrobin.ai/meaning/Bran_lab/", "https://iamrobin.ai/meaning/Bran_lab/SuperRun/", "https://iamrobin.ai/meaning/Bran_lab/GeoDash/", "https://iamrobin.ai/meaning/Bran_lab/PacMan/", "https://iamrobin.ai/meaning/Bran_lab/BlockLab/", "https://iamrobin.ai/meaning/Bran_lab/WonderTrail/", "https://iamrobin.ai/meaning/Bran_lab/KartLab/", "https://iamrobin.ai/meaning/Bran_lab/CloudMunch/", "https://iamrobin.ai/meaning/Bran_lab/BounceTrials/", "https://iamrobin.ai/meaning/Bran_lab/StarboundMath/", "https://iamrobin.ai/meaning/Bran_lab/basecamp-steal-an-egg-adventure/", "https://iamrobin.ai/meaning/Bran_lab/tycoon-titans/"],
      filter: (page) => {
        const path = new URL(page).pathname;
        return [
          '/workflow/',
          '/research/constitutional-history/',
          '/research/frontier-replication/',
          '/research/checkpoint-or-restart/',
          '/research/your-queue-or-mine/',
          '/research/innocent-confession/',
          '/research/council/',
          '/research/kid-edition/',
          '/intelligence/council/autonomous-engineering/',
          '/intelligence/council/million-good-questions/',
          '/intelligence/council/customer-sends-agent/',
          '/intelligence/council/interruptible-worlds/',
          '/intelligence/council/expertise-in-a-folder/',
          '/intelligence/council/assistant-goes-first/',
          '/intelligence/council/brief-becomes-device/',
          '/intelligence/council/what-the-summary-left-out/',
          '/intelligence/council/four-empty-chairs/',
          '/research/', '/research/honestagent/', '/research/work-or-proof/', '/research/signal-or-silence/', '/research/receipt-gap/', '/research/three-rules-one-lunch/', '/research/bridge-or-bus/', '/research/useful-core/', '/research/portable-self/', '/research/one-door-many-hands/',
          '/asymmetry/btc-cycle-hypothesis/', '/asymmetry/btc-cycle-hypothesis/geometry-of-fear/', '/asymmetry/btc-cycle-hypothesis/symmetry-of-time/', '/asymmetry/quant_lab/', '/asymmetry/flash-crash-lab/', '/asymmetry/flash-crash-lab/the-alligator/',
          ...visiblePreyRoutes,
          '/asymmetry/bitfire-bitcoin-overlay-lab/',
          '/', '/about/', '/identity/', '/network/', '/asymmetry/btc_probability_atlas/', '/resonance/eval/ai_berkshire/', '/intelligence/three-rule-swarm/', '/intelligence/one-door/', '/intelligence/receipt-gap/', '/intelligence/portable-self/', '/intelligence/signal-or-silence/', '/intelligence/useful-core/', '/intelligence/bridge-or-bus/', '/intelligence/work-or-proof/', '/intelligence/checkpoint-or-restart/', '/intelligence/your-queue-or-mine/', '/intelligence/one-strong-clue-or-many/', '/intelligence/work-or-mend/', '/intelligence/show-or-finish/', '/intelligence/last-check/', '/intelligence/chance-to-object/',
          '/zh-hans/', '/zh-hans/about/', '/zh-hans/network/',
          '/zh-hant/', '/zh-hant/about/', '/zh-hant/network/',
          '/ja/', '/ja/about/', '/ja/network/',
          '/photo/', '/zh-hans/photo/', '/zh-hant/photo/', '/ja/photo/',
          '/intelligence/attention_all_you_need/', '/intelligence/aidc101/', '/intelligence/aidc101/101-1/', '/portfolio/', '/books/', '/meaning/', '/ouroboros/', '/ouroboros/execution-ledger/', '/binary/', '/binary/coevolution/', '/asymmetry/hkipoblindbox/', '/asymmetry/black-friday-selloff/',
        ].includes(path)
          || /^\/asymmetry\/stonk-lab\/(?:ignition-shadow\/|covered-call-support\/|ipo-research\/|equity-watchlist\/|equity-research\/|research-continuity\/)?$/.test(path)
          || (modelOlympicsPublic && path === '/asymmetry/model-olympics/')
          || /^\/intelligence\/swarm-lab\/(?:cell-city\/|self-assembly\/|mars-jar\/|memory-islands\/|known-trap\/|attention-windows\/|taste-drift\/|shared-channel\/|tuna-redux\/)?$/.test(path)
          || /^\/intelligence\/agent-swarm\/(?:roach-emergence\/|shared-reality\/|learn-forget-evolve\/|asteroid-button\/|ocean-swarm\/|minimum-intelligence\/)?$/.test(path)
          || /^\/binary\/stories\/[a-z0-9-]+\/(?:zh-hans\/|zh-hant\/|ja\/)?$/.test(path)
          || /^\/meaning\/Bran_lab\/(?:SuperRun|GeoDash|PacMan|BlockLab|WonderTrail|KartLab|CloudMunch|BounceTrials|StarboundMath|basecamp-steal-an-egg-adventure|tycoon-titans)?\/?$/.test(path)
          || /^\/intelligence\/(?:hardware\/(?:(?:capital-clock|power-is-not-one-number|(?:bankable|deliverable)-megawatts)\/)?|supply-chain\/|supply-chain-map\/|swarm\/)?$/.test(path)
          || /^\/meaning\/diary\/\d{6}\/\d{4}-\d{2}-\d{2}-[a-z0-9-]+\/(?:en\/|zh-hans\/|zh-hant\/|ja\/)?$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/(?:zh-hans|zh-hant|ja)\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/action_item\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/action_item\/(?:zh-hans|zh-hant|ja)\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/actions\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/actions\/(?:zh-hans|zh-hant|ja)\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/blog\/$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/special\/(?:[a-z0-9-]+\/)?(?:zh-hans\/|zh-hant\/|ja\/)?$/.test(path)
          || /^\/ouroboros\/\d{6}\/\d{8}\/blog\/(?:zh-hans|zh-hant|ja)\/$/.test(path);
      },
    }),
  ],
  trailingSlash: 'always',
  vite: {
    plugins: isSitesBuild ? [sites()] : [],
  },
});
