import assert from 'node:assert/strict';
import test from 'node:test';
import { diaryPresentation } from '../../src/lib/diaryPresentation.ts';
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

test('a new Diary slug owns its excerpt and byline even with the Cells author and source', () => {
  const edition = {
    sourceId: '2027-01-01-a-new-horizon', source: 'owner-document',
    excerpt: 'A quiet walk above the harbour.', author: 'https://www.tideisun.com/robin#robin-xie',
  };
  assert.deepEqual(diaryPresentation(edition, 'en'), {
    intro: edition.excerpt, footerText: 'By Robin Xie', footerLinkLabel: 'Return to Diary →', isCells: false,
  });
  const byline = '文 · 阿青　摄影 · 小雨';
  assert.equal(diaryPresentation({ ...edition, byline }, 'zh-Hans').footerText, byline);
  assert.equal(diaryPresentation({ ...edition, author: 'https://iamrobin.ai/#person' }, 'zh-Hant').footerText, '文 · 謝玢');
  assert.equal(diaryPresentation({ ...edition, author: 'https://example.org/guest' }, 'en').footerText, '');
});
