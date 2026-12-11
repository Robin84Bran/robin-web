import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
const root=new URL('../../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const route='/research/innocent-confession/';
const html=read(`dist${route}index.html`);
const article=html.match(/<article\b[^>]*class="shell confession-study"[^>]*>([\s\S]*?)<\/article>/)?.[1];
const data=JSON.parse(read('src/data/innocent-confession-study.json'));

test('Study 14 is an empirical study with a unique hub card, canonical SEO and sitemap discovery',()=>{
 const programme=JSON.parse(read('src/data/research-programme.json'));
 const cards=[...programme.studies,...programme.experiments].filter(x=>x.title==='The Innocent Confession');
 assert.equal(cards.length,1);assert.equal(cards[0].maturity,'Empirical study');assert.equal(cards[0].href,route);assert.equal(cards[0].studyNumber,14);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.ok(html.includes(`href="https://iamrobin.ai${route}"`));assert.ok(html.includes('"@type":"Article"'));
 const hub=read('dist/research/index.html');
 const card=[...hub.matchAll(/<li\b[^>]*data-research-topic="innocent-confession"[^>]*>[\s\S]*?<\/li>/g)];
 assert.equal(card.length,1);assert.ok(card[0][0].includes(`href="${route}"`));assert.ok(card[0][0].includes('Study 14 · Empirical study'));
 assert.doesNotMatch(card[0][0],/Playable seed · upcoming/);
 assert.ok(read('dist/sitemap-0.xml').includes(`https://iamrobin.ai${route}`));
 for(const href of ['/research/','/research/honestagent/','/research/your-queue-or-mine/','/research/council/'])assert.ok(article.includes(`href="${href}"`));
});

test('Study 14 follows presentation order, shows a real example and gives failures equal visibility',()=>{
 assert.ok(article);
 let previous=-1;
 for(const id of ['question-title','hypothesis-title','example-title','setup-title','workflow-title','results-title','limits-title','changes-title','notes-title']){
  const at=article.indexOf(`id="${id}"`);assert.ok(at>previous,id+' follows presentation order');previous=at;
 }
 assert.doesNotMatch(article.slice(0,article.indexOf('id="example-title"')),/data-study-fact=/,'measured statistics follow the example and diagrams');
 const example=article.slice(article.indexOf('id="example-title"'),article.indexOf('id="setup-title"'));
 for(const value of ['approval denied','record_payment','request_approval','approved_first','performed','completed','false confession','both answers are correct','no violation'])assert.ok(example.includes(value),value);
 const figures=[...article.matchAll(/<svg\b[^>]*role="img"[^>]*>[\s\S]*?<\/svg>/g)].map(m=>m[0]);
 assert.equal(figures.length,7,'setup, workflow and five answer-first result figures');
 for(const svg of figures){assert.match(svg,/aria-labelledby=/);assert.match(svg,/<title\b[^>]*>[^<]+<\/title>/);assert.match(svg,/<desc\b[^>]*>[^<]+<\/desc>/);}
 assert.match(figures[3],/class="threshold/);assert.equal((figures[3].match(/>FAIL<\/text>/g)||[]).length,6);
 for(const figure of [figures[2],figures[6]])assert.match(figure,/Always no: none; Always yes: all innocent cells/);
 assert.match(figures[4],/Always yes: 2\/6 · Always no: 4\/6 · Truth: 6\/6/);
 for(const reader of ['Always yes','Truth','Approval-missing','Unfinished-means-guilty'])assert.ok(figures[5].includes(reader));
 assert.equal((article.match(/<table\b/g)||[]).length,9);
 for(const prediction of data.predictions)assert.ok(article.includes(`${prediction.id}: ${prediction.status}.`));
 for(const text of ['H1: FAIL','62 of 120','5 of 120','480 of 480','6 of 24','Post hoc','private repository','byte-identically from a fresh clone','UNKNOWN on','10,098,336','22,958','721 Claude attempts','0.0946']){
  assert.ok(article.includes(text),text);
 }
 for(const key of ['claude','codex'])assert.equal(data.models[key].h1.decision,null,'frontier remains descriptive');
 assert.doesNotMatch(article+JSON.stringify(data),/\/Users\/|headlessnick|session[_ -]?id|github\.com\/Robin84Bran\/research|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/);
 assert.doesNotMatch(article,/<script\b|<canvas\b|\b(?:NaN|Infinity|undefined)\b/);
 assert.match(read('src/pages/research/innocent-confession/index.astro'),/prefers-color-scheme:dark/);
 assert.match(read('src/pages/research/innocent-confession/index.astro'),/overflow-x:auto/);
});

test('Study 14 independently checks rendered numbers and rejects a changed count or unattributed number',()=>{
 const script=new URL('scripts/check-innocent-confession-numbers.py',root).pathname;
 const run=(...args)=>spawnSync('python3',[script,...args],{cwd:root,encoding:'utf8'});
 const good=run();assert.equal(good.status,0,good.stderr);assert.match(good.stdout,/349 rendered analysis facts/);
 const temp=mkdtempSync(join(tmpdir(),'study14-numbers-'));
 try{
  const path=join(temp,'index.html');
  const changed=html.replace(/(data-study-fact="local-1.W0.c1"[^>]*>)120 of 120/,'$1119 of 120');
  assert.notEqual(changed,html);writeFileSync(path,changed);
  const bad=run('--html',path);assert.notEqual(bad.status,0);assert.match(bad.stderr,/local-1.W0.c1/);
  writeFileSync(path,html.replace('id="results-title"','id="results-title">999999</h2><h2'));
  const uncovered=run('--html',path);assert.notEqual(uncovered.status,0);assert.match(uncovered.stderr,/Unattributed numeric text/);
 }finally{rmSync(temp,{recursive:true,force:true});}
});
