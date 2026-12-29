---
title: "The zero that halved an average"
storySlug: "the-zero-that-halved-an-average"
date: "2026-12-28"
updated: "2026-12-29"
lane: "BUILD"
excerpt: "A Christmas Eve ETF figure, an empty cell and a small experiment you can try before the kettle boils."
hero: "/binary-stories/the-zero-that-halved-an-average/hero.webp"
ogImage: "/binary-stories/the-zero-that-halved-an-average/og.webp"
keywords: ["Excel", "ETF flows", "missing data", "arithmetic mean", "Bitcoin", "Ether"]
canonical: "https://iamrobin.ai/binary/stories/the-zero-that-halved-an-average/"
inLanguage: "en"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261228/special/"
sourceArtifactSha256: "7461c78a0cfd1acca5bfbc523570cfe897161083c9e9e15a3c010000dfdb371a"
carouselPdf: "/carousels/the-zero-that-halved-an-average.pdf"
carouselCaption: "/carousels/the-zero-that-halved-an-average.txt"
carouselPages: 6
draft: false
---

Open a blank sheet in Excel. Type `318.1` in A1. Leave A2 alone. In B1, enter `=AVERAGE(A1:A2)`.

You get 318.1.

Now put a zero in A2.

**159.05.** Half the average has disappeared. You can bring it all back with the Delete key.

Where did the first number come from? And who supplied the second?

## Monday morning in Hong Kong

At 10:33 a.m. on December 28, 2026, it was still Sunday night in New York. The latest complete figures in our holiday study came from Christmas Eve. Farside showed US spot [Bitcoin ETFs](https://farside.co.uk/BTC/) taking in a net $281.7 million and [Ether ETFs](https://farside.co.uk/ETH/) another $36.4 million.

Together, that made **$318.1 million for one day**. A1, in millions of dollars.

A2 was a little square of real estate reserved for Monday. It already had a date. The number was due later.

We gave it one.

[Excel’s averaging rule](https://support.microsoft.com/en-us/excel/functions/average-function) is wonderfully literal. An empty cell sits out. A zero gets a vote. The sum stayed put, the number of votes doubled, and a perfectly good formula produced a perfectly convincing story about a slowdown.

## The trickier zero

Suppose Monday’s completed figures had actually shown zero net flow. The very same $159.05 million would have been the right two-day average. The two versions of B1 would look identical. Only one would have a second daily report behind it.

Try one last thing. Put `=COUNT(A1:A2)` in C1. It says two. Point to the two daily reports.

That second one is surprisingly hard to find on a Sunday night.

Clear A2. The little **1** beside the average is the part of this story worth keeping.
