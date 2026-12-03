---
title: "報酬は終わった。それでも見積もりは改善した。"
storySlug: "the-reward-ended-the-quote-improved"
date: "2026-12-03"
updated: "2026-12-03"
lane: "INVEST"
excerpt: "トークン化株式のキャンペーンが期限を迎えた後、1,000 USDG の見積もりは大きく改善した。この逆転は、流動性の検証に報酬カレンダー全体が必要な理由を示す。"
hero: "/binary-stories/the-reward-ended-the-quote-improved/hero.webp"
ogImage: "/binary-stories/the-reward-ended-the-quote-improved/og.webp"
keywords: ["トークン化株式", "市場流動性", "xStocks", "OKX", "Uniswap V3", "価格インパクト"]
canonical: "https://iamrobin.ai/binary/stories/the-reward-ended-the-quote-improved/ja/"
inLanguage: "ja"
translationReview: "PASS"
sourceSpecial: "https://iamrobin.ai/ouroboros/202612/20261203/special/"
sourceArtifactSha256: "1e16db78bd2616dc37b98ae0ecb90c2b826fe18cc30c54bf119b8ac9680735ae"
carouselPdf: "/carousels/the-reward-ended-the-quote-improved.pdf"
carouselCaption: "/carousels/the-reward-ended-the-quote-improved.txt"
carouselPages: 7
draft: false
---

12月1日07:00 UTC、ある流動性キャンペーンが公表された期限を迎えた。

期限の5分前、X Layer上のUniswap V3プールでは、1,000 USDGで約3.86457のラップドTake-Two xStockを受け取る見積もりだった。5分後も、その数字はまったく同じだった。

驚きは2日後に現れた。

同じ1,000 USDGの見積もりは約4.14519 wTTWOxへ改善した。さらに重要なのは、同じブロック状態の1 USDG見積もりを基準にした大口注文の価格ペナルティが、8.56%から0.92%へ低下したことだ。

報酬は終わった。それでも見積もりは改善した。

補助金なしでも流動性が残ったように見える。しかし、そこまでの結論は出せない。見積もりの改善は実測されたが、補助金の検証期間に「報酬が消えた時間」はなかった。

## 見積もりは棚の奥へ進む道のり

Uniswap V3では、在庫が一つの山に均等に置かれているわけではない。流動性提供者は、資産が取引される価格帯を選ぶ。小さな注文は近い価格帯だけを使えるが、大きな注文はより多くの価格ティックを横切り、交換比率が徐々に不利になることがある。

同じ商品が異なる価格で棚に並ぶ店を想像するとよい。最初の商品はカウンターの近くにある。大きな買い物かごは、店の奥まで進む。

今回の経路は固定した。USDGからラップドTTWOxへ、手数料0.05%、主な注文は1,000 USDG。同じブロックでの1 USDG見積もりを基準価格にした。2日間にTake-Twoの参照価格自体も動いたため、この同時点比較が重要になる。

期限前、1,000 USDGの見積もりは21の初期化済みティックを横切った。12月3日には4つだった。棚を通る道は大幅に穏やかになった。

![固定した1,000 USDGの注文は期限の2日後に横切る価格帯が減ったが、別の報酬時計はすでに動いていた。](/binary-stories/the-reward-ended-the-quote-improved/hero.webp)

取引は一度も行っていない。観察はX Layerの公開インターフェースとUniswapの見積もりコントラクトへの読み取り専用呼び出しであり、ガス、ブリッジ、償還費用を差し引いた実際の受取額ではない。

## ゴールの後ろで、別の時計が動いていた

期限は本物だった。OKXのBoost X Liquidity Phase 6は、対象プール全体に250,000 USDGを提供し、12月1日07:00 UTCに終了した。

同じ瞬間にPhase 7が始まった。対象となるX Layerプール全体に200,000 USDGを追加し、2027年1月4日まで続く予定だった。

別のxStocks施策には別の時計があった。25%のxPointsボーナスは12月20日まで続き、12月3日にもTTWOxプールは公開ページでボーナス付きとして表示されていた。xPointsは参加ポイントであり、将来価値は保証されていない。

つまり、カレンダーは消灯ではなくリレーだった。一つのバトンがゴールした瞬間、次のバトンはすでに走り始めていた。

これで結果の意味が変わる。改善は一つのキャンペーン終了後に起きたが、インセンティブが消えた後に起きたわけではない。

## この逆転から学べること

狭い範囲の結果は前向きだ。このプール、この方向、この注文額では、2日後の価格ペナルティが大きく縮小した。定義されたオンチェーン市場が、適度な規模の注文により良い見積もりを示した。

同時に、逆転はよくある研究上の誤りを示す。一つのプログラムの終了日を、経済メカニズム全体の終了日として扱うことだ。

流動性報酬には複数の時計がある。公表された期限、次の施策の開始、プール固有のボーナス表示、ポイントの期限、そして各提供者が在庫を残すか移すかを決める時間である。

最初の時計だけを見れば、測定値は正しくても物語を誤る可能性がある。

正しい問いは「期限後に見積もりが改善したか」だけではない。「改善した時点で、どのインセンティブがまだ動いていたか」だ。

## 本当のテストは最後の報酬時計の後に始まる

クリーンな定着テストには、関連するインセンティブが実際に終了した観察期間が必要だ。同じプールアドレス、手数料、方向、注文額、1 USDG基準、取引時間の条件を保ち、商品ページのボーナス表示も消えたことを確認する。

そうして初めて、手数料収入だけで在庫が残るのか、報酬終了後に流動性が薄くなるのか、あるいは参照株価や提供者の再配置など別の要因で変化したのかを分けられる。

「1週間後」は「補助金なしの1週間」を意味しない。仕組みが本当に境界を越えたときだけ、日付は有効な実験境界になる。

これがより大きな発見だ。トークン化市場の約束は、定義された注文の具体的な見積もりになって初めて理解できる。しかし、見積もりは受領証の半分にすぎない。もう半分は、その見積もりを生んだ報酬カレンダーである。

12月3日、今回の注文に対する棚の在庫は改善していた。次の章は、追加報酬の時計が本当に止まった後に始まる。

## 出典と範囲

本稿はOKXの[Phase 6告知](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-6-liquidity-rewards)、[Phase 7告知](https://web3.okx.com/help/okx-wallet-announcement-boost-x-liquidity-phase-7-liquidity-rewards)、[xStocksキャンペーンページ](https://web3.okx.com/earn/activity/xpoints-rwa-lp)、xStocksの[OKX事例](https://xstocks.fi/news/how-okx-brought-tokenized-equities-to-its-customers-with-xstocks)、[元のSpecial](https://iamrobin.ai/ouroboros/202612/20261203/special/)、および[X Layer](https://web3.okx.com/onchainos/dev-docs/xlayer/developer/rpc-endpoints/rpc-endpoints)と[Uniswap V3](https://developers.uniswap.org/docs/protocols/v3/deployments/v3-xlayer-deployments)の公開文書に基づく。

三つの見積もりはX Layerブロック77,339,064、77,339,664、77,490,890を使用した。結果は一つのプール、一方向、三時点、読み取り専用の見積もりに限られる。ガス、ブリッジ、ラッパー償還、NASDAQや中央集権型取引所との比較は含まない。ウォレット接続、取引、流動性提供、投資判断、資本配分は行っていない。
