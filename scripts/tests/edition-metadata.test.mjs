import assert from 'node:assert/strict';
import test from 'node:test';
import { getDiaryFolio } from '../../src/lib/diaryFolio.ts';
import { briefingHeadlines, diaryLanguage, editionDescription } from '../../src/lib/editionMetadata.ts';

test('extracts story headlines across historical heading formats', () => {
  assert.deepEqual(briefingHeadlines('## 1. Models | **A real launch**\n## 2. 机器人｜[Factory trial](https://example.com)\n## 3. 前沿：OpenAI changes access\n## Sources'), ['**A real launch**', '[Factory trial](https://example.com)', 'OpenAI changes access']);
});

test('date, two topics and Unicode limits survive long multilingual headlines', () => {
  for (const language of ['en', 'zh-Hans', 'zh-Hant', 'ja']) {
    const description = editionDescription({date:'2026-11-30', language, kind:'briefing', headlines:['Alpha ' + 'long '.repeat(100), 'Beta ' + '長😀'.repeat(100)], fallback:''});
    assert.ok(description.startsWith('2026-11-30'));
    assert.ok(description.includes('Alpha') && description.includes('Beta'));
    assert.ok(Array.from(description).length <= (language === 'en' ? 155 : 80));
    assert.ok(!/[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(description));
  }
});

test('distinguishes dates and action/briefing pages, cleans Markdown, supports fallback', () => {
  const input = {date:'2026-11-30', language:'en', kind:'briefing', headlines:['[OpenAI](https://example.com) **launches**', '`Robots` work'], fallback:'Fallback'};
  assert.equal(editionDescription(input), '2026-11-30 Signals: OpenAI launches · Robots work');
  assert.notEqual(editionDescription(input), editionDescription({...input, date:'2026-11-29'}));
  assert.notEqual(editionDescription(input), editionDescription({...input, kind:'actions'}));
  assert.equal(editionDescription({...input, headlines:[]}), '2026-11-30 Signals: Fallback');
});

test('resolves legacy diary text without overruling explicit metadata or guessing ambiguous text', () => {
  assert.equal(diaryLanguage('und', 'This is an English diary with more than ten words about engineering and freedom.'), 'en');
  assert.equal(diaryLanguage('und', '从海洋与海底工程，到金融科技；从创业实践，到资本配置。'), 'zh-Hans');
  assert.equal(diaryLanguage('und', 'これは日本語の日記です。学びながら新しい世界を見つけます。'), 'ja');
  assert.equal(diaryLanguage('und', '從海洋與海底工程，到金融科技；從創業實踐，到資本配置。'), 'zh-Hant');
  assert.equal(diaryLanguage('zh-Hant', 'English text'), 'zh-Hant');
  assert.equal(diaryLanguage('und', '', 'zh-Hans'), 'zh-Hans');
  assert.throws(() => diaryLanguage('und', ''), /Cannot infer/);
});

test('Diary book and archive prefer a published English edition without changing any locale URL', () => {
  const base = 'https://iamrobin.ai/meaning/diary/202601/2026-01-21-test/';
  const entry = (id, title, inLanguage, originalLanguage, canonical, draft = false) => ({
    id, body: '', data: {title, inLanguage, originalLanguage, canonical, draft,
      hero: '/cover.webp', date: new Date('2026-01-21'), excerpt: title}
  });
  const chinese = entry('2026-01-21-test/article', '🌸 花落东京', 'zh-Hans', 'zh-Hans', base);
  const english = entry('2026-01-21-test/en', '🌸 He Was Just Early', 'en', 'zh-Hans', base + 'en/');
  const japanese = entry('2026-01-21-test/ja', '🌸 東京、花の散るころ', 'ja', 'zh-Hans', base + 'ja/');
  const {archive, pages} = getDiaryFolio([chinese, english, japanese]);
  assert.equal(archive.length, 1);
  assert.equal(archive[0].title, english.data.title);
  assert.equal(archive[0].href, new URL(english.data.canonical).pathname);
  assert.equal(archive[0].originalHref, new URL(chinese.data.canonical).pathname);
  assert.equal(archive[0].lang, 'en');
  assert.equal(pages[0].href, archive[0].href);
  assert.equal(chinese.data.canonical, base);
  assert.equal(japanese.data.canonical, base + 'ja/');
  const fallback = getDiaryFolio([chinese, {...english, data: {...english.data, draft: true}}, japanese]).archive[0];
  assert.equal(fallback.title, chinese.data.title);
  assert.equal(fallback.href, new URL(base).pathname);
  const originalEnglish = entry('2026-01-21-test/article', 'An English original', 'en', 'en', base);
  assert.equal(getDiaryFolio([originalEnglish]).archive[0].href, new URL(base).pathname);
});
