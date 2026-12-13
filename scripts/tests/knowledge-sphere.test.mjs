import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {buildKnowledgeGraph,publicPath,sphereDomains,MAX_SPHERE_NODES} from '../../src/lib/knowledgeGraph.ts';

const base={experiments:[],studies:[],seeds:[],councils:[],editions:[],today:'2026-12-02',modelOlympicsPublic:false};
test('graph is deterministic, bounded, public-only and structurally valid',()=>{
  const a=buildKnowledgeGraph(base),b=buildKnowledgeGraph(base);
  assert.deepEqual(a,b);assert.equal(a.nodes.filter(n=>n.kind==='domain').length,8);
  assert.ok(a.nodes.length<=MAX_SPHERE_NODES);assert.equal(new Set(a.nodes.map(n=>n.url)).size,a.nodes.length);
  const ids=new Set(a.nodes.map(n=>n.id));
  for(const edge of a.edges){assert.ok(ids.has(edge.source));assert.ok(ids.has(edge.target));}
  for(const node of a.nodes)assert.ok(a.edges.some(edge=>edge.source===node.id||edge.target===node.id),node.id);
  assert.ok(!a.nodes.some(n=>n.id==='model-olympics'));
});
test('unpublished and future editions do not appear; only selected public metadata is projected',()=>{
  const item={title:'A public title',canonical:'https://iamrobin.ai/meaning/diary/202612/2026-12-01-example/',excerpt:'Public excerpt',date:'2026-12-01',draft:false,sourceThread:'PRIVATE_METADATA_MUST_NOT_APPEAR'};
  const graph=buildKnowledgeGraph({...base,editions:[{domain:'meaning',label:'Latest diary',items:[item,{...item,date:'2026-12-03',title:'Future'},{...item,date:'2026-12-02',draft:true,title:'Unpublished'}]}]});
  const text=JSON.stringify(graph);assert.ok(text.includes('A public title'));assert.ok(!text.includes('PRIVATE_METADATA'));assert.ok(!text.includes('Unpublished'));assert.ok(!text.includes('Future'));
});
test('new programme entries update the sphere and use actual published seed mappings',()=>{
  const study={id:'three-rules-one-lunch',title:'Three Rules, One Lunch',href:'/research/three-rules-one-lunch/',question:'What can local rules do?',maturity:'Empirical study'};
  const graph=buildKnowledgeGraph({...base,experiments:[study,study,{...study,maturity:'Playable seed',href:undefined}],seeds:[{id:study.id,study:study.href,play:'/intelligence/three-rule-swarm/'}]});
  assert.equal(graph.nodes.filter(n=>n.url===study.href).length,1);
  assert.ok(graph.nodes.some(n=>n.url==='/intelligence/three-rule-swarm/'));
  assert.equal(graph.edges.filter(e=>e.kind==='playable_seed').length,1);
});
test('a playable seed appears before research and connects to its published study on the next build',()=>{
  const game={id:'new-question',week:'2026-W49',title:'A new playable question',question:'What changes when we try?',maturity:'Playable seed'};
  const seed={id:game.id,play:'/intelligence/actual-game-route/'};
  const input={...base,experiments:[game],seeds:[seed]};
  const first=buildKnowledgeGraph(input);
  const play=first.nodes.find(n=>n.url===seed.play);assert.ok(play,'play is independent of study maturity');
  assert.equal(first.edges.filter(e=>e.kind==='playable_seed').length,0);
  const href='/research/a-different-study-route/';
  const protocol={...game,href,maturity:'Protocol drafted'};
  const draft=buildKnowledgeGraph({...input,experiments:[protocol],seeds:[{...seed,study:href}]});
  assert.ok(draft.nodes.some(n=>n.url===seed.play));assert.ok(!draft.nodes.some(n=>n.url===href),'a protocol is not a published study');
  const study={title:'The measured follow-up',href,question:'What did the evidence show?',maturity:'Empirical study'};
  const ready=buildKnowledgeGraph({...input,studies:[study],seeds:[{...seed,study:href}]});
  const counterpart=ready.nodes.find(n=>n.url===href);assert.ok(counterpart);
  assert.equal(ready.nodes.find(n=>n.url===seed.play).id,play.id,'stable game identity across its research lifecycle');
  assert.ok(ready.edges.some(e=>e.kind==='playable_seed'&&e.source===counterpart.id&&e.target===play.id));
  assert.equal(ready.nodes.filter(n=>n.url===href).length,1,'shared study window is deduplicated');
  const held=buildKnowledgeGraph({...input,studies:[{...study,draft:true}],seeds:[{...seed,study:href}]});
  assert.ok(!held.nodes.some(n=>n.url===href),'a draft study never becomes a published connection');
  const unpaired=buildKnowledgeGraph({...input,seeds:[seed],studies:[{...study,title:game.title}]});
  assert.equal(unpaired.edges.filter(e=>e.kind==='playable_seed').length,0,'same titles or IDs do not invent a study/game relationship');
});
test('the newest playable weeks win even when appended; drafts and missing play mappings stay out',()=>{
  const games=[46,47,48,49,50].map(week=>({id:`week-${week}`,week:`2026-W${week}`,title:`Week ${week}`,question:'One useful question',maturity:'Playable seed'}));
  const missing={...games[3],id:'no-play',week:'2026-W49'};
  const draft={...games[3],id:'draft-game',draft:true};
  const related={...games[3],id:'related-only'};
  const seeds=[...games,draft,related].map(g=>({id:g.id,play:`/intelligence/${g.id}/`,related:g.id===related.id}));
  const input={...base,experiments:[...games,missing,draft,related],seeds};
  const before=JSON.stringify(input),graph=buildKnowledgeGraph(input);
  assert.equal(JSON.stringify(input),before,'building the sphere never rewrites the catalogue');
  assert.deepEqual(graph.nodes.filter(n=>n.id.startsWith('play-')).map(n=>n.url),[50,49,48].map(w=>`/intelligence/week-${w}/`));
  const boundary=buildKnowledgeGraph({...base,today:'2027-01-01',experiments:[{...games[0],id:'year-end',week:'2026-W53'},{...games[0],id:'next-year',week:'2027-W01'}],seeds:[{id:'year-end',play:'/intelligence/year-end/'},{id:'next-year',play:'/intelligence/next-year/'}]});
  assert.deepEqual(boundary.nodes.filter(n=>n.id.startsWith('play-')).map(n=>n.url),['/intelligence/next-year/','/intelligence/year-end/'],'a week label orders published games; it never delays an already playable release');
});
test('private, external and active-script URLs are rejected',()=>{
  for(const url of ['/private_reviews/foo/','/runtime/log/','/%70rivate/file','https://example.com/','javascript:alert(1)','//example.com/','/research/?token=private'])assert.throws(()=>publicPath(url));
  assert.equal(publicPath('/binary/#books'),'/binary/#books');
});
test('owner-selected branches have real destinations and explicit parent connections',()=>{
  const programme=JSON.parse(readFileSync(new URL('../../src/data/research-programme.json',import.meta.url),'utf8'));
  const graph=buildKnowledgeGraph({...base,...programme});
  for(const id of ['honest-agent','signal-or-silence','portable-self','btc-cycle','black-friday','american-hong-kong','art-immortal-cells','curiosity-arcade','tycoon-titans','steal-an-egg'])assert.ok(graph.nodes.some(n=>n.id===id),id);
  for(const [source,target] of [['diary','american-hong-kong'],['diary','art-immortal-cells'],['bran-lab','curiosity-arcade'],['bran-lab','tycoon-titans'],['bran-lab','steal-an-egg']])assert.ok(graph.edges.some(e=>e.source===source&&e.target===target),target);
});
test('future weekly windows and a public Model Olympics fit alongside the pinned destinations',()=>{
  const future=i=>({id:`future-${i}`,week:'2026-W49',title:`Future study ${i}`,href:`/research/future-${i}/`,question:'A new public question',maturity:'Empirical study'});
  const programme=JSON.parse(readFileSync(new URL('../../src/data/research-programme.json',import.meta.url),'utf8'));
  const graph=buildKnowledgeGraph({...base,...programme,modelOlympicsPublic:true,experiments:[0,1,2].map(future).concat(programme.experiments),studies:[3,4,5,6].map(future).concat(programme.studies),seeds:[0,1,2].map(i=>({id:future(i).id,study:future(i).href,play:`/intelligence/future-${i}/`}))});
  assert.ok(graph.nodes.length<=MAX_SPHERE_NODES);
  for(const id of ['honest-agent','portable-self','signal-or-silence','model-olympics'])assert.ok(graph.nodes.some(n=>n.id===id));
});
test('built homepages have valid public graph targets, fragments and accessible fallback',()=>{
  const programme=JSON.parse(readFileSync(new URL('../../src/data/research-programme.json',import.meta.url),'utf8'));
  const seeds=JSON.parse(readFileSync(new URL('../../src/data/research-kid-edition.json',import.meta.url),'utf8'));
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Hong_Kong',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const expected=buildKnowledgeGraph({...base,...programme,seeds,today});
  for(const route of ['','zh-hans/','zh-hant/','ja/']){
    const home=readFileSync(new URL('../../dist/'+route+'index.html',import.meta.url),'utf8');
    const raw=home.match(/<script[^>]*class="knowledge-graph-data"[^>]*>([\s\S]*?)<\/script>/)?.[1];assert.ok(raw,route);
    const {graph}=JSON.parse(raw);assert.ok(graph.nodes.length<=MAX_SPHERE_NODES);
    for(const game of expected.nodes.filter(n=>n.id.startsWith('play-')))assert.ok(graph.nodes.some(n=>n.id===game.id&&n.url===game.url),`${route}: current playable window must reach the built homepage`);
    for(const pair of expected.edges.filter(e=>e.kind==='playable_seed'))assert.ok(graph.edges.some(e=>e.kind===pair.kind&&e.source===pair.source&&e.target===pair.target),`${route}: published study/game connection must reach the built homepage`);
    assert.match(home,/class="atlas-directory" open/);assert.match(home,/class="home-reading shell"/);
    const links=[...home.matchAll(/<a href="(\/[^"]+\/)" target="_blank" rel="noopener" data-domain="([^"]+)"/g)];
    assert.deepEqual(links.map(([,url,id])=>[id,url]),sphereDomains.map(([id])=>[id,`/${id}/`]),route);
    for(const node of graph.nodes){
      const url=new URL(node.url,'https://iamrobin.ai');
      const file=new URL('../../dist'+url.pathname.replace(/\/$/,'/index.html'),import.meta.url);
      assert.ok(existsSync(file),node.url);
      const page=readFileSync(file,'utf8');
      // Asymmetry is an existing owner-selected door whose landing page is
      // intentionally noindex. Preserve both its navigation and SEO policy.
      // Every content destination must otherwise be publicly indexable.
      for(const meta of page.match(/<meta\b[^>]*>/g)||[])if(/name="robots"/.test(meta)&&node.id!=='asymmetry')assert.ok(!/noindex/.test(meta),node.url);
      if(url.hash)assert.ok(page.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),node.url);
      assert.ok(home.includes('href="'+node.url.replaceAll('&','&amp;')+'"'),node.id);
    }
    assert.equal(graph.nodes.filter(n=>n.kind==='domain').length,sphereDomains.length);
  }
});
