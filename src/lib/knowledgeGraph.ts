/** A public-only projection. Never pass content bodies, filesystem paths or runtime state. */
export const sphereDomains = [
  ['identity', 'I', 'Identity', 'A life, still becoming.', '#dfb7c4'],
  ['asymmetry', 'A', 'Asymmetry', 'Where curiosity meets capital.', '#d6b77f'],
  ['meaning', 'M', 'Meaning', 'The things that make a life.', '#edcbb4'],
  ['research', 'R', 'Research', 'Questions brought into contact with reality.', '#a3c6d7'],
  ['ouroboros', 'O', 'Ouroboros', 'Notice. Think. Make something of it.', '#dba6b7'],
  ['binary', 'B', 'Binary', 'Books, ideas and an attention field.', '#b8b9d4'],
  ['intelligence', 'I', 'Intelligence', 'Small worlds. Larger possibilities.', '#a6c4b7'],
  ['network', 'N', 'Network', 'People, encounters and shared frontiers.', '#b9c4cf'],
] as const;
export type Domain = typeof sphereDomains[number][0];
export const MAX_SPHERE_NODES = 56;
export interface SphereNode { id: string; label: string; domain: Domain; url: string; summary: string; kind: 'domain' | 'page'; tags: string[]; }
export interface SphereGraph { nodes: SphereNode[]; edges: { source: string; target: string; kind: 'belongs_to' | 'playable_seed' }[]; }
interface Study { title: string; href?: string; question: string; maturity?: string; id?: string; week?: string; draft?: boolean; }
interface Seed { id: string; study?: string | null; play?: string | null; related?: boolean; }
export interface PublicEdition { title: string; canonical: string; excerpt: string; date: string; draft: boolean; }
export interface GraphInput { experiments: Study[]; studies: Study[]; seeds: Seed[]; councils: { title: string; slug: string; date: string }[]; editions: { domain: Domain; label: string; items: PublicEdition[] }[]; today: string; modelOlympicsPublic: boolean; }
function available(item: Study, today: string): boolean {
  if (item.draft) return false;
  if (!item.week) return true;
  const match = /^(\d{4})-W(\d{2})$/.exec(item.week);
  if (!match || +match[2] < 1 || +match[2] > 53) return false;
  const monday = new Date(Date.UTC(+match[1], 0, 4));
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7 + (+match[2] - 1) * 7);
  return monday.toISOString().slice(0, 10) <= today;
}
export function publicPath(url: string): string {
  const parsed = new URL(url, 'https://iamrobin.ai');
  if (parsed.origin !== 'https://iamrobin.ai' || parsed.search || !parsed.pathname.startsWith('/') || /(?:private|runtime|inbox|draft|\.\.)/i.test(decodeURIComponent(parsed.pathname))) throw new Error(`Not an eligible sphere destination: ${url}`);
  return parsed.pathname + parsed.hash;
}
export function buildKnowledgeGraph(input: GraphInput): SphereGraph {
  const nodes: SphereNode[] = [];
  const edges: SphereGraph['edges'] = [];
  const seen = new Map<string,string>();
  const isPublished = (item: Study): item is Study & { href: string } =>
    item.maturity === 'Empirical study' && typeof item.href === 'string' && available(item, input.today);
  const published = [...input.studies, ...input.experiments].filter(isPublished);
  const aliases:Record<Domain,string[]> = {identity:['身份','本真','アイデンティティ'],asymmetry:['非对称','非對稱','投資'],meaning:['意义','意義','意味'],research:['研究','リサーチ'],ouroboros:['衔尾蛇','銜尾蛇','信号','信號'],binary:['书籍','書籍','ポートフォリオ'],intelligence:['智能','智慧','知能'],network:['网络','網絡','ネットワーク']};
  const add = (id: string, label: string, domain: Domain, url: string, summary: string, kind: SphereNode['kind'] = 'page', parent: string = domain) => {
    const href = publicPath(url);
    if (seen.has(href)) return seen.get(href)!;
    seen.set(href,id);
    nodes.push({ id, label, domain, url: href, summary, kind, tags: [domain, kind,...aliases[domain]] });
    if (kind === 'page') edges.push({ source: parent, target: id, kind: 'belongs_to' });
    return id;
  };
  sphereDomains.forEach(([id, , label, summary]) => add(id, label, id, `/${id}/`, summary, 'domain'));
  add('about', 'The person behind the work', 'identity', '/about/', 'From deepwater engineering to a living laboratory.');
  add('workflow', 'How it all keeps moving', 'identity', '/workflow/', 'The daily, weekly and monthly threads of RobinOS.');
  add('public-record', 'People and public records', 'network', '/network/#engineering-record', 'Career chapters, conversations and independently linked records.');
  add('quant-lab', 'Quant Lab', 'asymmetry', '/asymmetry/quant_lab/', 'Ideas meet markets, controls and measured outcomes.');
  add('btc-cycle', 'Bitcoin Cycle Hypothesis', 'asymmetry', '/asymmetry/btc-cycle-hypothesis/', 'An evolving hypothesis, with evidence and limits.');
  add('black-friday', 'Black Friday Selloff', 'asymmetry', '/asymmetry/black-friday-selloff/', 'Which weekdays get the sharpest market moves?');
  add('btc-atlas', 'BTC Probability Atlas', 'asymmetry', '/asymmetry/btc_probability_atlas/', 'Explore scenarios instead of pretending to know the future.');
  add('flash-crash', 'Flash Crash Lab', 'asymmetry', '/asymmetry/flash-crash-lab/', 'What survives when the market stops behaving politely?');
  if (input.modelOlympicsPublic) add('model-olympics', 'Model Olympics', 'asymmetry', '/asymmetry/model-olympics/', 'Different computational minds meet the same frozen decisions.');
  add('bran-lab', 'Bran Lab', 'meaning', '/meaning/#bran-lab', 'Small worlds for a growing curiosity.');
  add('curiosity-arcade', 'Curiosity Arcade', 'meaning', '/meaning/Bran_lab/', 'Games for curious minds, made to be explored.', 'page', 'bran-lab');
  add('steal-an-egg', 'Steal an Egg', 'meaning', '/meaning/Bran_lab/basecamp-steal-an-egg-adventure/', 'An expedition, an alien egg and a little science along the way.', 'page', 'bran-lab');
  add('diary', 'Diary', 'meaning', '/meaning/#diary', 'Moments, questions and a life in its own words.');
  add('american-hong-kong', 'American in Hong Kong', 'meaning', '/meaning/diary/202609/2026-09-07-american-in-hong-kong/', 'A letter across places, friendships and the years in between.', 'page', 'diary');
  add('art-immortal-cells', 'From ART to Immortal Cells', 'meaning', '/meaning/diary/202609/2026-09-24-from-art-to-immortal-cells/en/', 'A conversation that wanders from cells to curiosity and emergence.', 'page', 'diary');
  add('research-council', 'Research Council', 'research', '/research/council/', 'How a human and AI minds pursue a question together.');
  for (const [id,href] of [['honest-agent','/research/honestagent/'],['signal-or-silence','/research/signal-or-silence/'],['portable-self','/research/portable-self/']]) {
    const study=published.find(item=>item.href===href);
    if(study) add(id,study.title,'research',href,study.question);
  }
  add('second-hand', 'The Second Hand', 'ouroboros', '/binary/coevolution/', 'Short plays on human–AI coevolution.');
  add('books', 'Books in the making', 'binary', '/binary/#books', 'Longer thoughts, still unfolding.');
  add('portfolio', 'An attention field', 'binary', '/binary/#portfolio', 'Subjects to study and connections to follow.');
  add('supply-chain', 'AI Supply Chain', 'intelligence', '/intelligence/supply-chain-map/', 'Follow the chips, the companies and the money.');
  add('swarm-lab', 'Eight Small Worlds', 'intelligence', '/intelligence/swarm-lab/', 'Change a rule. Watch a different world emerge.');
  add('agent-swarm', 'Agent Swarm Lab', 'intelligence', '/intelligence/agent-swarm/', 'Six worlds of coordination, memory and recovery.');
  add('aidc', 'AIDC 101', 'intelligence', '/intelligence/aidc101/', 'Build a data centre. Discover what constrains it.');
  add('attention', 'Attention Is All You Need', 'intelligence', '/intelligence/attention_all_you_need/', 'A visual biography of an idea.');
  add('hardware', 'Hardware field notes', 'intelligence', '/intelligence/hardware/', 'Compute, power and the clocks beneath AI.');
  // Bounded windows grow from the existing public programme, rather than a second registry.
  input.experiments.filter(item => item.id && available(item, input.today))
    .map(item => ({ item, seed: input.seeds.find(seed => seed.id === item.id && !seed.related && seed.play) }))
    .filter((entry): entry is { item: Study; seed: Seed & { play: string } } => typeof entry.seed?.play === 'string')
    .sort((a, b) => (b.item.week ?? '').localeCompare(a.item.week ?? '') || a.item.id!.localeCompare(b.item.id!))
    .slice(0, 3).forEach(({ item, seed }) => {
      const playId=add(`play-${item.id}`, `${item.title} · Play`, 'intelligence', seed.play, item.question);
      const study=published.find(study=>study.href===seed.study);
      if (study) {
        const studyId=add(`experiment-study-${item.id}`, study.title, 'research', study.href, study.question);
        edges.push({ source: studyId, target: playId, kind: 'playable_seed' });
      }
    });
  input.studies.filter(isPublished).slice(0, 4).forEach((item, index) => add(`study-${index}`, item.title, 'research', item.href, item.question));
  input.councils.filter(item => item.date <= input.today).slice(0, 1).forEach(item => add('open-council', 'Open Council', 'intelligence', `/intelligence/council/${item.slug}/`, item.title));
  for (const group of input.editions) {
    const item = [...group.items].filter(item => !item.draft && item.date <= input.today).sort((a, b) => b.date.localeCompare(a.date) || a.canonical.localeCompare(b.canonical))[0];
    if (item) add(`latest-${group.label.toLowerCase().replaceAll(' ', '-')}`, group.label, group.domain, item.canonical, item.title + ' — ' + item.excerpt);
  }
  const ids = new Set(nodes.map(node => node.id));
  if (ids.size !== nodes.length || nodes.length > MAX_SPHERE_NODES || edges.some(edge => !ids.has(edge.source) || !ids.has(edge.target))) throw new Error('Invalid or over-budget knowledge graph');
  return { nodes, edges: [...new Map(edges.map(edge=>[`${edge.source}:${edge.target}:${edge.kind}`,edge])).values()] };
}
