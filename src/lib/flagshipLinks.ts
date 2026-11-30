import { metadataText } from './editionMetadata.ts';

// Only edition-specific titles and section headlines enter the matcher.
// Strip numbered signal categories so a category cannot trigger a link.
export function flagshipHeadlines(title: string, body: string): string[] {
  return [title, ...[...body.matchAll(/^#{2,6}\s+(.+)$/gm)].map(match =>
    match[1].replace(/^\d+[.)、．]?\s+/, '').replace(/^.*?[|｜]\s*/, '')
  )].map(metadataText).filter(Boolean);
}

export const flagshipLabels = {
  en: { heading: 'Related work', aidc: 'What determines an AI data center’s opening day? Explore AIDC 101.', swarm: 'What holds a swarm together—and what does it stop seeing? Explore Swarm Lab.' },
  'zh-Hans': { heading: '相关作品', aidc: '什么决定 AI 数据中心何时投运？探索 AIDC 101。', swarm: '什么让智能体群协同，又让它看不见什么？探索 Swarm Lab。' },
  'zh-Hant': { heading: '相關作品', aidc: '什麼決定 AI 資料中心何時投運？探索 AIDC 101。', swarm: '什麼讓智能體群協同，又讓它看不見什麼？探索 Swarm Lab。' },
  ja: { heading: '関連作品', aidc: 'AIデータセンターの稼働開始日は何で決まる？AIDC 101で探る。', swarm: '群れをつなぐものは何か。そして何が見えなくなるのか？Swarm Labで探る。' },
};

export function flagshipLocale(language: string) {
  return Object.hasOwn(flagshipLabels, language) ? language as keyof typeof flagshipLabels : 'en';
}
export function flagshipLinks(topics: string[], language = 'en') {
  const labels = flagshipLabels[flagshipLocale(language)];
  const links = [];
  if (topics.some(text => /(?:\bAIDC\b|\bdata[- ]cent(?:er|re)s?\b|\bGPU\s+(?:power|cluster|campus)|\btransformer\s+(?:supply|lead|delivery)|数据中心|資料中心|データセンター)/iu.test(text))) {
    links.push({ path: '/intelligence/aidc101/', label: labels.aidc });
  }
  if (topics.some(text => /(?:\bswarms?\b|\bmulti[- ]agent\b|\bagent[- ](?:coordination|teams?|communication)\b|多智能体|多智能體|群体智能|群體智能|マルチエージェント|スウォーム)/iu.test(text))) {
    links.push({ path: '/intelligence/swarm-lab/', label: labels.swarm });
  }
  return links;
}
