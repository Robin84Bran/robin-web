import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { normalizeLanguage, initialLanguage } from '../../public/language/policy.mjs';
import { languageMenuMarkup } from '../../public/language/menu.mjs';
import { normalizeRobinName } from '../../public/language/editorial.mjs';
import { createEditorialLayer } from '../../public/language/editorial.mjs';

test('AIHK diary includes full owner Chinese, original English, and an exact PDF attachment', () => {
  const read = p => readFileSync(new URL('../../'+p, import.meta.url), 'utf8');
  const html = read('dist/meaning/diary/202609/2026-09-07-american-in-hong-kong/index.html');
  const copy = JSON.parse(read('src/data/diaryAIHKChinese.json'));
  const packet = JSON.parse(html.match(/id="diary-owner-copy"[^>]*>(.*?)<\/script>/s)[1]);
  for (const lang of ['zh-CN', 'zh-TW']) {
    assert.equal(copy[lang].length, 15);
    assert.equal((packet[lang].body.match(/<p>/g)||[]).length, 15);
    assert.equal((packet[lang].body.match(/<strong>/g)||[]).length, 9);
    assert.doesNotMatch(packet[lang].body, /<(?!\/?(?:p|strong)>)/);
    for (const paragraph of copy[lang]) assert.ok(packet[lang].body.includes(paragraph.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')));
  }
  assert.ok(html.includes('Weird questions are especially welcome.'));
  assert.ok(html.indexOf('class="diary-attachment"') > html.indexOf('Weird questions are especially welcome.'));
  const asset = 'diary/2026-09-07-american-in-hong-kong/Robin_Xie_AIHK.pdf';
  assert.ok(html.includes(`href="/${asset}" download="Robin_Xie_AIHK.pdf"`));
  assert.deepEqual(readFileSync(new URL('../../dist/'+asset, import.meta.url)), readFileSync(new URL('../../public/'+asset, import.meta.url)));
});

test('diary editorial copy preserves bold markup and restores original on repeated switches', () => {
  const attrs = new Map([['data-diary-copy','body'], ['data-diary-html','']]);
  const classes = new Set();
  const node = {innerHTML:'<p>Original English.</p>', dataset:{diaryCopy:'body'},
    hasAttribute:k=>attrs.has(k), getAttribute:k=>attrs.get(k)??null,
    setAttribute:(k,v)=>attrs.set(k,v), removeAttribute:k=>attrs.delete(k),
    classList:{contains:k=>classes.has(k), add:k=>classes.add(k), toggle:(k,on)=>on?classes.add(k):classes.delete(k)}};
  const body = '<p>😌 <strong>十多年前</strong></p>';
  const doc = {getElementById:id=>id==='diary-owner-copy'?{textContent:JSON.stringify({'zh-CN':{body},'zh-TW':{body:'<p>繁體</p>'}})}:null,
    querySelectorAll:()=>[node]};
  const layer = createEditorialLayer(doc);
  for (let i=0;i<2;i++) {
    assert.equal(layer.apply('zh-CN'),true);
    assert.equal(node.innerHTML,body);
    assert.equal(attrs.get('translate'),'no');
    layer.restore();
    assert.equal(node.innerHTML,'<p>Original English.</p>');
    assert.equal(attrs.has('translate'),false);
    assert.equal(layer.apply('ja'),false);
    assert.equal(layer.apply('zh-TW'),true);
    assert.equal(node.innerHTML,'<p>繁體</p>');
    layer.restore();
  }
});

test('Chinese transliterations use the owner-specified name without changing English brands', () => {
  assert.equal(normalizeRobinName('罗宾与羅賓；罗宾·谢；羅賓 謝伊'), '谢玢与谢玢；谢玢；谢玢');
  assert.equal(normalizeRobinName('Robin Xie, RobinOS, 谢玢, 謝玢'), 'Robin Xie, RobinOS, 谢玢, 謝玢');
});

test('About uses one structure, all approved paragraphs and intact public links', () => {
  const read = p => readFileSync(new URL('../../dist/'+p+'/index.html',import.meta.url),'utf8');
  const pages = ['about','zh-hans/about','zh-hant/about'].map(read);
  const links = html => [...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  const destinations = ['/network/#engineering-record','/network/#payments-record','/network/#tidebit-record',
    '/network/#02--hkex-public-company','/ouroboros/#binary-lane-invest','/ouroboros/','/projects/','/intelligence/',
    'https://www.isuntv.com','https://isun1.com','https://isunmedia.com','https://isuntvmall.com','https://isun1.news',
    '/meaning/diary/202609/2026-09-07-american-in-hong-kong/'];
  for (const [index, html] of pages.entries()) {
    if (index) assert.ok(links(html).includes(index === 1 ? '/zh-hans/' : '/zh-hant/'));
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert.equal((html.match(/<p data-about-copy="(?:roots\d|p\d_\d|core\d)"/g)||[]).length,26);
    for (const dest of destinations) {
      const localized = index && /#(?:engineering|payments|tidebit)-record$/.test(dest)
        ? dest.replace('/network/',index === 1 ? '/zh-hans/network/' : '/zh-hant/network/') : dest;
      assert.ok(links(html).includes(localized),localized);
    }
    const packet = JSON.parse(html.match(/id="about-owner-copy"[^>]*>(.*?)<\/script>/s)[1]);
    assert.deepEqual(Object.keys(packet['zh-CN']),Object.keys(packet['zh-TW']));
    assert.ok(packet['zh-CN'].roots0.startsWith('年方十三半'));
    assert.equal(packet['zh-CN'].core2,'何须预言未来？当下的我，正亲手将其缔造与雕琢。');
  }
  const endings = ["How closely can intelligence approximate reality? Intelligence awakens in seeking and evolves in becoming.","智源觉醒，始于求真，成于不息。","智源覺醒，始於求真，成於不息。","知性はどこまで現実の姿を映し出せるのか。真を求めて知性は目覚め、絶えず変わりゆくなかで深まっていく。"];
  [...pages, read('ja/about')].forEach((html,i) => {
    assert.ok([...html.matchAll(/<strong\b[^>]*>(.*?)<\/strong>/gs)].some(m=>m[1]===endings[i]), endings[i]);
  });
  assert.match(pages[1],/<p data-about-copy="roots0"[^>]*>年方十三半/);
  assert.match(pages[2],/<p data-about-copy="roots0"[^>]*>年方十三半，正值豆蔻年華/);
});

test('homepage editions share owner narrative and link destinations, with the sphere replacing the door garden', () => {
  const read = p => readFileSync(new URL('../../dist/'+p+'index.html',import.meta.url),'utf8');
  const pages = ['', 'zh-hans/', 'zh-hant/', 'ja/'].map(read);
  const packet = JSON.parse(pages[0].match(/id="home-owner-copy"[^>]*>(.*?)<\/script>/s)[1]);
  assert.deepEqual(Object.keys(packet['zh-CN']), Object.keys(packet['zh-TW']));
  const labels = ['灵份本真','错位天成','宿旨所向','研究','衔尾回环','零一交织','智能之光','罗网星罗'];
  labels.forEach((label,i) => assert.equal(packet['zh-CN']['door'+i],label));
  assert.equal(packet['zh-CN'].signature,'谢玢 · ROBIN XIE');
  assert.equal(packet['zh-CN'].caption,'本真。涌现。重塑。');
  assert.equal(packet['zh-CN'].pause,'凝神停伫 · 执于当下');
  const hrefs = html => [...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  const links = ['https://iamrobin.ai/asymmetry/','https://iamrobin.ai/research/','https://iamrobin.ai/intelligence/','https://www.isuntv.com/','https://isun1.news','https://www.tidetrend.xyz','https://www.isuntvmall.com/'];
  for (const [i, html] of pages.entries()) {
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert.equal((html.match(/data-home-copy="past\d"/g)||[]).length,5);
    assert.equal((html.match(/data-home-copy="now\d"/g)||[]).length,7);
    assert.equal((html.match(/data-home-copy="door\d"/g)||[]).length,0);
    assert.match(html,/data-knowledge-sphere/);
    assert.doesNotMatch(html,/class="zen-garden"/);
    assert.equal((html.match(/data-home-copy="phase\d"/g)||[]).length,4);
    for (const href of links) assert.ok(hrefs(html).includes(href),href);
    assert.match(html,/width="829" height="1122"/);
    if (i) {
      const copy = packet[i===1?'zh-CN':i===2?'zh-TW':'ja'];
      for (const key of ['intro','now1','past0','past1','past2','past3','past4']) {
        assert.ok(html.includes('>'+copy[key]+'</p>'),key+' must be visible, not just in JSON');
      }
    }
  }
  assert.ok(packet.ja.now6.endsWith('エージェントたちは、今も何かを創り続けている。'));
  for (const copy of Object.values(packet)) {
    assert.doesNotMatch(Object.keys(copy).filter(k=>k.startsWith('now')).map(k=>copy[k]).join(''), /<\/?(?:strong|b)\b|\*\*/i);
    assert.deepEqual(hrefs([0,1,2,3,4,5,6].map(i=>copy['now'+i]).join('')).sort(),[...links].sort());
    assert.doesNotMatch(JSON.stringify(copy),/<(?:script|iframe|img)|on\w+=|javascript:/i);
    assert.doesNotMatch(JSON.stringify(copy),/罗宾|羅賓/);
  }
  assert.match(pages[0],/<span>Ms\.<\/span> Robin Xie<small>谢玢 · 謝玢<\/small>/);
  assert.match(pages[0],/Entrepreneur and investor<br\s*\/?><span>with an engineering background\.<\/span>/);
});

test('four choices; English default; preserve explicit preference and original', () => {
  assert.equal(initialLanguage('auto', null), 'en');
  assert.equal(initialLanguage('zh-CN', null), 'en');
  assert.equal(initialLanguage('en', 'ja'), 'ja');
  assert.equal(initialLanguage('en', 'unsupported'), 'en');
  assert.equal(initialLanguage('zh-TW', 'original'), 'zh-TW');
  assert.equal(normalizeLanguage('und'), 'auto');
  assert.equal(normalizeLanguage('zh-Hans'), 'zh-CN');
  assert.equal(normalizeLanguage('zh-hant'), 'zh-TW');
  assert.equal(normalizeLanguage('ja-JP'), 'ja');
  assert.equal((languageMenuMarkup().match(/data-language=/g) || []).length, 4);
  assert.match(languageMenuMarkup(), /role="status" aria-live="polite"/);
  assert.doesNotMatch(languageMenuMarkup(), /href="\/(?:zh-hans|zh-hant|ja)/);
});

test('arcade never auto-loads a provider, even with a saved foreign language', () => {
  for (const choice of [null, 'en', 'ja', 'zh-CN', 'zh-TW', 'original']) {
    assert.equal(initialLanguage('en', choice, true), 'en');
  }
});

test('all built HTML pages have exactly one globe and same-page client', () => {
  const root = new URL('../../dist/', import.meta.url);
  let count = 0;
  function walk(folder) {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.html')) {
        count++;
        const html = readFileSync(path, 'utf8');
        assert.equal((html.match(/id="site-language"/g) || []).length, 1, path);
        assert.equal((html.match(/src="\/language\/client.mjs"/g) || []).length, 1, path);
        assert.ok(html.includes('href="/language/menu.css"'), path);
      }
    }
  }
  walk(root.pathname);
  assert.ok(count > 600, 'check the whole built site, not a tiny fixture');
});

test('translation CSP is narrow and equal at edge and static fallback', () => {
  const read = path => readFileSync(new URL('../../'+path, import.meta.url), 'utf8');
  for (const file of ['public/_worker.js','public/_headers']) {
    const text = read(file);
    assert.match(text, /https:\/\/cdn\.gtranslate\.net/);
    assert.match(text, /https:\/\/translate-pa\.googleapis\.com/);
    assert.doesNotMatch(text, /unsafe-eval|\*\.google|translate_a\/element/);
  }
  const client = read('public/language/client.mjs');
  // Robin explicitly requested authored Diary pages in three languages.
  // Only that guarded choice may navigate; automatic translation stays on-page.
  const authoredNavigation = 'if (authoredPath !== location.pathname) location.assign(authoredPath);';
  assert.equal(client.split(authoredNavigation).length, 2);
  assert.match(client, /const authoredPath = authoredDiaryPaths\?\.\[lang\];\s+if \(authoredPath\) \{/);
  assert.doesNotMatch(client.replace(authoredNavigation, ''), /location\.(?:href\s*=|assign|replace)|fetch\(/);
  assert.match(client, /protectPrivateFields/);
  assert.match(client, /translator\.finished/);
  assert.match(client, /45000/);
});

test('authored Diary language routes are complete, local and isolated from historical pages', () => {
  const root = new URL('../../dist/', import.meta.url);
  const base = '/meaning/diary/202611/2026-11-23-the-evolution-of-failure/';
  const expected = { en: base, 'zh-Hans': base+'zh-hans/', ja: base+'ja/' };
  for (const route of Object.values(expected)) {
    const html = readFileSync(new URL(route.slice(1)+'index.html',root),'utf8');
    const packet = JSON.parse(html.match(/id="diary-authored-editions"[^>]*>(.*?)<\/script>/s)[1]);
    assert.deepEqual(packet,expected);
    for (const [lang,path] of Object.entries(packet)) {
      assert.ok(path.startsWith(base));
      assert.ok(html.includes(`hreflang="${lang}"`));
    }
  }
  for (const route of ['meaning/', 'meaning/diary/202609/2026-09-07-american-in-hong-kong/']) {
    assert.doesNotMatch(readFileSync(new URL(route+'index.html',root),'utf8'), /id="diary-authored-editions"/);
  }
});

test('authored Binary editions keep saved automatic translation from replacing reviewed copy', () => {
  const root = new URL('../../dist/', import.meta.url);
  const base = '/binary/stories/the-window-got-bigger-the-question-became-retrieval/';
  const expected = { en: base, 'zh-Hans': base+'zh-hans/', 'zh-Hant': base+'zh-hant/', ja: base+'ja/' };
  for (const route of Object.values(expected)) {
    const html = readFileSync(new URL(route.slice(1)+'index.html',root),'utf8');
    const packet = JSON.parse(html.match(/id="diary-authored-editions"[^>]*>(.*?)<\/script>/s)[1]);
    assert.deepEqual(packet,expected);
  }
});

test('reviewed Daily Action Items open their authored language routes', () => {
  const root = new URL('../../dist/', import.meta.url);
  for (const date of ['20261210', '20261211']) {
    const base = `/ouroboros/202612/${date}/action_item/`;
    const expected = { en: base, 'zh-Hans': base+'zh-hans/', 'zh-Hant': base+'zh-hant/', ja: base+'ja/' };
    for (const [lang, route] of Object.entries(expected)) {
      const html = readFileSync(new URL(route.slice(1)+'index.html', root), 'utf8');
      const packet = JSON.parse(html.match(/id="diary-authored-editions"[^>]*>(.*?)<\/script>/s)[1]);
      assert.deepEqual(packet, expected);
      assert.ok(html.includes(`<html lang="${lang}"`));
    }
  }
});

test('published Diary introductions, credits and the Cells aside belong to the displayed edition', () => {
  const cells = '2026-09-24-from-art-to-immortal-cells';
  const robotics = '2026-12-19-the-chatgpt-moment-for-robotics-may-look-like-a-garage';
  const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
  for (const [slug, locale, credit] of [
    [cells, 'article', '文 · 谢玢 · 日记保留对话中的提问、比喻与思想实验，不作为医学建议。'],
    [cells, 'en', 'By Robin Xie · A diary conversation, with questions, metaphors and speculative ideas preserved as conversation—not medical advice.'],
    [cells, 'zh-hant', '文 · 謝玢 · 日記保留對話中的提問、比喻與思想實驗，不作為醫學建議。'],
    [cells, 'ja', '文 · Robin Xie · 問い、比喩、思考実験をそのまま残した日記です。医学的な助言ではありません。'],
    ['2026-12-02-a-seat-for-warren', 'article', 'By Robin Xie · Inherit the soul, not the memory.'],
    ['2026-12-17-the-economics-of-wonder', 'article', 'Words and photographs by Robin Xie.'],
    [robotics, 'article', 'Words and photographs by Robin Xie · AI-assisted illustrations.'],
    [robotics, 'zh-hans', '文、摄影 · 谢玢　插画 · AI 辅助创作'],
    [robotics, 'zh-hant', '文、攝影 · 謝玢　插畫 · AI 輔助創作'],
  ]) {
    const source = read('src/content/diary/' + slug + '/' + locale + '.md');
    const excerpt = JSON.parse(source.match(/^excerpt: (.+)$/m)[1]);
    const route = new URL(JSON.parse(source.match(/^canonical: (.+)$/m)[1])).pathname;
    const html = read('dist' + route + 'index.html');
    assert.equal(html.match(/<p class="publication-intro"[^>]*>([^<]*)<\/p>/)?.[1], excerpt, route);
    assert.equal(html.match(/<footer class="publication-end"[^>]*>.*?<p[^>]*>([^<]*)<\/p>/s)?.[1], credit, route);
    assert.equal(html.includes('href="/intelligence/swarm-lab/"'), slug === cells, route);
    assert.ok(html.includes('href="/meaning/#diary"'), route);
  }
});
