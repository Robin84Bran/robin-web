---
title: "GPUの購入資金を出した借り手"
date: 2026-12-30
updated: 2026-12-30
section: Ouroboros
series: Daily Action Item
hero: /action-item/20261230/hero.webp
ogImage: /action-item/20261230/og.webp
ledgerId: DGXX-20261230
draft: false
categories:
  - AI Infrastructure
  - Capital Allocation
tags:
  - Digi Power X
  - Modal Labs
  - GPU leasing
keywords:
  - GPU financing
  - Customer advances
  - NeoCloudz
  - AI infrastructure
author: https://iamrobin.ai/#person
sourceAction: "2026-12-30 Daily Briefing, item 5"
visualHeadline: "The advance"
visualSubhead: "$714,816 off each full monthly bill."
visualFooter: "MODAL LABS · GPU RENTAL · 60 MONTHS"
visualNodes: "25% ADVANCE|576 GPUs|60 MONTHS|$714,816 CREDIT"
thesis: "サービス開始目標日の数カ月前にDigi Power Xに入った2,140万ドル。顧客の請求額からどう差し引くのか、契約書を読んだ。"
excerpt: "サービス開始目標日の数カ月前にDigi Power Xに入った2,140万ドル。顧客の請求額からどう差し引くのか、契約書を読んだ。"
canonical: "https://iamrobin.ai/ouroboros/202612/20261230/action_item/ja/"
inLanguage: ja
languageSlug: ja
translationOf: "https://iamrobin.ai/ouroboros/202612/20261230/action_item/"
translationReview: PASS
---
# GPUの購入資金を出した借り手

GPUの購入費は推定7,000万ドル。契約で顧客が前払いする金額は約4,300万ドル。

12月29日、Digi Power Xは、ニューヨーク州バッファローで進める1.6MWのAI計算基盤プロジェクトで、顧客から2,140万ドルを受け取ったと発表した。

その12日前、子会社のNeoCloudzはModal Labsと5年間のGPU賃貸契約を結んでいた。対象はNVIDIA Vera Rubin NVL72ラック8台、GPUにして計576基だ。

公表された契約総額は約1億7,160万ドル。契約通りにサービスを提供できることが前提になる。

私が心を引かれたのは、この取引を支える資金の組み方だ。

契約通りに前払い金が全額入れば、GPU購入費の見積額の約61%に相当する。通常の賃貸期間を通じて、その全額が顧客への請求額から差し引かれる。

顧客は、これから自分が借りる機器の購入資金を一部負担するわけだ。

## 契約書の数字をひもとく

12月18日の発表では、顧客の前払い金は4,500万ドルとされていた。

米証券取引委員会（SEC）に提出された締結済みの賃貸契約書を開くと、第4.1条から第4.4条に正確な金額が記されている。

| 契約の内訳 | 金額 |
|--------|--------|
| 契約総額 | 171,555,840ドル |
| 顧客の前払い金（25%） | 42,888,960ドル |
| 第1回支払額 | 21,444,480ドル |
| 第2回支払額 | 21,444,480ドル |
| GPU購入費の見積額 | 約70,000,000ドル |

前払い金は同額ずつ2回に分けて支払う。

Digi Power Xが12月29日に受領を発表した第1回分は、GPU購入費の見積額の約31%に当たる。

2回分がそろえば約61%を賄える。

この比率の分母はGPU購入費の見積額に限られる。プロジェクト全体では、電力設備、冷却、ネットワーク、設置、資金調達、運営などにも費用がかかり得る。

第2回分には重要な条件が付く。クラスター全体について準備完了通知を出した後に支払期限が来る。通知から支払いまでの具体的な日数は公開版では伏せられている。

現場の進捗に合わせて、資金が段階的に入る仕組みだ。

## 576基のGPUが1台のコンピューターになるとき

GPUを576基買いそろえることと、AIの計算に使えるクラスターを引き渡すこと。技術者にとって、両者はまるで違う仕事だ。

腕利きの演奏家が576人いるオーケストラを想像してほしい。

一人ひとりに楽器を用意する仕事がある。全員で息を合わせて演奏するには、また別の仕事が要る。

大規模なAIの処理では、GPU同士が効率よく情報を交換する必要がある。通信の出来がクラスター全体の使い勝手を左右する。

賃貸契約の第2.3条は、この技術上の要請を取引条件に組み込んだ。準備完了通知には、GPU全576基による集団通信試験を含む試験結果を添える必要がある。

技術面の達成度と資金の支払時期が、契約で結び付いている。

第2回の前払いは、クラスター全体が契約上の準備完了段階に達することが条件だ。支払条件を満たしていれば、検収をもって通常のサービス提供と課金が始まる。目標日は2027年6月15日。先に検収を終えたノードは、その分だけ按分して課金できる。

12月29日の発表で第1回分の入金が確認できた。機器の引き渡し、クラスター全体の準備完了、顧客の検収はこれからだ。

## 前払い金は請求書を通じて戻ってくる

ここからが、私の一番好きなところだ。

契約条件が変わらず、丸1カ月分の賃料が発生する月なら、計算はこうなる。

| 月々の請求内訳 | 金額 |
|--------|--------|
| 賃料総額 | 2,859,264ドル |
| 前払い金からの充当額 | −714,816ドル |
| **その他の調整前の支払残額** | **2,144,448ドル** |

毎月の充当額に60カ月を掛けると42,888,960ドル。契約上の前払い総額とぴたりと一致する。

顧客は、その後の支払いが軽くなる形で前払い金を回収する。

インフラ事業者には、将来の契約収入の一部が先に入る。計算機器の購入に多額の資金が必要な時期に、資金繰りの助けになる。

顧客にとっては、前払い金が、契約で確保した計算能力の利用料に充てられる。

契約総額にはすでに前払い金が含まれている。公表額の1億7,160万ドルに前払い金を足すと、同じお金を二度数えることになる。

契約では稼働率にかかわらず賃料が発生する。どれだけの計算能力を借りると約束したかと、実際にそれをどこまで使い切るかは区別されている。

契約の解除事由によっては返金が必要になる。前払い金の扱いは双方の契約義務の履行にも左右される。

## 知能を支える資金は誰が出すのか

AIインフラの採算を考えるとき、まず厄介な時間差にぶつかる。

事業者は高価なハードウェアを買うための資金を必要とする。顧客が欲しいのは、実際に使える計算能力だ。通常の請求が始まるまでに、機器を設置し、システムに組み込み、試験と検収を済ませる必要がある。

顧客による前払いは、この時間差から生じる負担を分け直す一つの方法だ。

Digi Power Xの契約がとりわけ興味深いのは、資金、技術面の準備、将来のサービス料金という三つのつながりが、実に明快に書かれているからだ。

最終的に利益が出るかは未知数だ。公表された契約総額は、5年間で受け取れる可能性のある金額を示す。実際の回収額や運営費、納入実績、投資収益は時間とともに明らかになる。

それでも、この仕組み自体に注目する価値がある。

AIの計算に必要な資本が膨らむにつれ、取引契約を設計する力が、データセンターを設計する力と肩を並べるほど重要になるかもしれない。

契約の組み方次第で、将来の顧客が、自ら必要とするインフラの資金調達に加わることができる。

その最初の証拠は、最初のGPUが仕事を始める何カ月も前に届くことがある。

今週は、2,140万ドルの入金という形で届いた。

## 出典

- Digi Power X, [Digi Power X Receives \$21.4 Million Customer Deposit for \$171.6 Million 1.6 MW AI Compute Contract](https://www.digipowerx.com/press-releases/digi-power-x-receives-214-million-customer-deposit-for-1716-million-16-mw-ai-compute-contract-nsyu5yj3m9idfdyytjha6tud), 2026年12月29日.
- NeoCloudz and Modal Labs, [GPU Rental Agreement](https://www.sec.gov/Archives/edgar/data/1854368/000121390026132452/ea031607401ex10-1.htm), 2026年12月17日, 特に第2.3条と第4.1～4.4条.
- Digi Power X, [Form 8-K, Item 1.01](https://www.sec.gov/Archives/edgar/data/1854368/000121390026132452/ea0316074-8k_digi.htm).
- Digi Power X, [Digi Power X Announces \$171.6 Million Five-Year AI Compute Contract](https://www.digipowerx.com/press-releases/digi-power-x-announces-1716-million-five-year-ai-compute-contract-with-a-leading-ai-compute-platform-idakc787hjwbm6zdxg549ypj), 2026年12月18日.
