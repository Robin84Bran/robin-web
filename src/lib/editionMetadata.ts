/** Plain text for metadata only; never modifies the published source. */
export function metadataText(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, '')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function clip(value: string, limit: number, language: string): string {
  const chars = Array.from(value);
  if (chars.length <= limit) return value;
  let result = chars.slice(0, limit - 1).join('').trimEnd();
  // Avoid cutting an English word when a nearby word boundary is available.
  if (language === 'en' && result.lastIndexOf(' ') > result.length * 0.6) {
    result = result.slice(0, result.lastIndexOf(' '));
  }
  return result.replace(/[\s,;:|｜—–-]+$/u, '') + '…';
}

export function editionDescription(input: {
  date: string;
  language: string;
  kind: 'briefing' | 'actions';
  headlines: string[];
  fallback: string;
}): string {
  const limit = input.language === 'en' ? 155 : 80;
  const label = input.kind === 'actions'
    ? ({ en: 'Actions', 'zh-Hans': '行动', 'zh-Hant': '行動', ja: '行動' }[input.language] ?? 'Actions')
    : ({ en: 'Signals', 'zh-Hans': '信号', 'zh-Hant': '訊號', ja: 'シグナル' }[input.language] ?? 'Signals');
  const prefix = `${input.date} ${label}: `;
  const headlines = input.headlines.slice(0, 2).map(metadataText).filter(Boolean);
  if (!headlines.length) return prefix + clip(metadataText(input.fallback), limit - Array.from(prefix).length, input.language);
  const separator = ' · ';
  let remaining = limit - Array.from(prefix).length - (headlines.length - 1) * separator.length;
  // Reserve room for each topic, returning unused space from short headlines.
  const parts = headlines.map((headline, index) => {
    const budget = Math.floor(remaining / (headlines.length - index));
    const part = clip(headline, budget, input.language);
    remaining -= Array.from(part).length;
    return part;
  });
  return prefix + parts.join(separator);
}

export function briefingHeadlines(body: string): string[] {
  return [...body.matchAll(/^##\s+\d+[.)、．]?\s*(.+)$/gm)].map((match) => {
    // Editions use either a pipe or a colon between category and story title.
    return match[1].replace(/^.*?[|｜：:]\s*/, '').trim();
  });
}

/** Resolve legacy und entries from visible text; explicit language always wins. */
export function diaryLanguage(language: string, body: string, originalLanguage?: string): string {
  if (language && language !== 'und') return language;
  if (originalLanguage) return originalLanguage;
  const text = metadataText(body);
  const han = (text.match(/\p{Script=Han}/gu) ?? []).length;
  const words = (text.match(/[A-Za-z]+/g) ?? []).length;
  if ((text.match(/[\p{Script=Hiragana}\p{Script=Katakana}]/gu) ?? []).length > 10) return 'ja';
  if (han > words) {
    const simplified = (text.match(/[这来从们为与发学体无见说时会开关实]/g) ?? []).length;
    const traditional = (text.match(/[這來從們為與發學體無見說時會開關實]/g) ?? []).length;
    return simplified > traditional ? 'zh-Hans' : traditional > simplified ? 'zh-Hant' : 'zh';
  }
  if (words > 10) return 'en';
  throw new Error('Cannot infer language for legacy diary entry');
}
