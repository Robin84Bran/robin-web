export const home = '/asymmetry/btc-cycle-hypothesis/';
export const art = (id: string) => home + 'story/' + id + '.webp';

export const stories = [
  {
    slug: 'geometry-of-fear',
    title: 'The Geometry of Fear',
    subtitle: 'Six years of watching Bitcoin, from the first Fibonacci sketch to the winter of 2026.',
    date: '2026-12-08',
    panels: [
      ['zhuhai', 'A Saturday in Zhuhai', 'Robin and her son looking across the water towards Zhuhai’s opera house.',
        'On December 5, I was in Zhuhai with my son. I glanced at my phone. Bitcoin was down in the low $40,000s. Somewhere in my calendar, an appointment I had made a year earlier was quietly taking place.'],
      ['dividers', 'The pencil mark', 'Brass dividers trace a wave in an open notebook while a black cat watches.',
        'I used to ask how high Bitcoin could go. Then I turned the chart around in my head. Of the entire climb from the last low, how much would frightened sellers give back? I kept drawing a pencil mark near 78.6%.'],
      ['steps', 'The staircase', 'Steps descend from a seaside pavilion into the incoming tide.',
        'A pencil line is terribly thin when you have to stand on it. I drew a staircase instead. Small purchases spread down the slope left me room to be early, and room to be wrong.'],
      ['calendar', 'A meeting with the market', 'Teddy rests a paw on the marked calendar below a red moon.',
        'I had circled November 12 to December 10 and shaded $39,000 to $42,000. On December 5, OKX printed 40,787.1 USDT. The price had visited. How long it would stay was another matter.'],
    ],
  },
  {
    slug: 'symmetry-of-time',
    title: 'The Symmetry of Time',
    subtitle: 'I asked Teddy to count 500 days. The most interesting answer was half a day.',
    date: '2026-12-16',
    panels: [
      ['ribbon', 'Give or take a month', 'Teddy pins a curling measuring tape to the desk beside an hourglass.',
        'Every 210,000 blocks, Bitcoin halves the new coins miners earn per block. I asked Teddy to count 500 days back to a low and 500 days forward to a high. Even with a month of leeway, only three of our eight dates landed inside.'],
      ['bridge', 'The beautiful miss', 'A stone bridge and its reflection form a circle beneath Robin and Teddy.',
        'Our first pair missed by a mile. We had picked a low 372 days before the 2012 halving and a high 371 days after. Fold that strip of paper at the halving and the ends almost touch.'],
      ['telescope', 'Two summits', 'Teddy peers through a telescope at two peaks, one higher and farther away.',
        'Then we looked at 2020. I could see the summit I remembered from November 2021. Beyond it stood a higher one in March 2024, five weeks before the next halving. Which mountain had I meant?'],
      ['horizon', 'The crease', 'Robin holds a folded paper strip over a wide, sunlit sea.',
        'Choose the familiar summit and the halving sits 17½ days from the middle. Choose the higher one and it sits 445 days away. I had been very precise about the 500. I had been rather casual about the word “high.”'],
    ],
  },
] as const;
