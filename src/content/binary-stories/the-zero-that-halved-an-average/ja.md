---
title: "ゼロをひとつ入れたら、平均が半分になった"
storySlug: "the-zero-that-halved-an-average"
date: "2026-12-28"
updated: "2026-12-29"
lane: "BUILD"
excerpt: "クリスマスイブのETF資金流入額と、空っぽのセルがひとつ。お湯が沸くまでの間に、Excelで試せる小さな実験です。"
hero: "/binary-stories/the-zero-that-halved-an-average/hero.webp"
ogImage: "/binary-stories/the-zero-that-halved-an-average/og.webp"
keywords: ["Excel", "ETF資金フロー", "欠損値", "平均値", "ビットコイン", "イーサ"]
canonical: "https://iamrobin.ai/binary/stories/the-zero-that-halved-an-average/ja/"
inLanguage: "ja"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261228/special/"
sourceArtifactSha256: "7461c78a0cfd1acca5bfbc523570cfe897161083c9e9e15a3c010000dfdb371a"
carouselPdf: "/carousels/the-zero-that-halved-an-average.pdf"
carouselCaption: "/carousels/the-zero-that-halved-an-average.txt"
carouselPages: 6
draft: false
---

Excelで新しいシートを開いて、A1に `318.1` と入力します。A2は空けたまま、B1に `=AVERAGE(A1:A2)` と入れてください。

答えは318.1。

今度はA2にゼロをひとつ。

**159.05。** 平均が半分になりました。A2のゼロを消せば、消えた半分がそっくり戻ってきます。

最初の数字はどこから来たのでしょう。では、ふたつ目は？

## 香港、月曜の朝

2026年12月28日、香港時間の午前10時33分。ニューヨークはまだ日曜の夜でした。休日を挟んだ資金の動きを調べていたこの時点で、直近の数字が出そろっていたのはクリスマスイブの分まででした。

Farsideの集計によると、米国の現物[ビットコインETF](https://farside.co.uk/BTC/)に2億8,170万ドル、現物[イーサETF](https://farside.co.uk/ETH/)に3,640万ドルの純流入がありました。

合わせて**一日で3億1,810万ドル**。百万ドル単位にすると、A1の318.1です。

A2は月曜日の指定席。日付は決まっていても、数字はまだ届いていません。

そこにゼロを入れたのは、私たちです。

[Excelの平均の取り方](https://support.microsoft.com/en-us/excel/functions/average-function)は律儀です。空欄なら棄権。ゼロなら一票。合計額はそのままでも、票数が倍になりました。平均だけを見ると、いかにも資金の流入が鈍ったように見えます。

## 本当にゼロだったら

仮に月曜日の集計が終わり、流入と流出がぴたりと釣り合ったとします。その場合、二日間の平均純流入額は確かに1億5,905万ドルです。B1をいくら眺めても、ふたつのゼロの見分けはつきません。

最後に、C1に `=COUNT(A1:A2)` と入れてみましょう。答えは2。では、その二日分の集計表を並べてみてください。

日曜の夜に二枚目を探すのは、なかなかの難題です。

A2を空欄に戻します。平均の隣に残る小さな **1** 。このシートでいちばん大切にしたい数字です。
