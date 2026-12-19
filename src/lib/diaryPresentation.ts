import type { CollectionEntry } from 'astro:content';

type Edition = Pick<CollectionEntry<'diary'>['data'], 'sourceId' | 'source' | 'excerpt' | 'author' | 'byline'>;
type Localized = Record<string, string>;

const cells = '2026-09-24-from-art-to-immortal-cells';
const robinIds = new Set(['https://iamrobin.ai/#person', 'https://www.tideisun.com/robin#robin-xie']);
const labels: Record<string, { byline: string; back: string }> = {
  en: { byline: 'By Robin Xie', back: 'Return to Diary →' },
  'zh-Hans': { byline: '文 · 谢玢', back: '返回日记 →' },
  'zh-Hant': { byline: '文 · 謝玢', back: '返回日記 →' },
  ja: { byline: '文 · Robin Xie', back: '日記に戻る →' },
};

// These editions predate byline metadata. Photo and art credits belong only to the
// editions that explicitly gave them, never to an author or intake channel.
const legacyBylines: Record<string, Localized> = {
  '2026-12-17-the-economics-of-wonder': { en: 'Words and photographs by Robin Xie.' },
  '2026-12-19-the-chatgpt-moment-for-robotics-may-look-like-a-garage': {
    en: 'Words and photographs by Robin Xie · AI-assisted illustrations.',
    'zh-Hans': '文、摄影 · 谢玢　插画 · AI 辅助创作',
    'zh-Hant': '文、攝影 · 謝玢　插畫 · AI 輔助創作',
  },
};

const notes: Record<string, Localized> = {
  [cells]: {
    en: 'A diary conversation, with questions, metaphors and speculative ideas preserved as conversation—not medical advice.',
    'zh-Hans': '日记保留对话中的提问、比喻与思想实验，不作为医学建议。',
    'zh-Hant': '日記保留對話中的提問、比喻與思想實驗，不作為醫學建議。',
    ja: '問い、比喩、思考実験をそのまま残した日記です。医学的な助言ではありません。',
  },
  '2026-11-23-the-evolution-of-failure': {
    en: 'English and Chinese texts supplied by Robin. Japanese translation reviewed against the English original.',
    'zh-Hans': '英文与中文由 Robin 提供，日文译本已对照英文原文审校。',
    ja: '英語版と中国語版はRobinによる原稿です。日本語訳は英語原文と照合して確認しています。',
  },
  '2026-12-02-a-seat-for-warren': {
    en: 'Inherit the soul, not the memory.',
    'zh-Hans': '继承灵魂，而非记忆。',
    'zh-Hant': '繼承靈魂，而非記憶。',
  },
  '2026-12-10-operation-sovereign-capybara': {
    en: 'Three editions supplied by Robin.',
    'zh-Hans': '三个语言版本均由 Robin 提供。',
    ja: '三つの言語版はすべてRobinによる原稿です。',
  },
  '2026-12-15-the-evolution-of-agents-md': {
    en: 'An original AI-assisted illustration of a constitutional amendment in progress.',
    'zh-Hans': '修宪进行时 · AI 辅助原创插画',
    'zh-Hant': '修憲進行時 · AI 輔助原創插畫',
    ja: '憲法改正、ただいま進行中。AIと制作したオリジナルイラスト。',
  },
};

export function diaryPresentation(edition: Edition, language: string) {
  const { sourceId, author, excerpt } = edition;
  const label = labels[language] ?? labels.en;
  const byline = edition.byline ?? legacyBylines[sourceId]?.[language]
    ?? (robinIds.has(author) ? label.byline : undefined);
  const note = notes[sourceId]?.[language]
    ?? (edition.source === 'telegram' ? 'Original text preserved. Use 🌐 for automatic translation.' : undefined);
  return {
    intro: excerpt,
    footerText: [byline, note].filter(Boolean).join(' · '),
    footerLinkLabel: label.back,
    isCells: sourceId === cells,
  };
}
