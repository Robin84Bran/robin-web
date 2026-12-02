import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {defaultChoice,adaptPaint} from '../../public/theme/palette.mjs';
test('route defaults preserve existing designs except the new homepage and Asymmetry; explicit choices win',()=>{
  for(const path of ['/','/zh-hant/','/asymmetry/','/asymmetry/quant_lab/','/ja/asymmetry/'])assert.equal(defaultChoice(path,null),'night');
  for(const path of ['/research/','/intelligence/','/meaning/Bran_lab/','/ouroboros/','/asymmetry-other/'])assert.equal(defaultChoice(path,null),'native');
  assert.equal(defaultChoice('/asymmetry/','day'),'day');assert.equal(defaultChoice('/research/','night'),'night');
  assert.equal(defaultChoice('/research/','invalid'),'native');
});
test('palette adapts paint values without rewriting assets, scientific values or game data',()=>{
  const value='linear-gradient(90deg, #fff, rgba(30, 50, 60, 0.5)), url("/assets/plot-#abcdef.png")';
  const mapped=adaptPaint(value,'night');
  assert.ok(mapped.includes('url("/assets/plot-#abcdef.png")'));
  assert.ok(mapped.includes('/ 0.502)'));assert.ok(!mapped.includes('#fff,'));
  assert.equal(adaptPaint('translate(50%, 20px) var(--data-2026)','day'),'translate(50%, 20px) var(--data-2026)');
  assert.notEqual(adaptPaint('#101d2b','day'),adaptPaint('#101d2b','night'));
});
test('every built HTML page has one shared theme toggle beside its one language menu and an early initializer',()=>{
  let count=0;
  function walk(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){
    const file=join(dir,entry.name);
    if(entry.isDirectory())walk(file);
    else if(entry.name.endsWith('.html')){
      count++;const html=readFileSync(file,'utf8');
      for(const token of ['id="site-theme"','id="site-language"','src="/theme/init.js"','src="/theme/client.mjs"','href="/theme/theme.css"'])assert.equal(html.split(token).length,2,`${file}: ${token}`);
      assert.ok(html.indexOf('src="/theme/init.js"')<html.indexOf('</head>'),file);
      assert.match(html,/<div class="site-controls[^>]*>[\s\S]*?id="site-theme"[\s\S]*?id="site-language"/);
    }
  }}walk(new URL('../../dist/',import.meta.url).pathname);assert.ok(count>600);
});
