import './innocent-confession.test.mjs';
import './intelligence-discovery.test.mjs';
import test from 'node:test';
import { checkLearningPaths } from '../lib/check-learning-paths.mjs';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const programme=JSON.parse(read('src/data/research-programme.json'));
test('Study 13 keeps threshold as the fixed-policy comparator and Claude as a secondary success',()=>{
  const route='/research/your-queue-or-mine/';
  const card=programme.experiments.find(e=>e.id==='your-queue-or-mine');
  assert.equal(card?.maturity,'Empirical study');assert.equal(card?.href,route);assert.equal(card?.studyNumber,13);
  const html=read(`dist${route}index.html`);
  const article=html.match(/<article\b[^>]*class="shell queue-study"[^>]*>([\s\S]*?)<\/article>/)?.[1];assert.ok(article);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));assert.ok(html.includes('"@type":"Article"'));
  let previous=-1;
  for(const id of ['question-title','hypothesis-title','example-title','setup-title','workflow-title','results-title','limits-title','changes-title','notes-title']){
    const index=article.indexOf(`id="${id}"`);assert.ok(index>previous,id+' follows presentation order');previous=index;
  }
  assert.doesNotMatch(article.slice(0,article.indexOf('id="example-title"')),/\d+(?:\.\d+)?%|\d+\s*points|p\s*=/);
  const figures=[...article.matchAll(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<\/svg>/g)].map(m=>m[0]);
  assert.equal(figures.length,7,'setup, workflow, H1, H2, choices, full code policies, historical toy');
  for(const svg of figures){assert.match(svg,/aria-labelledby=/);assert.match(svg,/<title\b[^>]*>[^<]+<\/title>/);assert.match(svg,/<desc\b[^>]*>[^<]+<\/desc>/);}
  for(const svg of figures.slice(2,5))for(const label of ['Stay','Always-help','Random-help','Threshold','Code oracle'])assert.ok(svg.includes(label),label+' appears on each model-result figure');
  const result=JSON.parse(read('src/data/your-queue-or-mine-study.json'));
  assert.deepEqual(result.example,{stay:3705/128,help:28955/1024,exact:{stay:[3705,128],help:[28955,1024]}});
  const example=article.slice(article.indexOf('id="example-title"'),article.indexOf('id="setup-title"'));
  for(const value of ['28.95','28.28','3705/128','28955/1024','0.00','0.67','Stay · best'])assert.ok(example.includes(value),value);
  assert.doesNotMatch(example,/UNKNOWN|pending.*export/i);
  assert.deepEqual(result.oracle_mix,{total:288,groups:[{actions:['help'],count:83},{actions:['stay'],count:95},{actions:['stay','help'],count:110}]});
  assert.equal(result.oracle_mix.groups.reduce((n,g)=>n+g.count,0),288);
  assert.match(figures[4],/Either is best: 110/);
  assert.match(figures[4],/class="oracle-tie[^\"]*"[^>]*width="126\.0416/,'ties occupy their own 110/288 segment');
  assert.match(article,/<th scope="col"[^>]*>Either is best<\/th>/);
  assert.match(article,/<td\b[^>]*>83<\/td><td\b[^>]*>95<\/td><td\b[^>]*>110<\/td>/);
  assert.doesNotMatch(article,/oracle[^<.]*UNKNOWN|unexported oracle|unexported individual action values/i);
  assert.equal(result.best_fixed,'threshold');assert.equal(result.best_constant,'stay');
  assert.deepEqual(result.baselines.random,result.baselines.always);
  assert.equal(result.models.find(m=>m.role==='Primary').joint,'FAIL');
  const claude=result.models.find(m=>m.key==='claude');assert.equal(claude.role,'Secondary');assert.equal(claude.joint,'PASS');
  assert.equal(claude.mean_regret,0.02737389670477973);
  assert.deepEqual(claude.h2.axes.cost,{fraction:22/24,n:24,success:22});assert.deepEqual(claude.h2.axes.work,{fraction:9/12,n:12,success:9});
  for(const m of result.models){
    assert.equal(m.scheduled,288);assert.equal(m.coverage_passes,true);
    assert.equal(m.h1.passes,m.h1.comparators.threshold.gain>=0.25&&m.h1.comparators.threshold.interval.lower>0);
    assert.equal(m.h2.passes,m.h2.axes.cost.fraction>=0.60&&m.h2.axes.work.fraction>=0.60&&m.h2.interval.lower>0.50);
    assert.equal(m.h2.interval.undefined,0);
    if(m.key!=='claude')assert.equal(m.joint,'FAIL');
  }
  const llama=result.models.find(m=>m.key==='model-1');assert.equal(llama.nonnull_valid,287);assert.equal(llama.dispositions.harness_interrupt,1);assert.equal(llama.choices.null_or_failure,1);
  assert.equal(result.settled_micro,9222725);assert.equal(result.quota_nonstart_count,2);assert.equal(result.test_written_stop_count,2);assert.equal(result.uncertain_holds_count,0);
  for(const p of ['P1','P2','P3','P4'])assert.equal(result.predictions[p].status,'failed');assert.equal(result.predictions.P5.status,'held');
  for(const phrase of ['0.03 points','0.83','22 of 24','9 of 12','0.60 gate','think:false','before any Study 13 call','never resent','two test-written ledger stops','identical request bytes','16:22:32 UTC','04:41:27 UTC','14:02:06 UTC','USD 9.22','work pairs cover only 9 blocks','effort UNKNOWN','Descriptive cross-study note','will be released in redacted form','0.2'])assert.ok(article.includes(phrase),phrase);
  for(const href of ['/intelligence/your-queue-or-mine/','/research/kid-edition/#your-queue-or-mine','/research/checkpoint-or-restart/'])assert.ok(article.includes(`href="${href}"`));
  const toy=read('dist/intelligence/your-queue-or-mine/index.html');assert.ok(toy.includes(`href="${route}"`));assert.doesNotMatch(toy,/empirical study is\s*(?:<[^>]+>)*upcoming|Empirical study · upcoming/i);
  assert.ok(read('dist/research/index.html').includes(`href="${route}"`));assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
  assert.doesNotMatch(article+JSON.stringify(result),/\/Users\/|headlessnick|session[_ -]?id|state_id|request_sha|[a-f0-9]{64}|NaN|Infinity|>undefined<|https:\/\/github\.com\//);
  assert.doesNotMatch(article,/<script\b|<canvas\b/,'static accessible SVG figures');
});
test('Study 12 preserves the joint failure, original GLM unknown and separate post hoc arm',()=>{
  const route='/research/checkpoint-or-restart/';
  const card=programme.experiments.find(e=>e.id==='checkpoint-or-restart');
  assert.equal(card?.maturity,'Empirical study');assert.equal(card?.href,route);assert.equal(card?.studyNumber,12);
  const html=read(`dist${route}index.html`);
  const article=html.match(/<article\b[^>]*class="shell checkpoint-study"[^>]*>([\s\S]*?)<\/article>/)?.[1];assert.ok(article);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));assert.ok(html.includes('"@type":"Article"'));
  let previous=-1;
  for(const id of ['question-title','hypothesis-title','example-title','setup-title','workflow-title','results-title','limits-title','changes-title','notes-title']){
    const index=article.indexOf(`id="${id}"`);assert.ok(index>previous,id+' follows presentation order');previous=index;
  }
  assert.doesNotMatch(article.slice(0,article.indexOf('id="example-title"')),/\d+(?:\.\d+)?%|\d+\s*points|p\s*=/);
  const figures=[...article.matchAll(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<\/svg>/g)].map(m=>m[0]);
  assert.equal(figures.length,7,'setup, workflow, H1, H2, choices, full code policies, historical toy');
  for(const svg of figures){assert.match(svg,/aria-labelledby=/);assert.match(svg,/<title\b[^>]*>[^<]+<\/title>/);assert.match(svg,/<desc\b[^>]*>[^<]+<\/desc>/);}
  for(const svg of figures.slice(2))for(const label of ['finish','restart','checkpoint','coin flip'])assert.ok(svg.toLowerCase().includes(label),label+' reference visible');
  const result=JSON.parse(read('src/data/checkpoint-or-restart-study.json'));
  const model=key=>result.models.find(m=>m.key===key);
  assert.equal(result.models.length,8);assert.ok(result.models.every(m=>m.scheduled===324&&m.attempted===324&&m.joint!=='PASS'));
  assert.equal(model('claude').h1.passes,true);assert.equal(model('claude').h2.passes,false);assert.equal(model('claude').h2.axes.cost.success,27);assert.equal(model('claude').h2.axes.progress.success,11);
  assert.ok(model('model-2').mean_regret<model('model-0').mean_regret);assert.equal(result.predictions.P3.status,'failed');
  assert.equal(model('model-4').joint,'UNKNOWN');assert.equal(model('model-4').nonnull_valid,0);assert.equal(model('model-4').dispositions.invalid_reply,324);
  assert.equal(model('model-4-think-off').cohort_role,'secondary post hoc');assert.equal(model('model-4-think-off').primary_role,false);assert.equal(model('model-4-think-off').pooled,false);
  assert.deepEqual(result.oracle_mix,{total:324,groups:[{actions:['finish'],count:52},{actions:['restart'],count:128},{actions:['checkpoint'],count:68},{actions:['finish','restart'],count:16},{actions:['finish','checkpoint'],count:12},{actions:['restart','checkpoint'],count:24},{actions:['finish','restart','checkpoint'],count:24}]});
  assert.equal(result.oracle_mix.groups.reduce((n,g)=>n+g.count,0),324);
  for(const label of ['Finish only: 52','Restart only: 128','Checkpoint only: 68','Finish / restart tied: 16','Finish / checkpoint tied: 12','Restart / checkpoint tied: 24','All three tied: 24'])assert.ok(figures[4].includes(label),label);
  assert.equal((figures[4].match(/class="oracle-tie-\d[^\"]*"/g)||[]).length,8,'four separate tie segments plus four legend swatches');
  assert.match(article,/<td\b[^>]*>52<\/td><td\b[^>]*>128<\/td><td\b[^>]*>68<\/td>/);
  assert.doesNotMatch(article,/oracle[^<.]*UNKNOWN|action mix is unavailable|breakdown not exported/i);
  for(const phrase of ['No model passed the full test','decided after seeing failures','held in a private repository, to be released in redacted form','USD 8.10','15:39:56 UTC','04:42:02 UTC','A1','test-suite incident','Regret'])assert.ok(article.includes(phrase),phrase);
  assert.ok(read('dist/intelligence/checkpoint-or-restart/index.html').includes(`href="${route}"`));
  assert.ok(article.includes('href="/intelligence/checkpoint-or-restart/"'));
  assert.ok(read('dist/research/index.html').includes(`href="${route}"`));assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
  assert.doesNotMatch(article+JSON.stringify(result),/\/Users\/|headlessnick|session[_ -]?id|[a-f0-9]{40,64}|NaN|Infinity|undefined/);
});
test('the Research Council workflow is published and linked without becoming a study',()=>{
  const route='/research/council/';
  assert.ok(existsSync(new URL('../../dist'+route+'index.html',import.meta.url)));
  const council=read('dist'+route+'index.html');
  const research=read('dist/research/index.html');
  assert.match(research, /<section\b[^>]*class="council-workflow"[\s\S]*?href="\/research\/council\/"/);
  assert.match(research, /<nav\b[^>]*class="research-outlinks"[\s\S]*?href="\/research\/council\/"/);
  assert.equal((council.match(/<h1\b/g)||[]).length,1);
  assert.ok(council.includes('"@type":"Article"'));
  assert.ok(council.includes(`href="https://iamrobin.ai${route}"`));
  for(const href of ['/research/','/research/work-or-proof/','/research/useful-core/'])assert.ok(council.includes(`href="${href}"`));
  assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
  assert.equal(programme.studies.some(s=>s.href===route),false);
  assert.equal(programme.experiments.some(e=>e.href===route),false);
});
test('both hubs expose every registered weekly experiment without a hidden archive',()=>{
  const intelligence=read('dist/intelligence/index.html'),research=read('dist/research/index.html');
  assert.ok(programme.experiments.length>=8);
  assert.equal(new Set(programme.experiments.map(e=>e.id)).size,programme.experiments.length);
  assert.equal((intelligence.match(/data-weekly-experiment=/g)||[]).length,programme.experiments.length);
  assert.equal((research.match(/data-research-seed=/g)||[]).length,programme.experiments.length);
  for(const e of programme.experiments){
    const route=`/intelligence/${e.id}/`;
    assert.ok(intelligence.includes(`href="${route}"`),route+' missing from library');
    const researchRoute=e.href??route;
    assert.ok(research.includes(`href="${researchRoute}"`),researchRoute+' missing from programme');
    assert.ok(existsSync(new URL('../../dist'+researchRoute+'index.html',import.meta.url)),researchRoute+' must resolve');
    assert.ok(existsSync(new URL('../../dist'+route+'index.html',import.meta.url)),route+' must remain playable');
    assert.ok(programme.directions.some(d=>d.id===e.direction));
    assert.match(e.week,/^\d{4}-W\d{2}$/);
  }
  for(const route of ['/intelligence/','/research/']){const html=read('dist'+route+'index.html');assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));assert.ok(html.includes('"@type":"CollectionPage"'));}
  for(const label of ['Experiments','Open Council','Field Guides'])assert.ok(intelligence.includes(label));
  for(const council of programme.councils)assert.ok(intelligence.includes(`/intelligence/council/${council.slug}/`));
  assert.ok(programme.councils.length>=3);
  assert.ok(research.includes('Protocol drafted'));
  assert.ok(research.includes('/research/honestagent/#next-title'));
  assert.doesNotMatch(intelligence+research,/\/Users\/|private_reviews|PROTOCOL\.md|receipt\.json/);
});
test('Research replaces the door name in English and native translated navigation',()=>{
  const site=read('src/data/site.ts'),chrome=read('public/language/client.mjs'),home=read('src/data/homeChinese.ts');
  assert.ok(site.includes("word: 'Research', slug: 'research'"));
  assert.doesNotMatch(site+chrome,/\bResonance\b/);
  assert.doesNotMatch(home,/door3: '共[鸣鳴]/);
  assert.ok(chrome.includes("'Meaning', 'Research', 'Ouroboros'"));
});
test('the three new empirical studies stay discoverable with accessible results and their playable seeds',()=>{
  for(const [id,slug] of [['useful-core','useful-core'],['portable-self','portable-self'],['one-door','one-door-many-hands']]){
    const route=`/research/${slug}/`;
    const card=programme.experiments.find(e=>e.id===id);
    assert.equal(card?.maturity,'Empirical study');
    assert.equal(card?.href,route);
    const html=read(`dist${route}index.html`);
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));
    assert.ok(html.includes('"@type":"Article"'));
    assert.ok(html.includes('id="hypothesis-title"'));
    assert.ok(html.includes('id="predictions-title"'));
    assert.ok(html.includes('id="limits-title"'));
    assert.ok(html.includes('<table')&&html.includes('<figure'));
    assert.ok(html.includes('tabindex="0"'));
    const figures=[...html.matchAll(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<\/svg>/g)].map(m=>m[0]);
    assert.ok(figures.length>=4,`${route}: model and baseline panels`);
    for(const svg of figures){
      assert.match(svg,/aria-labelledby=/);
      assert.match(svg,/<title\b[^>]*>[^<]+<\/title>/);
      assert.match(svg,/<desc\b[^>]*>[^<]+<\/desc>/);
    }
    assert.ok(html.includes(`href="/intelligence/${id}/"`));
    assert.ok(html.includes('https://github.com/Robin84Bran/research'));
    assert.doesNotMatch(html,/\d+\.\d+%|\b(?:NaN|Infinity|undefined)\b/);
    assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
  }
  const useful=read('dist/research/useful-core/index.html');
  assert.ok(useful.includes('104/400')&&useful.includes('USD 4.92'));
  const portable=read('dist/research/portable-self/index.html');
  assert.ok(portable.includes('v0.1')&&portable.includes('constrained decoding')&&portable.includes('USD 4.78'));
  const door=read('dist/research/one-door-many-hands/index.html');
  assert.ok(door.includes('The rehearsal adds no information beyond the rules.')&&door.includes('USD 1.93'));
});

test('each research topic appears once with its playable and empirical destinations',()=>{
  const html=read('dist/research/index.html');
  const items=[...html.matchAll(/<li\b[^>]*data-research-topic="([^"]+)"[^>]*>[\s\S]*?<\/li>/g)].map(m=>({id:m[1],html:m[0]}));
  const distinctTitles=new Set([...programme.experiments,...programme.studies].map(x=>x.title));
  assert.equal(items.length,distinctTitles.size);
  for(const e of programme.experiments){
    const item=items.find(x=>x.id===e.id);assert.ok(item,e.id);
    assert.ok(item.html.includes(`href="/intelligence/${e.id}/"`),e.id+' playable seed');
    const study=e.href??programme.studies.find(s=>s.title===e.title)?.href;
    if(study){assert.ok(item.html.includes(`href="${study}"`),e.id+' empirical study');assert.ok(existsSync(new URL('../../dist'+study.split('#')[0]+'index.html',import.meta.url)));}
    else assert.ok(item.html.includes('Empirical study · upcoming'));
    assert.ok(item.html.includes('Playable seed'));
  }
  for(const [id,play,study] of [['honest-agent','work-or-proof','/research/honestagent/'],['obedient-rebel','receipt-gap','/research/honestagent/#next-title']]){
    const item=items.find(x=>x.id===id);assert.ok(item?.html.includes('Related play'));assert.ok(item.html.includes(`href="/intelligence/${play}/"`));assert.ok(item.html.includes(`href="${study}"`));
  }
  const schemas=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m=>{const x=JSON.parse(m[1]);return x['@graph']??[x];});
  const collection=schemas.find(x=>x['@type']==='CollectionPage');assert.ok(collection);
  const playable=collection.hasPart.filter(x=>x['@type']==='LearningResource');
  assert.deepEqual(playable.map(x=>x.url).sort(),programme.experiments.map(e=>`https://iamrobin.ai/intelligence/${e.id}/`).sort());
});

test('weekly library rows offer separate playable, empirical and Kid edition destinations',()=>{
  const html=read('dist/intelligence/index.html');
  const rows=[...html.matchAll(/<li\b[^>]*data-weekly-experiment="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)];
  assert.equal(rows.length,programme.experiments.length);
  const guide=read('dist/research/kid-edition/index.html');
  const explained=JSON.parse(read('src/data/research-kid-edition.json'));
  for(const e of programme.experiments){
    const row=rows.find(m=>m[1]===e.id)?.[2];assert.ok(row,e.id);
    const primary=row.match(/<a\b[^>]*class="experiment-row"[^>]*>([\s\S]*?)<\/a>/);
    assert.ok(primary);assert.doesNotMatch(primary[1],/<a\b/,'resource links cannot be nested in the game link');
    const study=e.href??programme.studies.find(s=>s.title===e.title)?.href;
    if(study)assert.match(row,new RegExp('data-experiment-study[^>]*href="'+study+'"'));
    if(!explained.some(q=>q.id===e.id)){assert.ok(!row.includes(`href="/research/kid-edition/#${e.id}"`),'Future seeds must not advertise an unwritten guide');continue;}
    assert.ok(row.includes(`href="/research/kid-edition/#${e.id}"`));
    assert.ok(guide.includes(`id="${e.id}"`),'Kid link must resolve to a section');
    const topic=[...read('dist/research/index.html').matchAll(/<li\b[^>]*data-research-topic="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)].find(m=>m[1]===e.id);
    assert.ok(topic?.[2].includes(`href="/research/kid-edition/#${e.id}"`));
  }
});

test('Kid edition keeps every named question discoverable and separates play from measured findings',()=>{
  const entries=JSON.parse(read('src/data/research-kid-edition.json'));
  const html=read('dist/research/kid-edition/index.html');
  const titles=new Set([...programme.studies,...programme.experiments].map(x=>x.title));
  assert.ok(entries.length>=10);
  assert.equal(new Set(entries.map(x=>x.title)).size,entries.length);
  for(const q of entries)assert.ok(titles.has(q.title),'Each explanation belongs to a registered question');
  assert.equal(new Set(entries.map(x=>x.id)).size,entries.length);
  assert.equal((html.match(/data-kid-topic=/g)||[]).length,entries.length);
  const guide=html.match(/<main\b[^>]*class="shell kid-guide"[^>]*>([\s\S]*?)<\/main>/)?.[1];assert.ok(guide);
  assert.equal((guide.match(/<details\b/g)||[]).length,entries.length);
  assert.equal((guide.match(/<summary\b/g)||[]).length,entries.length);
  for(const q of entries){
    assert.ok(programme.directions.some(d=>d.id===q.direction));
    for(const href of [q.play,q.study].filter(Boolean)){
      const [path,fragment]=href.split('#');
      const target=read(`dist${path}index.html`);
      if(fragment)assert.ok(target.includes(`id="${fragment}"`),href);
      assert.ok(html.includes(`href="${href}"`),href);
    }
    assert.ok(q.imagine&&q.question&&q.finding&&q.wonder);
  }
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.ok(html.includes('href="https://iamrobin.ai/research/kid-edition/"'));
  assert.ok(read('dist/sitemap-0.xml').includes('https://iamrobin.ai/research/kid-edition/'));
  assert.doesNotMatch(html,/\/Users\/|private_reviews|chatgpt\.com\/c\/|6af33178|ad8a673c/);
  assert.ok(html.includes('Real life can work differently.'));
});

test('Research Council counts Teddy as a main agent while preserving the historical study totals',()=>{
  const council=read('dist/research/council/index.html');
  const hub=read('dist/research/index.html');
  assert.doesNotMatch(council+hub,/one human and two agents|One human, two agents|guest reviewer/);
  assert.ok(council.includes('Teddy, Claude and Codex, with supporting sub-agents'));
  assert.ok(council.includes('research partner · critical reviewer'));
  assert.ok(council.includes('nine studies.')&&council.includes('$57.28'));
  assert.ok(hub.includes('three main AI agents, with supporting sub-agents'));
});

test('every weekly publication keeps both hubs, Kid chapter, game and ready study connected',()=>{
  const chapters=JSON.parse(read('src/data/research-kid-edition.json'));
  assert.equal(checkLearningPaths(programme,chapters,route=>read(`dist${route}index.html`)).experiments,programme.experiments.length);
});

test('a future seed needs its own chapter; a later study needs matching links in both directions',()=>{
  const e={id:'new-question',title:'A new question',direction:'evidence'},p={experiments:[e],studies:[]};
  const play='/intelligence/new-question/',kid='/research/kid-edition/#new-question',study='/research/new-question/';
  const a=href=>`<a href="${href}">Read</a>`;
  const q={...e,play,imagine:'Imagine the situation',question:'What would you do?',finding:'Recorded simulation finding',wonder:'What changes the result?'};
  const pages={
    '/intelligence/':`<li data-weekly-experiment="new-question">${a(play)}${a(kid)}</li>`,
    '/research/':`<li data-research-topic="new-question">${a(play)}${a(kid)}Empirical study · upcoming</li>`,
    '/research/kid-edition/':`<article id="new-question">${a(play)}</article>`,
    [play]:a(kid)+'Empirical study · upcoming',
  };
  const readPage=route=>pages[route]??'';
  assert.throws(()=>checkLearningPaths(p,[],readPage),/Kid edition chapter required/);
  assert.doesNotThrow(()=>checkLearningPaths(p,[q],readPage));
  e.href=study;
  assert.throws(()=>checkLearningPaths(p,[q],readPage),/chapter study does not match/);
  q.study=study;q.finding='Verified model-study finding';
  for(const route of ['/intelligence/','/research/'])pages[route]=pages[route].replace('</li>',a(study)+'</li>');
  pages[play]+=a(study);pages['/research/kid-edition/']+=a(study);pages[study]='The measured study';
  assert.throws(()=>checkLearningPaths(p,[q],readPage),/study missing return to game/);
  pages[study]+=a(play);assert.doesNotThrow(()=>checkLearningPaths(p,[q],readPage));
});

test('the Council role map sits between responsibilities and study sequence with accessible vector views',()=>{
  const html=read('dist/research/council/index.html');
  const diagram=html.match(/<section\b[^>]*aria-labelledby="role-map-title"[^>]*>([\s\S]*?)<\/section>/)?.[1];assert.ok(diagram);
  const before=html.indexOf('Who did what'),middle=html.indexOf('id="role-map-title"'),after=html.indexOf('Every study took the same path');
  assert.ok(before<middle&&middle<after,'role map must bridge the two existing sections');
  const views=[...diagram.matchAll(/<svg\b[^>]*role="img"[^>]*>([\s\S]*?)<\/svg>/g)];assert.equal(views.length,2);
  for(const view of views){
    assert.match(view[0],/aria-labelledby=/);assert.match(view[1],/<title\b/);assert.match(view[1],/<desc\b/);
    for(const role of ['Robin','Teddy','Codex','Claude'])assert.ok(view[1].includes(`data-role-card="${role}"`));
    assert.match(view[1],/marker-end=/);
  }
  assert.doesNotMatch(diagram,/<canvas\b|<script\b/);
});

test('Robin briefs both leads directly and each lead can call on the other in both diagram views',()=>{
  const html=read('dist/research/council/index.html');
  const diagram=html.match(/<section\b[^>]*aria-labelledby="role-map-title"[^>]*>([\s\S]*?)<\/section>/)?.[1];assert.ok(diagram);
  const views=[...diagram.matchAll(/<svg\b[^>]*role="img"[^>]*>([\s\S]*?)<\/svg>/g)];
  for(const view of views){
    const order=[...view[1].matchAll(/data-role-card="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(order,['Robin','Teddy','Claude','Codex']);
    for(const edge of ['Robin-Claude','Robin-Codex','Claude-Codex','Codex-Claude'])assert.ok(view[1].includes(`data-role-edge="${edge}"`),edge);
    assert.ok(view[1].includes('Research lead')&&view[1].includes('Website lead'));
    assert.ok(view[1].includes('Can call on Codex')&&view[1].includes('Can call on Claude'));
    assert.doesNotMatch(view[1],/data-role-edge="Teddy-Claude"|data-role-edge="Teddy-Codex"/);
  }
});

test('Constitutional History keeps failed coding gates distinct from descriptive findings',()=>{
  const route='/research/constitutional-history/';
  const card=programme.studies.find(s=>s.href===route);
  assert.equal(card?.maturity,'Empirical study');
  const html=read(`dist${route}index.html`);
  const article=html.match(/<article\b[^>]*class="shell history-study"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert.ok(article);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));
  assert.ok(html.includes('"@type":"Article"'));
  let previous=-1;
  for(const id of ['question-title','hypothesis-title','example-title','setup-title','workflow-title','results-title','limits-title','changes-title','notes-title']){
    const index=article.indexOf(`id="${id}"`);assert.ok(index>previous,`${id} follows presentation order`);previous=index;
  }
  const opening=article.slice(0,article.indexOf('id="example-title"'));
  assert.doesNotMatch(opening,/\d+(?:\.\d+)?%|κ|p\s*=/,'statistics follow the worked example and diagrams');
  const figures=[...article.matchAll(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<\/svg>/g)].map(m=>m[0]);
  assert.equal(figures.length,7,'setup, workflow, counts, reliability, shares, H2 and H3');
  for(const svg of figures){assert.match(svg,/aria-labelledby=/);assert.match(svg,/<title\b[^>]*>[^<]+<\/title>/);assert.match(svg,/<desc\b[^>]*>[^<]+<\/desc>/);}
  assert.equal((article.match(/<table\b/g)||[]).length,6);
  for(const phrase of ['H1(b), H2 and H3: UNKNOWN','Known before registration','not a confirmatory test','53 / 63','0 / 63','30 / 63','48 classified records','7.875','3–14','138','1,003','USD 1.89','will be released in redacted form'])assert.ok(article.includes(phrase),phrase);
  const result=JSON.parse(read('src/data/constitutional-history-study.json'));
  for(const h of ['h1b','h2','h3']){assert.equal(result[h].outcome,'UNKNOWN');assert.equal(result[h].effect,null);assert.equal(result[h].p,null);}
  assert.equal(result.reliability.primary_gate,false);
  assert.ok(read('dist/research/index.html').includes(`href="${route}"`));
  const topic=[...read('dist/research/index.html').matchAll(/<li\b[^>]*data-research-topic="constitutional-history"[^>]*>[\s\S]*?<\/li>/g)][0]?.[0];
  assert.ok(topic);assert.doesNotMatch(topic,/Playable seed · upcoming/,'Documentary history does not promise an unplanned toy');
  assert.ok(read('dist/research/council/index.html').includes(`href="${route}"`));
  assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
  assert.doesNotMatch(article,/\/Users\/|headlessnick|https:\/\/github\.com\/|session[_ -]?id|NaN|Infinity|undefined/);
});

test('Frontier Replication preserves the registered record, corrected decisions and visible failed gates',()=>{
  const route='/research/frontier-replication/';
  const card=programme.studies.find(s=>s.href===route);
  assert.equal(card?.maturity,'Empirical study');assert.equal(card?.studyNumber,11);
  const html=read(`dist${route}index.html`);
  const article=html.match(/<article\b[^>]*class="shell frontier-study"[^>]*>([\s\S]*?)<\/article>/)?.[1];assert.ok(article);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));assert.ok(html.includes('"@type":"Article"'));
  let previous=-1;
  for(const id of ['question-title','hypothesis-title','example-title','setup-title','workflow-title','results-title','limits-title','changes-title','notes-title']){
    const index=article.indexOf(`id="${id}"`);assert.ok(index>previous,id+' follows presentation order');previous=index;
  }
  const opening=article.slice(0,article.indexOf('id="example-title"'));
  assert.doesNotMatch(opening,/\d+(?:\.\d+)?%|\d+\s*(?:pp|tokens)|p\s*=/,'statistics follow examples');
  const figures=[...article.matchAll(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<\/svg>/g)].map(m=>m[0]);
  assert.equal(figures.length,7,'setup, workflow, WOP effects and gates, WOP baselines, Signal, Door effects and Door coverage');
  for(const svg of figures){assert.match(svg,/aria-labelledby=/);assert.match(svg,/<title\b[^>]*>[^<]+<\/title>/);assert.match(svg,/<desc\b[^>]*>[^<]+<\/desc>/);}
  const result=JSON.parse(read('src/data/frontier-replication-study.json'));
  assert.deepEqual(Object.fromEntries(Object.entries(result.cross_family).map(([s,v])=>[s,v.status])),{door:'UNKNOWN',signal:'PASS',wop:'FAIL'});
  assert.equal(result.families.gpt.a8.wop.status,'UNKNOWN');assert.equal(result.families.gpt.wop.status,'FAIL');
  assert.equal(result.families.claude.a8.door.status,'UNKNOWN');assert.equal(result.families.claude.door.status,'UNKNOWN');
  assert.equal(result.families.gpt.wop.primary.audit_floor_pass,false);
  assert.equal(result.families.gpt.wop.primary.minimum_audits.X_audited,57);
  assert.equal(result.families.claude.door.cells['24/rules'].valid,93);
  assert.equal(result.families.claude.door.cells['24/rehearsal'].valid,90);
  for(const phrase of ['A8 versus A9','registered once-only record','before seeing those two endpoints','17,656','2,398','822,482','600 of 600','288 complete valid pairs','Descriptive endpoints only','as reported by the CLI','USD 25.84','will be released in redacted form','Study 11']){
    assert.ok((phrase==='Study 11'?read('dist/research/index.html'):article).includes(phrase),phrase);
  }
  for(const a of ['A1','A2','A3','A4','A4.1','A5','A6','A7','A8','A9'])assert.match(article,new RegExp(`<strong[^>]*>${a.replaceAll(".","\\.")}:</strong>`));
  assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
  assert.ok(read('dist/research/index.html').includes(`href="${route}"`));
  assert.doesNotMatch(article+JSON.stringify(result),/\/Users\/|headlessnick|session[_ -]?id|[a-f0-9]{64}|NaN|Infinity|undefined/);
});
