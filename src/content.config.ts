import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const dailyBriefing = defineCollection({
  loader: glob({ pattern: '**/article.md', base: './src/content/daily-briefing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    section: z.literal('Ouroboros'),
    series: z.literal('Daily Briefing'),
    tags: z.array(z.string()),
    keywords: z.array(z.string()),
    excerpt: z.string(),
    hero: z.string(),
    ogImage: z.string(),
    canonical: z.url(),
    author: z.url(),
    inLanguage: z.string(),
    draft: z.boolean().default(false),
    sourceMode: z.enum(['scheduled_chatgpt', 'telegram_robin_source', 'fallback_research', 'autonomous_research']),
    fallbackReason: z.string().optional(),
  }),
});

const dailyBriefingTranslation = defineCollection({
  loader: glob({ pattern: '**/{zh-hans,zh-hant,ja}.md', base: './src/content/daily-briefing' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    section: z.literal('Ouroboros'),
    series: z.literal('Daily Briefing'),
    tags: z.array(z.string()),
    keywords: z.array(z.string()),
    excerpt: z.string(),
    hero: z.string(),
    ogImage: z.string(),
    canonical: z.url(),
    author: z.url(),
    inLanguage: z.enum(['zh-Hans', 'zh-Hant', 'ja']),
    languageSlug: z.enum(['zh-hans', 'zh-hant', 'ja']),
    translationOf: z.url(),
    draft: z.boolean().default(false),
    sourceMode: z.enum(['scheduled_chatgpt', 'telegram_robin_source', 'fallback_research', 'autonomous_research']),
    fallbackReason: z.string().optional(),
  }),
});

const actionItem = defineCollection({
  loader: glob({ pattern: '**/article.md', base: './src/content/action-item' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    section: z.literal('Ouroboros'),
    series: z.literal('Daily Action Item'),
    tags: z.array(z.string()),
    keywords: z.array(z.string()),
    categories: z.array(z.string()),
    excerpt: z.string(),
    hero: z.string(),
    ogImage: z.string(),
    canonical: z.url(),
    author: z.url(),
    inLanguage: z.literal('en'),
    draft: z.boolean().default(false),
    sourceAction: z.string(),
    ledgerId: z.string(),
  }),
});

const actionItemTranslation = defineCollection({
  loader: glob({ pattern: '**/{zh-hans,zh-hant,ja}.md', base: './src/content/action-item' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    section: z.literal('Ouroboros'),
    series: z.literal('Daily Action Item'),
    tags: z.array(z.string()),
    keywords: z.array(z.string()),
    categories: z.array(z.string()),
    excerpt: z.string(),
    hero: z.string(),
    ogImage: z.string(),
    canonical: z.url(),
    author: z.url(),
    inLanguage: z.enum(['zh-Hans', 'zh-Hant', 'ja']),
    languageSlug: z.enum(['zh-hans', 'zh-hant', 'ja']),
    translationOf: z.url(),
    draft: z.boolean().default(false),
    sourceAction: z.string(),
    ledgerId: z.string(),
  }),
});

const blogFields = {
  title: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date(),
  section: z.literal('Ouroboros'),
  series: z.literal('Blog'),
  lane: z.enum(['BUILD', 'INVEST', 'JOY']),
  archiveStatus: z.enum(['PRESENT', 'PIPELINE']).optional(),
  tags: z.array(z.string()),
  keywords: z.array(z.string()),
  categories: z.array(z.string()),
  excerpt: z.string(),
  hero: z.string(),
  ogImage: z.string(),
  canonical: z.url(),
  author: z.url(),
  draft: z.boolean().default(false),
  mediumUrl: z.url().nullable().optional(),
  linkedinUrl: z.url().nullable().optional(),
};

const blog = defineCollection({
  loader: glob({ pattern: '**/article.md', base: './src/content/blog' }),
  schema: z.object({
    ...blogFields,
    inLanguage: z.literal('en'),
    sourceDossier: z.string(),
    voiceCheck: z.literal('PASS'),
  }),
});

const blogTranslation = defineCollection({
  loader: glob({ pattern: '**/{zh-hans,zh-hant,ja}.md', base: './src/content/blog' }),
  schema: z.object({
    ...blogFields,
    inLanguage: z.enum(['zh-Hans', 'zh-Hant', 'ja']),
    languageSlug: z.enum(['zh-hans', 'zh-hant', 'ja']),
    translationOf: z.url(),
    sourceDossier: z.string(),
    voiceCheck: z.literal('PASS'),
  }),
});

const diary = defineCollection({
  loader: glob({ pattern: '**/{article,en,zh-hans,zh-hant,ja}.md', base: './src/content/diary' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date(),
    section: z.literal('Meaning'),
    series: z.literal('Diary'),
    excerpt: z.string(),
    hero: z.string(),
    ogImage: z.string(),
    canonical: z.url(),
    author: z.url(),
    byline: z.string().trim().min(1).optional(),
    inLanguage: z.string(),
    source: z.enum(['telegram', 'owner-document']),
    originalLanguage: z.enum(['en', 'zh-Hans', 'zh-Hant', 'ja']).optional(),
    translationReview: z.literal('PASS').optional(),
    sourceId: z.string(),
    bodySha256: z.string().regex(/^[a-f0-9]{64}$/),
    draft: z.boolean().default(false),
  }).refine((data) => !data.originalLanguage || data.inLanguage === data.originalLanguage || data.translationReview === 'PASS', {
    message: 'A translated diary edition requires completed native editorial review.',
    path: ['translationReview'],
  }),
});

const network = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/network' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    eyebrow: z.string(),
    path: z.string(),
    locale: z.enum(['en', 'zh-Hans', 'zh-Hant', 'ja']),
    translationReview: z.enum(['PASS']).optional(),
  }),
});

const dailySpecial = defineCollection({
  loader: glob({ pattern: '**/{article,zh-hans,zh-hant,ja}.md', base: './src/content/daily-special' }),
  schema: z.object({
    ...blogFields,
    series: z.literal('Daily Special'),
    lane: z.literal('RESEARCH'),
    inLanguage: z.enum(['en', 'zh-Hans', 'zh-Hant', 'ja']),
    translationReview: z.literal('PASS'),
    sourceSignal: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(6), z.literal(7), z.literal(8)]),
    researchScope: z.string().min(20),
    artifactSha256: z.string().regex(/^[a-f0-9]{64}$/),
    evidenceSources: z.array(z.url()).min(1),
    editionSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
    originalArticle: z.url().optional(),
  }),
});

const binaryStory = defineCollection({
  loader: glob({ pattern: '**/{article,zh-hans,zh-hant,ja}.md', base: './src/content/binary-stories' }),
  schema: z.object({
    title: z.string(), storySlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    date: z.coerce.date(), updated: z.coerce.date(), lane: z.enum(['BUILD','INVEST','JOY']),
    excerpt: z.string(), hero: z.string(), ogImage: z.string(), keywords: z.array(z.string()),
    canonical: z.url(), inLanguage: z.enum(['en','zh-Hans','zh-Hant','ja']),
    sourceSpecial: z.url(), sourceArtifactSha256: z.string().regex(/^[a-f0-9]{64}$/),
    carouselPdf: z.string().regex(/^\/carousels\/[a-z0-9-]+\.pdf$/),
    carouselCaption: z.string().regex(/^\/carousels\/[a-z0-9-]+\.txt$/),
    carouselPages: z.number().int().min(6).max(12),
    translationReview: z.literal('PASS'), draft: z.boolean().default(false),
  }),
});

export const collections = {
  binaryStory,
  dailySpecial,
  dailyBriefing,
  dailyBriefingTranslation,
  actionItem,
  actionItemTranslation,
  blog,
  blogTranslation,
  diary,
  network,
};
