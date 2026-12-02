import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {buildKnowledgeGraph,publicPath,sphereDomains} from '../../src/lib/knowledgeGraph.ts';

const base={experiments:[],studies:[],seeds:[],councils:[],editions:[],today:'2026-12-02',modelOlympicsPublic:false};
test('graph is deterministic, bounded, public-only and structurally valid',()=>{
  const a=buildKnowledgeGraph(base),b=buildKnowledgeGraph(base);
  assert.deepEqual(a,b);assert.equal(a.nodes.filter(n=>n.kind==='domain').length,8);
  assert.ok(a.nodes.length<=50);assert.equal(new Set(a.nodes.map(n=>n.url)).size,a.nodes.length);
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
  const graph=buildKnowledgeGraph({...base,experiments:[study,study,{...study,maturity:'Playable seed',href:undefined}],seeds:[{study:study.href,play:'/intelligence/three-rule-swarm/'}]});
  assert.equal(graph.nodes.filter(n=>n.url===study.href).length,1);
  assert.ok(graph.nodes.some(n=>n.url==='/intelligence/three-rule-swarm/'));
  assert.equal(graph.edges.filter(e=>e.kind==='playable_seed').length,1);
});
test('private, external and active-script URLs are rejected',()=>{
  for(const url of ['/private_reviews/foo/','/runtime/log/','/%70rivate/file','https://example.com/','javascript:alert(1)','//example.com/','/research/?token=private'])assert.throws(()=>publicPath(url));
  assert.equal(publicPath('/binary/#books'),'/binary/#books');
});
test('built homepages have valid public graph targets, fragments and accessible fallback',()=>{
  for(const route of ['','zh-hans/','zh-hant/','ja/']){
    const home=readFileSync(new URL('../../dist/'+route+'index.html',import.meta.url),'utf8');
    const raw=home.match(/<script[^>]*class="knowledge-graph-data"[^>]*>([\s\S]*?)<\/script>/)?.[1];assert.ok(raw,route);
    const {graph}=JSON.parse(raw);assert.ok(graph.nodes.length<=50);
    assert.match(home,/class="atlas-directory" open/);assert.match(home,/class="home-reading shell"/);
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
