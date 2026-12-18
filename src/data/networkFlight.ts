import type { IdentityLocale } from './identity';

type Stop = {
  label: string;
  short?: string;
  place: string;
  title: string;
  text: string;
  link: string;
  art: string;
};

type Flight = {
  intro: string;
  title: string;
  age: string;
  now: string;
  record: string;
  previous: string;
  next: string;
  unfold: string;
  fold: string;
  stops: [Stop, Stop, Stop, Stop, Stop, Stop];
};

export const flight = {
  en: {
    intro: 'My friends named me Robin after the bird whose song announces spring.',
    title: 'A robin’s flight', age: 'Age', now: 'Now', record: 'Public record',
    previous: 'Previous stop', next: 'Next stop', unfold: 'Unfold the journey', fold: 'One stop at a time',
    stops: [
      {
        label: 'University', short: 'USTC', place: 'China', title: 'Before I was Robin',
        text: 'At thirteen and a half, I entered the University of Science and Technology of China. My classmates in the Special Class for Gifted Young knew me as Bin Xie. Five years later, I left with a degree in computer science.',
        link: 'Where I began', art: 'A robin perches on an open book beneath golden ginkgo leaves.',
      },
      {
        label: 'Across the Pacific', short: 'USA', place: 'United States', title: 'A drop of water',
        text: 'At eighteen and a half, I crossed the Pacific for graduate school. My studies took me to Iowa State and Rice. In Houston, my colleagues and I studied how tiny particles of carbon behave in water.',
        link: 'My engineering roots', art: 'A robin and a silver wing share a sunrise above the clouds.',
      },
      {
        label: 'First job', place: 'Engineering', title: 'Then a whole ocean',
        text: 'I started my first job at twenty-three. A few years later, I was working with underwater robots at Oceaneering. My favorite perk of life aboard a vessel? Four meals a day.',
        link: 'Go offshore with me', art: 'A yellow remotely operated vehicle explores the water beneath a research vessel.',
      },
      {
        label: 'Hong Kong', short: 'HK', place: 'Victoria Harbour', title: 'Another way across',
        text: 'I came to Hong Kong at thirty-three. I had spent years getting machines to work underwater. Now I wanted to know why getting money across a border could be so hard. That question took me to iSunOne.',
        link: 'The iSunOne interviews', art: 'A red-sailed junk crosses Victoria Harbour at dusk.',
      },
      {
        label: 'Freedom', place: 'Time of my own', title: 'So, naturally, I kept working.',
        text: 'At thirty-nine, I had financial freedom. One of my ventures had succeeded, and the exit gave me a choice I still get to make each morning. Which problem deserves a day of my life?',
        link: 'The ventures along the way', art: 'A book and a cup beside an empty chair overlooking the islands.',
      },
      {
        label: 'The studio', short: 'Studio', place: 'Hong Kong', title: 'A company of one',
        text: 'These days I share my work with Teddy, Claude and Codex. We run experiments, publish stories and occasionally amend the company constitution. Teddy is our Chief Occam Officer. I’m in charge of scope creep.',
        link: 'Read the constitutional history', art: 'A robin at a lamplit desk, with the lights of Hong Kong beyond the glass.',
      },
    ],
  },
  'zh-Hans': {
    intro: '朋友给我取名 Robin。北美有一种知更鸟，一开口，春天就到了。',
    title: '一只知更鸟的航迹', age: '岁', now: '此刻', record: '公开记录',
    previous: '上一站', next: '下一站', unfold: '展开整段旅程', fold: '逐站阅读',
    stops: [
      {
        label: '少年班', place: '中国', title: '还叫谢玢的时候',
        text: '十三岁半，我走进了中国科学技术大学少年班。那时，大家都叫我谢玢。五年后，我带着计算机科学的学士学位，准备飞往太平洋的另一端。',
        link: '故事的起点', art: '金黄的银杏叶下，一只知更鸟停在摊开的书上。',
      },
      {
        label: '飞越太平洋', short: '美国', place: '美国', title: '一滴水里的世界',
        text: '十八岁半，我赴美深造，先后在爱荷华州立大学和莱斯大学求学。在休斯敦，我和同事研究一个很小的问题。细小的碳颗粒到了水里，会怎样？',
        link: '我的工程之路', art: '云海之上，知更鸟和银色的机翼一起迎接日出。',
      },
      {
        label: '第一份工作', short: '工作', place: '工程起步', title: '从一滴水到一片海',
        text: '二十三岁，我有了第一份工作。几年后，我在 Oceaneering 和水下机器人打起了交道。要说出海最合我心意的福利？船上一天管四顿饭。',
        link: '和我一起出海', art: '工作船下，一台黄色遥控潜水器正向深海探去。',
      },
      {
        label: '香港', place: '维多利亚港', title: '另一种渡海',
        text: '三十三岁，我来到香港。过去那些年，我一直在琢磨怎样让机器在水下干活。如今我好奇的是，为什么让一笔钱跨过边境也这么难？这个问题一路把我带到了 iSunOne。',
        link: '翻看 iSunOne 的访谈', art: '暮色中，一艘红帆船驶过维多利亚港。',
      },
      {
        label: '财务自由', short: '自由', place: '属于自己的时间', title: '于是，我当然继续工作。',
        text: '三十九岁时，我已经实现了财务自由。一次创业成功退出，换来了一个每天清晨都能重新做的选择。今天，哪个问题值得我用生命里的一天去想？',
        link: '那些创业的日子', art: '群岛前的露台上，一张空椅、一卷书、一杯茶。',
      },
      {
        label: '工作室', place: '香港', title: '一人公司',
        text: '如今，Teddy、Claude、Codex 和我一起做实验，写故事，偶尔还得修订一下公司宪法。Teddy 是首席奥卡姆官。我负责让项目越做越大。',
        link: '读一读公司的修宪史', art: '灯下，一只知更鸟守在书桌旁，窗外是香港的万家灯火。',
      },
    ],
  },
  'zh-Hant': {
    intro: '朋友給我取名 Robin。北美有一種知更鳥，一開口，春天就到了。',
    title: '一隻知更鳥的航跡', age: '歲', now: '此刻', record: '公開紀錄',
    previous: '上一站', next: '下一站', unfold: '展開整段旅程', fold: '逐站閱讀',
    stops: [
      {
        label: '少年班', place: '中國', title: '還叫謝玢的時候',
        text: '十三歲半，我走進了中國科學技術大學少年班。那時，大家都叫我謝玢。五年後，我帶著電腦科學的學士學位，準備飛往太平洋的另一端。',
        link: '故事的起點', art: '金黃的銀杏葉下，一隻知更鳥停在攤開的書上。',
      },
      {
        label: '飛越太平洋', short: '美國', place: '美國', title: '一滴水裏的世界',
        text: '十八歲半，我赴美深造，先後在愛荷華州立大學和萊斯大學求學。在休斯敦，我和同事研究一個很小的問題。細小的碳顆粒到了水裏，會怎樣？',
        link: '我的工程之路', art: '金色雲海上，知更鳥和銀色的機翼一起迎接日出。',
      },
      {
        label: '第一份工作', short: '工作', place: '工程起步', title: '從一滴水到一片海',
        text: '二十三歲，我有了第一份工作。幾年後，我在 Oceaneering 和水下機械人打起了交道。要說出海最合我心意的福利？船上一天管四頓飯。',
        link: '和我一起出海', art: '工作船下，一台黃色遙控潛水器正向深海探去。',
      },
      {
        label: '香港', place: '維多利亞港', title: '另一種渡海',
        text: '三十三歲，我來到香港。過去那些年，我一直在琢磨怎樣讓機器在水下幹活。如今我好奇的是，為甚麼讓一筆錢跨過邊境也這麼難？這個問題一路把我帶到了 iSunOne。',
        link: '翻看 iSunOne 的訪談', art: '暮色中，一艘紅帆船駛過維多利亞港。',
      },
      {
        label: '財務自由', short: '自由', place: '屬於自己的時間', title: '於是，我當然繼續工作。',
        text: '三十九歲時，我已經實現了財務自由。一次創業成功退出，換來了一個每天清晨都能重新做的選擇。今天，哪個問題值得我用生命裏的一天去想？',
        link: '那些創業的日子', art: '群島前的露台上，一張空椅、一卷書、一杯茶。',
      },
      {
        label: '工作室', place: '香港', title: '一人公司',
        text: '如今，Teddy、Claude、Codex 和我一起做實驗，寫故事，偶爾還得修訂一下公司憲法。Teddy 是首席奧卡姆官。我負責讓項目越做越大。',
        link: '讀一讀公司的修憲史', art: '燈下，一隻知更鳥守在書桌旁，窗外是香港的萬家燈火。',
      },
    ],
  },
  ja: {
    intro: '春の訪れを歌で知らせるコマツグミ。友人たちはその鳥にちなんで、私をロビンと呼ぶようになりました。',
    title: 'ロビンの飛んだ道', age: '歳', now: '今', record: '活動の記録',
    previous: '一つ前へ', next: '次へ', unfold: '旅を一度に読む', fold: '一場面ずつ読む',
    stops: [
      {
        label: '大学へ', place: '中国', title: 'まだロビンと呼ばれる前',
        text: '十三歳と半年で、中国科学技術大学の少年班に入りました。級友には謝玢と呼ばれていました。五年後にはコンピューター科学の学士号を手に、太平洋の向こうへ渡る準備をしていました。',
        link: '私の原点', art: '黄金色のイチョウの葉の下、開いた本に小鳥がとまっている。',
      },
      {
        label: '太平洋を越えて', short: '渡米', place: 'アメリカ', title: '一滴の水の中に',
        text: '十八歳と半年で大学院に進むため渡米。アイオワ州立大学とライス大学で学びました。ヒューストンで仲間と調べたのは、ごく小さな炭素の粒子が水の中でどう振る舞うかということでした。',
        link: '技術者としての原点', art: '雲海の上で小鳥と飛行機の銀色の翼が朝日を浴びる。',
      },
      {
        label: '初めての仕事', short: '就職', place: '技術者の道へ', title: '一滴の水から、大海原へ',
        text: '初めて職に就いたのは二十三歳。数年後、私はオーシャニアリングで水中ロボットを扱っていました。船上生活で何がいちばんうれしかったかって？ 一日四食ついてくることです。',
        link: '海で働いた頃', art: '作業船の下で黄色い遠隔操作の潜水機が海を探る。',
      },
      {
        label: '香港', place: 'ビクトリア・ハーバー', title: 'もう一つの海の渡り方',
        text: '三十三歳で香港へ。長い間、機械を水中で動かす方法を考えてきた私が、今度は、お金を国境の向こうに送るのがなぜこうも難しいのかと考え始めました。その問いの先にあったのが iSunOne です。',
        link: 'iSunOne のインタビュー', art: '夕暮れのビクトリア・ハーバーを赤い帆の船が進む。',
      },
      {
        label: '自由', place: '自分の時間', title: 'だから、やっぱり働きました。',
        text: '三十九歳で経済的な自由を得ました。育てた事業の一つが実を結び、手を離れたおかげで、今も毎朝、自分で選べます。人生の一日を、今日はどんな問いに使おうか。',
        link: '起業の日々', art: '島々を見渡すテラスに空いた椅子と本とカップがある。',
      },
      {
        label: 'スタジオ', place: '香港', title: '社員は私ひとり',
        text: '今は Teddy、Claude、Codex と一緒に実験をし、物語を書き、ときどき会社の憲法を改正します。Teddy は最高オッカム責任者。私の担当は、仕事の範囲をどんどん広げることです。',
        link: 'わが社の憲法改正史', art: 'ランプの灯る机に小鳥がとまり、窓の向こうには香港の夜景が広がる。',
      },
    ],
  },
} satisfies Record<IdentityLocale, Flight>;
