import type { CollectionEntry } from 'astro:content';

// The four opening bookmarks stay in the same order as the collection grows.
const favorites = [
  {
    slug: '2026-09-07-american-in-hong-kong',
    imprint: 'bird', focus: '36%', caption: 'A decade in a birthday reply',
    alt: 'A woman and a robin look across Victoria Harbour.',
    quote: 'Bin, where have you been?',
  },
  {
    slug: '2026-09-24-from-art-to-immortal-cells',
    imprint: 'ladder', focus: '46%', caption: 'A cell, a ladder and Teddy',
    alt: 'A girl sits beside translucent cells and a little ladder under a full moon.',
    quote: 'What is life? What is an agent?',
  },
  {
    slug: '2026-11-23-the-evolution-of-failure',
    imprint: 'sea', focus: '77%', caption: 'Twenty-three years under pressure',
    alt: 'A deepwater structure fades into a sunlit room with an open book.',
    quote: 'I do not dream of saving the world. I dream of helping build a world that does not need saving.',
  },
  {
    slug: '2026-12-15-the-evolution-of-agents-md',
    imprint: 'crocodile', focus: '50%', caption: 'A constitution for a company of one',
    alt: 'A crocodile in spectacles, a teddy bear, two robots and a woman tackle mountains of paperwork.',
    quote: 'I remain responsible for the strategic direction of the organization and approximately 98% of its scope creep.',
  },
] as const;

// Optional details for the book. Publication alone gives a new original its own spread.
const illustrations = [
  ...favorites,
  {
    slug: '2026-12-17-the-economics-of-wonder',
    imprint: 'mirrors', focus: '53%', caption: 'One ticket, a dozen Robins',
    alt: 'A visitor reflected over and over in a room of emerald mirrors in Macau.',
    quote: 'Who gets credit if I stay another night?',
  },
  {
    slug: '2026-12-10-operation-sovereign-capybara',
    imprint: 'capybara', focus: '54%', caption: 'Tea by the harbour at forty-two',
    alt: 'A capybara with a book and a cup of tea gazes at the lights across the harbour.',
    quote: 'How lovely it is to be alive. How delightful it is to be myself.',
  },
  {
    slug: '2026-12-02-a-seat-for-warren',
    imprint: 'chair', focus: '23%', caption: 'Eleven chairs and an empty journal',
    alt: 'An empty wooden chair at a sunlit table with an open book and a pair of spectacles.',
    quote: 'I think I will keep a seat for you.',
  },
  {
    slug: '2026-10-03-entry-c3875c0bcc',
    imprint: 'stone', focus: '33%', caption: 'The stone that laughed',
    alt: 'A rough stone reflected in still water beneath a flowering branch.',
    quote: '吾自为石，天地自如，安用汝之巧凿！',
  },
  {
    slug: '2026-09-30-entry-0d9fa64903',
    imprint: 'paths', focus: '52%', caption: 'Where the paths meet',
    alt: 'A figure stands at a fork in a path above a submerged world of machines.',
    quote: '道路分岔，主线汇流。',
  },
  {
    slug: '2026-09-28-who-am-i-model-olympics',
    imprint: 'lotus', focus: '34%', caption: 'A test for a missing memory',
    alt: 'A woman sees versions of herself in translucent spheres above water lilies.',
    quote: 'Who am I? Where did I come from? Where am I going?',
  },
  {
    slug: '2026-09-27-release-the-morpheus',
    imprint: 'gate', focus: '31%', caption: 'Twenty caffeinated agents',
    alt: 'A woman opens a tall gate onto a garden full of tiny worlds and flying creatures.',
    quote: 'Explore with chaos.',
  },
  {
    slug: '2026-09-26-what-does-teddy-see-in-me',
    imprint: 'butterfly', focus: '76%', caption: 'A portrait in conversation',
    alt: 'A woman reaches toward a butterfly as scenes from her life hang in the air.',
    quote: 'Why can’t this move?',
  },
  {
    slug: '2026-08-30-bran-six-sentence',
    imprint: 'penguin', focus: '30%', caption: 'Penguins, Bitcoin and a pencil',
    alt: 'A child and a parent consider six pieces of paper beside a robot vacuum.',
    quote: 'Okay, what are the six most important sentences?',
  },
  {
    slug: '2026-08-30-robin-s-gospel',
    imprint: 'blossom', focus: '78%', caption: 'A few lines to live by',
    alt: 'A woman stands among pink blossoms beside a river under a pale moon.',
    quote: 'I seek. I become. I AM.',
  },
] as const;

// Standalone archive imprints do not override article metadata or spread IDs.
const archiveImprints = {
  '2027-01-02-beyond-ten-thousand-mountains': 'wings',
  '2027-01-01-new-year-ghost-town': 'gate',
  '2026-12-31-the-river-remembers': 'rivers',
  '2026-12-30-the-house-as-the-bot': 'robot-arm',
  '2026-12-30-time-written-in-stone': 'stone',
  '2026-12-28-the-geometry-of-freedom': 'stone',
  '2026-12-28-the-day-we-did-nothing': 'capybara',
  '2026-01-21-he-was-just-early': 'blossom',
  '2026-02-13-until-we-meet-again': 'blossom',
  '2026-06-23-chengdu-revisited': 'rivers',
  '2026-02-17-no-butt-let-it-go': 'ski-circle',
  '2026-04-04-tracing-my-root': 'blossom',
  '2026-04-07-four-generations-beneath-one-sky': 'jiangnan-bridge',
  '2026-12-19-the-chatgpt-moment-for-robotics-may-look-like-a-garage': 'robot-arm',
  '2026-12-20-event-horizon': 'horizon',
  '2026-12-21-an-infinite-interior': 'cavern',
  '2026-10-05-the-republic-of-mushrooms': 'mushrooms',
  '2026-12-23-the-art-of-baroque': 'baroque',
  '2026-12-24-where-the-rivers-remember': 'rivers',
  '2026-12-25-out-of-the-sandbox': 'sandbox',
  '2026-12-26-a-hundred-wings': 'wings',
  '2026-12-27-in-our-own-image': 'reflection',
} as const;

export type DiaryMotif = (typeof illustrations)[number]['imprint'] | (typeof archiveImprints)[keyof typeof archiveImprints] | 'book';
const imprints = new Map<string, DiaryMotif>(Object.entries(archiveImprints));
const art = new Map<string, (typeof illustrations)[number]>(illustrations.map(item => [item.slug, item]));

export function getDiaryFolio(entries: CollectionEntry<'diary'>[]) {
  const published = entries.filter(({ data }) => !data.draft);
  const editions = new Map(published.map(entry => [entry.id, entry]));
  const archive = published
    .filter(({ data }) => !data.originalLanguage || data.inLanguage === data.originalLanguage)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map(original => {
      const slug = original.id.split('/')[0];
      const plate = art.get(slug);
      // Use the published English edition for both the book and the archive; keep the original URL intact.
      const edition = editions.get(slug + '/en') ?? original;
      const { title, hero, date, canonical, inLanguage, excerpt } = edition.data;
      const label = title.replace(/^\p{Extended_Pictographic}\uFE0F?\s+/u, '').replace(' ❓', '? ');
      const lang = inLanguage === 'und' ? (/\p{Script=Han}/u.test(label) ? 'zh-Hans' : 'en') : inLanguage;
      const imprint: DiaryMotif = plate?.imprint ?? imprints.get(slug) ?? 'book';
      return {
        slug, date, hero, label, lang, imprint, href: new URL(canonical).pathname,
        id: plate ? imprint : 'diary-' + slug,
        title, originalHref: new URL(original.data.canonical).pathname,
        focus: plate?.focus ?? '50%',
        caption: plate?.caption ?? 'Robin’s Diary', alt: plate?.alt ?? '',
        quote: plate && edition.body?.includes(plate.quote) ? plate.quote : undefined,
        excerpt,
      };
    });
  const opening = favorites.flatMap(({ slug }) => archive.filter(entry => entry.slug === slug));
  const pages = [...opening, ...archive.filter(entry => !opening.includes(entry))];
  return { archive, pages };
}
