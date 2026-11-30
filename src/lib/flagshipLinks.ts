// Match explicit subject metadata/headlines, never broad labels such as “AI”.
export function flagshipLinks(topics: string[]) {
  const text = topics.join('\n');
  const links = [];
  if (/(?:\bAI[- ]infrastructure\b|\bAIDC\b|\bdata[- ]cent(?:er|re)s?\b|\bGPU\s+(?:power|cluster|campus)|\btransformer\s+(?:supply|lead|delivery)|AI\s*基础设施|AI\s*基礎設施|数据中心|資料中心|データセンター|AIインフラ)/iu.test(text)) {
    links.push({ path: '/intelligence/aidc101/', label: 'What determines an AI data center’s opening day? Explore AIDC 101.' });
  }
  if (/(?:\bswarms?\b|\bmulti[- ]agent\b|\bagent[- ](?:coordination|teams?|communication)\b|多智能体|多智能體|群体智能|群體智能|マルチエージェント|スウォーム)/iu.test(text)) {
    links.push({ path: '/intelligence/swarm-lab/', label: 'What holds a swarm together—and what does it stop seeing? Explore Swarm Lab.' });
  }
  return links;
}
