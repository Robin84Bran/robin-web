import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import worker from '../../public/_worker.js';
const root = new URL('../../public/meaning/Bran_lab/transfer/',import.meta.url);
const code = readFileSync(new URL('pack.js',root),'utf8');
const html = readFileSync(new URL('index.html',root),'utf8');

function preview(data, deny = false) {
  let file;
  const requests=[];
  const element=()=>({
    children:[], events:{}, append(...values){this.children.push(...values)}, replaceChildren(){this.children=[]},
    addEventListener(type,fn){this.events[type]=fn}, click(){this.events.click?.()}, remove(){},
  });
  const nodes={games:element(),intro:element(),pack:element(),hint:element()};
  runInNewContext(code,{
    document:{getElementById:id=>nodes[id], createElement:element,createTextNode:v=>String(v), body:element()},
    localStorage:{getItem:key=>{requests.push(key); if(deny) throw Error('disabled'); return data[key]??null}},
    window:{addEventListener(){}}, Blob, URL:{createObjectURL:blob=>{file=blob;return 'blob:test'}},setTimeout(){},
  });
  return {nodes,requests,file:()=>file};
}
test('the transfer is local, explicit and restricted to checked game keys',async()=>{
  const data={'bran-tycoon-titans-v1':'demo','egg-empire-irl.v1':'demo2','bran-mini-BlockLab-complete':'true','other':'private','bran-future':'private'};
  const {nodes,requests,file}=preview(data);
  assert.equal(file(),undefined);
  assert.equal(nodes.games.children.length,3);
  nodes.games.children[1].children[0].checked=false;
  nodes.pack.click();
  assert.deepEqual(JSON.parse(await file().text()),{format:'branlab-backpack',version:1,values:{'egg-empire-irl.v1':'demo2','bran-mini-BlockLab-complete':'true'}});
  assert.ok(!requests.includes('other')&&!requests.includes('bran-future'));
  assert.doesNotMatch(code,/\.setItem\(|\.removeItem\(|fetch\(|XMLHttpRequest|sendBeacon|postMessage/);
  assert.match(html,/connect-src 'none'/);
});
test('an empty or disabled store does not offer a misleading download',()=>{
  for (const denied of [false,true]){
    const {nodes}=preview({},denied);
    assert.equal(nodes.pack.hidden,true);
    assert.match(nodes.intro.textContent,denied?/blocked/:/No saves/);
  }
});
test('existing arcade protection also covers the new export page',async()=>{
 const response=await worker.fetch(new Request('https://iamrobin.ai/meaning/Bran_lab/transfer/'),{ASSETS:{fetch:async()=>new Response(html,{headers:{'Content-Type':'text/html'}})}});
 assert.equal(await response.text(),html);
 assert.match(response.headers.get('Cache-Control'),/no-transform/);
 assert.equal(response.headers.get('Cross-Origin-Opener-Policy'),'same-origin');
 assert.doesNotMatch(response.headers.get('Content-Security-Policy'),/cloudflareinsights|tigzig/);
});
