import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
const root=path.resolve('public/intelligence/supply-chain-map');
const manifest=JSON.parse(fs.readFileSync('docs/releases/supply-chain-20261202-manifest.json','utf8'));
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
test('prior public policy benchmark preserved byte for byte',()=>{
 for(const f of manifest.preservedArchive)assert.equal(hash(path.join(root,'historical/20261201',f.file)),f.sha256,f.file);
});
test('reviewed data and walkthrough preserved byte for byte',()=>{
 for(const f of manifest.reviewedData)assert.equal(hash(path.join(root,f.file)),f.sha256,f.file);
});
test('combined identities, sources, coverage and capital stay separate',()=>{
 const c={};c.window=c;
 for(const f of ['data/map-data.js','data/asia-data.js','data/asia-extension.js','data/asia-listing-identities.js','data/december-data.js','data/deepening-data.js','data/market-caps.js','data/valuation-supplement.js','data/priority28-data.js','data/tech20-data.js','data/frontier-labs-data.js','assets/asia-model.js','assets/integrated-model.js','data/workbench-data.js','assets/workbench-model.js'])vm.runInNewContext(fs.readFileSync(path.join(root,f),'utf8'),c);
 const m=c.AsiaModel.build(c.MAP_DATA,c.ASIA_DATA),im=c.IntegratedModel.create(m,c.MARKET_CAPS);
 assert.equal(m.nodes.size,332);assert.equal([...m.nodes.values()].filter(n=>n.listed).length,313);assert.equal(m.edges.length,305);
 assert.equal(c.TECH20_DATA.capital_relationships.length,23);
 assert.equal(im.stats('X_OPENAI').peers.length,20);assert.equal(im.stats('X_ANTHROPIC').peers.length,16);
 assert.equal(c.MAP_DATA.bridgeRelationships.find(e=>e.id==='B22').status,'current');assert.equal(m.edges.find(e=>e.id==='B22').status,'announced');
 assert.equal(im.stats('N_MU').peers.length,7);assert.equal(im.stats('N_AMD').peers.length,17);
 for(const e of m.edges){assert(m.nodes.has(e.from)&&m.nodes.has(e.to));assert(e.source_ids.every(id=>m.sources.has(id)));}
 for(const e of c.TECH20_DATA.capital_relationships){assert(!m.edges.some(s=>s.id===e.id));assert.equal(e.propagation,false);}
 assert.equal(c.MAP_DATA.universes.nasdaq.companies.length,100);assert.equal(c.MAP_DATA.universes.hkex.companies.length,100);
});
test('frontier source parity, optional navigation and public-only packaging',()=>{
 const release=JSON.parse(fs.readFileSync('docs/releases/supply-chain-frontier-20261202-manifest.json','utf8'));
 for(const f of release.sourceMatched)assert.equal(hash(path.join(root,f.file)),f.sha256,f.file);
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert(html.indexOf('data-tool="overview"')<html.indexOf('data-tool="frontier"'));
 assert(html.includes('Follow a company'));assert(html.includes('data-tool="overview" aria-pressed="true"'));
 assert(html.includes('assets/frontier-labs.css'));assert(html.includes('data/frontier-labs-data.js'));
 const app=fs.readFileSync(path.join(root,'assets/frontier-labs-app.js'),'utf8');
 assert(!app.includes("Workbench.selectTool('frontier')"));assert(!app.includes('Private research preview'));assert(!app.includes('Teddy'));
 assert(!fs.existsSync(path.join(root,'docs/FRONTIER_LABS_REVIEW.md')));
 assert(!fs.existsSync(path.join(root,'PROJECT_STATE.md')));
});
test('public entry is indexable with current guide, no private review links',()=>{
 const s=fs.readFileSync(path.join(root,'index.html'),'utf8');assert(s.includes('content="index, follow"'));assert(s.includes('docs/US_ASIA_GUIDE.md'));assert(!s.includes('Private preview'));
 for(const name of fs.readdirSync(path.join(root,'assets')).filter(n=>n.endsWith('.js'))){const js=fs.readFileSync(path.join(root,'assets',name),'utf8');assert(!/docs\/(TECH20_REVIEW|PRIORITY28_REVIEW|DEEPENING_REVIEW|INTEGRATION_GUIDE|WORKBENCH_GUIDE)\.md/.test(js),name);}
});
