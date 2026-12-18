import type { IdentityLocale } from './identity';

// Each print has one uncropped full image and a lightweight index proof.
// Reading order is chronological. The cover can open anywhere in the sequence.
type Print = {
  slug: string;
  year: number;
  width: number;
  height: number;
  words: Record<IdentityLocale, [alt: string, first: string, second: string]>;
};

export const photographs: Print[] = [
  {
    slug: 'moorings', year: 2011, width: 1024, height: 768,
    words: {
      en: ["A white boat at its mooring, the moon rising over the cabins.","I tied up the boat.","The moon came aboard."],
      'zh-Hans': ["暮色里，白船系泊，舱顶上方升起一轮月。","日暮系舟，","明月登舷。"],
      'zh-Hant': ["暮色裡，白船繫泊，艙頂上方升起一輪月。","日暮繫舟，","明月登舷。"],
      ja: ["夕暮れの桟橋に白い船。船室の上に月が昇る。","舟をつないだら、","月が乗ってきた。"],
    },
  },
  {
    slug: 'alaska', year: 2013, width: 1024, height: 768,
    words: {
      en: ["In a pink hood beside a grey dog on a wooded path in Alaska.","Two ears point north.","I take the hint."],
      'zh-Hans': ["阿拉斯加林间，我戴着粉色兜帽，蹲在灰犬身旁。","双耳向北，","吾亦从之。"],
      'zh-Hant': ["阿拉斯加林間，我戴著粉色兜帽，蹲在灰犬身旁。","雙耳向北，","吾亦從之。"],
      ja: ["アラスカの森で、ピンクのフードをかぶり、灰色の犬の隣にしゃがむ。","ふたつの耳が北を指す。","私もそちらへ。"],
    },
  },
  {
    slug: 'lattice', year: 2015, width: 886, height: 886,
    words: {
      en: ["Black and white portrait between blinds and a lattice.","The window ruled the page.","My hair ran over the lines."],
      'zh-Hans': ["黑白肖像，长发垂在百叶帘与花格窗之间。","疏窗裁影，","长发出格。"],
      'zh-Hant': ["黑白肖像，長髮垂在百葉簾與花格窗之間。","疏窗裁影，","長髮出格。"],
      ja: ["ブラインドと格子の間に、長い髪の私。白黒の一枚。","窓が引いた罫線から、","髪だけがはみ出す。"],
    },
  },
  {
    slug: 'throne', year: 2015, width: 807, height: 974,
    words: {
      en: ["In a yellow robe and an ornate crown on a golden throne.","My reign lasted","just long enough for a portrait."],
      'zh-Hans': ["身穿明黄龙袍，头戴花冠，端坐金座。","借冕须臾，","坐拥山河。"],
      'zh-Hant': ["身穿明黃龍袍，頭戴花冠，端坐金座。","借冕須臾，","坐擁山河。"],
      ja: ["金の玉座に、黄色い龍袍と冠の私。","私の治世は、","写真一枚ぶん。"],
    },
  },
  {
    slug: 'lullaby', year: 2015, width: 1024, height: 768,
    words: {
      en: ["My cheek rests against a sleeping baby in the low light.","We keep the same time now.","One breath, then another."],
      'zh-Hans': ["昏黄微光里，我的脸颊贴着熟睡的婴儿。","稚子初眠，","呼吸相和。"],
      'zh-Hant': ["昏黃微光裡，我的臉頰貼著熟睡的嬰兒。","稚子初眠，","呼吸相和。"],
      ja: ["薄明かりの中、眠る赤ん坊に頬を寄せて。","いま、ふたりは同じ時を刻む。","ひと息、またひと息。"],
    },
  },
  {
    slug: 'harbour', year: 2015, width: 768, height: 1024,
    words: {
      en: ["A baby in green stripes asleep against my shoulder.","My shoulder learned","the weight of sleep."],
      'zh-Hans': ["穿绿条纹衣的小儿倚在我肩头熟睡。","稚子初眠，","一肩春重。"],
      'zh-Hant': ["穿綠條紋衣的小兒倚在我肩頭熟睡。","稚子初眠，","一肩春重。"],
      ja: ["緑の縞の服を着た赤ん坊が、私の肩にもたれて眠る。","眠りにも重さがあると、","肩が覚えた。"],
    },
  },
  {
    slug: 'hardhat', year: 2016, width: 768, height: 1024,
    words: {
      en: ["In a white hard hat on deck, with the ship’s bridge behind me.","A white hat for work.","An ocean for an office."],
      'zh-Hans': ["头戴白色安全帽站在甲板上，身后是驾驶台。","白盔为冠，","沧海为庭。"],
      'zh-Hant': ["頭戴白色安全帽站在甲板上，身後是駕駛臺。","白盔為冠，","滄海為庭。"],
      ja: ["船橋を背に、白いヘルメットをかぶって甲板に立つ。","仕事帽は白。","仕事場は海。"],
    },
  },
  {
    slug: 'colorado', year: 2016, width: 1024, height: 768,
    words: {
      en: ["A tower and yellow trees reflected in the water in Colorado.","Two towers.","Only one sways."],
      'zh-Hans': ["科罗拉多的水边，塔楼和黄叶一同映入水中。","双楼相望，","一座随波。"],
      'zh-Hant': ["科羅拉多的水邊，塔樓和黃葉一同映入水中。","雙樓相望，","一座隨波。"],
      ja: ["コロラドの水辺。塔と黄葉が水面に映る。","塔がふたつ。","揺れるのはひとつ。"],
    },
  },
  {
    slug: 'blossom', year: 2016, width: 640, height: 480,
    words: {
      en: ["Sunlight across my face, with white flowers behind me.","Half my face in December,","half in spring."],
      'zh-Hans': ["身后白花盛开，阳光照亮半边脸。","一庭腊月，","半面春光。"],
      'zh-Hant': ["身後白花盛開，陽光照亮半邊臉。","一庭臘月，","半面春光。"],
      ja: ["白い花を背に、顔の半分を照らす陽射し。","片頬は十二月、","もう片頬は春。"],
    },
  },
  {
    slug: 'wind', year: 2017, width: 1024, height: 768,
    words: {
      en: ["A strand of my hair blows across the blue horizon.","The sea drew a straight line.","My hair had other ideas."],
      'zh-Hans': ["海天一线，几缕发丝随风拂过额头。","水天一线，","乱发由风。"],
      'zh-Hant': ["海天一線，幾縷髮絲隨風拂過額頭。","水天一線，","亂髮由風。"],
      ja: ["青い水平線を背に、風が前髪をほどく。","海はまっすぐ一本の線。","髪には髪の言い分がある。"],
    },
  },
  {
    slug: 'tousled', year: 2017, width: 768, height: 1024,
    words: {
      en: ["Dark hair spread across a white pillow above a striped collar.","All night the brush ran free.","Ink on a white pillow."],
      'zh-Hans': ["白枕上黑发散开，露出条纹衣领。","一枕素笺，","满头狂草。"],
      'zh-Hant': ["白枕上黑髮散開，露出條紋衣領。","一枕素箋，","滿頭狂草。"],
      ja: ["白い枕に黒髪が広がり、襟元には細い縞。","ひと晩じゅう筆にまかせた、","白い枕に墨の跡。"],
    },
  },
  {
    slug: 'palm', year: 2017, width: 1024, height: 768,
    words: {
      en: ["On white sheets beside a sleeping baby with a tiny curled hand.","A fist the size of a plum","holds the whole morning still."],
      'zh-Hans': ["白色床单上，我依偎着握拳的小小睡婴。","小拳微握，","天光入掌。"],
      'zh-Hant': ["白色床單上，我依偎著握拳的小小睡嬰。","小拳微握，","天光入掌。"],
      ja: ["白いシーツの上で、小さな手を握って眠る赤ん坊と。","すももほどの握りこぶしが、","朝をまるごと引きとめる。"],
    },
  },
  {
    slug: 'tide', year: 2017, width: 768, height: 1024,
    words: {
      en: ["A sleeping baby in turquoise nestled beneath my chin.","I turned the world down low","to hear you breathe."],
      'zh-Hans': ["身着湖蓝衣衫的小儿依偎在我颔下，睡得正香。","万籁俱寂，","惟闻汝息。"],
      'zh-Hant': ["身著湖藍衣衫的小兒依偎在我頷下，睡得正香。","萬籟俱寂，","惟聞汝息。"],
      ja: ["あごの下に、水色の服を着た赤ん坊の寝顔。","世界の音を絞って、","きみの寝息を聴いた。"],
    },
  },
  {
    slug: 'cloud', year: 2017, width: 1030, height: 763,
    words: {
      en: ["Sunlight traces the outline of China in a cloud over the road.","For a mile, my country","rode along beside me."],
      'zh-Hans': ["公路上空，一朵形似中国版图的云镶着金边。","片云如故，","万里同车。"],
      'zh-Hant': ["公路上空，一朵形似中國版圖的雲鑲著金邊。","片雲如故，","萬里同車。"],
      ja: ["道の上に浮かぶ中国の形をした雲が金色に縁取られている。","ほんの一マイル、","故郷が隣に乗っていた。"],
    },
  },
  {
    slug: 'ribbon', year: 2017, width: 886, height: 886,
    words: {
      en: ["A holiday portrait with a baby, red bows and evergreen branches.","I left the ribbon on the tree","and held the gift."],
      'zh-Hans': ["圣诞松枝与红结围着怀抱婴儿的我。","红绸在树，","至宝在怀。"],
      'zh-Hant': ["聖誕松枝與紅結圍著懷抱嬰兒的我。","紅綢在樹，","至寶在懷。"],
      ja: ["赤いリボンと常緑の枝に囲まれ、赤ん坊を抱いて。","リボンは木に結んだまま、","贈りものを抱きしめた。"],
    },
  },
  {
    slug: 'tea', year: 2018, width: 1024, height: 768,
    words: {
      en: ["In red at a Tokyo tea table, a black pot and a white cup before me.","The tea I poured in Tokyo","is still warm on my wrist."],
      'zh-Hans': ["东京茶席上，一袭红衣，面前是黑壶白盏。","东京一盏，","腕上犹温。"],
      'zh-Hant': ["東京茶席上，一襲紅衣，面前是黑壺白盞。","東京一盞，","腕上猶溫。"],
      ja: ["東京の茶席で赤い上着を着た私。手前には黒い急須と白い茶碗。","東京で淹れたお茶が、","手首の上でまだ温かい。"],
    },
  },
  {
    slug: 'watch', year: 2018, width: 724, height: 1086,
    words: {
      en: ["The same tea-table portrait on a round watch with a black strap.","The hands go round and round.","I have yet to finish my tea."],
      'zh-Hans': ["黑色表带，圆形表盘里仍是那张茶席照。","轮转千回，","茶犹未尽。"],
      'zh-Hant': ["黑色錶帶，圓形錶盤裡仍是那張茶席照。","輪轉千回，","茶猶未盡。"],
      ja: ["黒い革ベルトの腕時計。丸い文字盤の中に、さっきの茶席。","針は幾度も巡るのに、","私はまだお茶を飲んでいる。"],
    },
  },
  {
    slug: 'leaf', year: 2018, width: 1024, height: 768,
    words: {
      en: ["Three faces close together beneath a painting of a single green leaf.","One leaf on the wall.","Shade enough for three."],
      'zh-Hans': ["一片绿叶的画下，三张脸凑在一起。","一叶成荫，","三人同坐。"],
      'zh-Hant': ["一片綠葉的畫下，三張臉湊在一起。","一葉成蔭，","三人同坐。"],
      ja: ["一枚の緑の葉を描いた絵の下に、寄り合う三つの顔。","壁には葉が一枚。","木陰は三人ぶん。"],
    },
  },
  {
    slug: 'pendant', year: 2018, width: 1080, height: 1345,
    words: {
      en: ["A tiny dark pendant against a white shirt and a white wall.","All that white.","One drop of ink to sign it."],
      'zh-Hans': ["白墙白衫，领间一枚小小的深色坠子。","素衣如纸，","一点落款。"],
      'zh-Hant': ["白牆白衫，領間一枚小小的深色墜子。","素衣如紙，","一點落款。"],
      ja: ["白い壁と白いシャツに、小さな黒いペンダント。","一面の白に、","墨をひとしずく、私のしるし。"],
    },
  },
  {
    slug: 'carmine', year: 2018, width: 768, height: 1022,
    words: {
      en: ["A vivid red jacket and an open white collar against a pale wall.","The wall stayed quiet.","I wore the exclamation mark."],
      'zh-Hans': ["素墙前，红色外套衬着白领。","素壁无言，","朱衣有声。"],
      'zh-Hant': ["素牆前，紅色外套襯著白領。","素壁無言，","朱衣有聲。"],
      ja: ["淡い壁の前で、赤い上着に白い襟。","壁が黙っているので、","感嘆符を着てきた。"],
    },
  },
  {
    slug: 'lamplight', year: 2018, width: 1024, height: 768,
    words: {
      en: ["In a plum blouse on a brown sofa beside a glowing lamp.","The lamp leaned in","to hear the rest."],
      'zh-Hans': ["紫红衣衫，棕色沙发，身旁一盏暖灯。","一灯侧耳，","夜话方长。"],
      'zh-Hant': ["紫紅衣衫，棕色沙發，身旁一盞暖燈。","一燈側耳，","夜話方長。"],
      ja: ["茶色いソファで、えんじのブラウスを照らす灯り。","話の続きを聞こうと、","灯りがそっと身を寄せた。"],
    },
  },
  {
    slug: 'atrium', year: 2018, width: 934, height: 842,
    words: {
      en: ["A red jacket over my arm in a sunlit shopping arcade.","A whole street under glass.","Summer folded over my arm."],
      'zh-Hans': ["明亮的商场中庭，臂弯搭着红外套。","长街纳日，","臂挽晴霞。"],
      'zh-Hant': ["明亮的商場中庭，臂彎搭著紅外套。","長街納日，","臂挽晴霞。"],
      ja: ["光の降る吹き抜けで、赤い上着を腕に掛けて。","ガラスの下に通りがひとつ。","腕には畳んだ夏。"],
    },
  },
  {
    slug: 'three-guests', year: 2018, width: 874, height: 898,
    words: {
      en: ["In pink between three towering inflatable dinosaurs.","Three guests from the Cretaceous.","I offered them a hand."],
      'zh-Hans': ["一身粉衣，身边围着三只高大的充气恐龙。","三龙过市，","借我一臂。"],
      'zh-Hant': ["一身粉衣，身邊圍著三隻高大的充氣恐龍。","三龍過市，","借我一臂。"],
      ja: ["ピンクの私を囲む、空気で膨らんだ大きな恐竜が三頭。","白亜紀からのお客さま三頭。","ちょっと手を貸してあげた。"],
    },
  },
  {
    slug: 'goblet', year: 2018, width: 724, height: 1086,
    words: {
      en: ["A playful portrait of me sitting inside the bowl of a wine glass.","I slipped into the glass","before the wine did."],
      'zh-Hans': ["合成照里，我坐在一只高脚酒杯中。","酒尚未至，","我已入杯。"],
      'zh-Hant': ["合成照裡，我坐在一隻高腳酒杯中。","酒尚未至，","我已入杯。"],
      ja: ["ワイングラスの中に腰掛けているように見える一枚。","ワインよりひと足先に、","グラスに入ってみた。"],
    },
  },
  {
    slug: 'windows', year: 2018, width: 758, height: 533,
    words: {
      en: ["A long table set for a group, with a wide view through the windows.","At the far end of the table,","the sky took a seat."],
      'zh-Hans': ["众人分坐长桌两侧，窗外视野开阔。","长席尽处，","天光入座。"],
      'zh-Hant': ["眾人分坐長桌兩側，窗外視野開闊。","長席盡處，","天光入座。"],
      ja: ["長い卓を囲む人々。その向こうに大きな窓。","長いテーブルのいちばん奥に、","空が腰掛けていた。"],
    },
  },
  {
    slug: 'desk', year: 2019, width: 714, height: 1006,
    words: {
      en: ["In a red jacket beside a leather chair by a bright window.","I saved the best seat","for the afternoon sun."],
      'zh-Hans': ["窗边一张皮椅，我穿红衣坐在一旁。","虚席以待，","留与斜阳。"],
      'zh-Hant': ["窗邊一張皮椅，我穿紅衣坐在一旁。","虛席以待，","留與斜陽。"],
      ja: ["明るい窓辺で、赤い上着を着て革の椅子のそばに。","いちばんいい席は、","西日のために空けておいた。"],
    },
  },
  {
    slug: 'pair', year: 2019, width: 513, height: 1019,
    words: {
      en: ["Side by side beneath a golden globe on the office wall.","For once the world","was small enough for a wall."],
      'zh-Hans': ["两人并肩，身后墙上有金色地球图案。","乾坤虽大，","一壁能容。"],
      'zh-Hant': ["兩人並肩，身後牆上有金色地球圖案。","乾坤雖大，","一壁能容。"],
      ja: ["二人並んだ頭上に、金色の地球のマーク。","この日の世界は小さくて、","壁一枚におさまった。"],
    },
  },
  {
    slug: 'workshop', year: 2019, width: 1024, height: 768,
    words: {
      en: ["Three of us between two metal cabins under construction.","With the doors still open,","you can see how a dream is riveted."],
      'zh-Hans': ["三人站在车间中，两旁是尚在装配的金属舱体。","双门洞开，","梦有铆钉。"],
      'zh-Hant': ["三人站在車間中，兩旁是尚在裝配的金屬艙體。","雙門洞開，","夢有鉚釘。"],
      ja: ["組み立て途中の金属のキャビンが並ぶ工場で、三人。","扉が開いているうちに、","夢を留める鋲が見える。"],
    },
  },
  {
    slug: 'one', year: 2019, width: 767, height: 1024,
    words: {
      en: ["In pink beside an oversized phone on an orange iSunOne display.","A phone as tall as I am.","What a very small world."],
      'zh-Hans': ["粉衣站在 iSunOne 展板旁，画中手机几乎与人等高。","方寸屏中，","万里相逢。"],
      'zh-Hant': ["粉衣站在 iSunOne 展板旁，畫中手機幾乎與人等高。","方寸屏中，","萬里相逢。"],
      ja: ["iSunOne の展示で、大きなスマートフォンの絵の隣に立つ私。","私の背丈ほどの電話。","世界はずいぶん小さくなった。"],
    },
  },
  {
    slug: 'scarlet', year: 2020, width: 1022, height: 768,
    words: {
      en: ["In Singapore, holding a slim tube of brilliant red beside my face.","Singapore gave me","a sunset to go."],
      'zh-Hans': ["在新加坡，我将一管鲜红举到脸旁。","狮城日暮，","携霞而归。"],
      'zh-Hant': ["在新加坡，我將一管鮮紅舉到臉旁。","獅城日暮，","攜霞而歸。"],
      ja: ["シンガポールで、鮮やかな赤の入った細い管を頬の横に掲げる。","シンガポールの夕焼けを、","ひとつ、お持ち帰り。"],
    },
  },
  {
    slug: 'path', year: 2024, width: 768, height: 1024,
    words: {
      en: ["Wearing red on a path between the tall pillars of the Stone Forest.","The stones have stood for ages.","I walk between them in red."],
      'zh-Hans': ["石林小径，两侧石峰高耸，我一身红衣。","石立千秋，","红衣一过。"],
      'zh-Hant': ["石林小徑，兩側石峰高聳，我一身紅衣。","石立千秋，","紅衣一過。"],
      ja: ["赤い上着で、そびえ立つ石林の小道に立つ私。","石は幾千の秋を立ち、","赤い上着がひとつ通り過ぎる。"],
    },
  },
  {
    slug: 'hats', year: 2024, width: 768, height: 1024,
    words: {
      en: ["Two red hats, one tall and one small, in front of the Stone Forest.","Of all the peaks beside me,","this one is still growing."],
      'zh-Hans': ["石林前，两顶红帽一高一低。","群峰并立，","一峰正长。"],
      'zh-Hant': ["石林前，兩頂紅帽一高一低。","群峰並立，","一峰正長。"],
      ja: ["石林の前に、高さの違う赤い帽子がふたつ。","並んだ峰のうち、","このひとつはまだ伸び盛り。"],
    },
  },
  {
    slug: 'robin-os', year: 2025, width: 724, height: 1086,
    words: {
      en: ["RobinOS artwork with a golden bird and a coiled green dragon sharing a flame.","The bird brought a spark.","The dragon kept it warm."],
      'zh-Hans': ["RobinOS 画中，金鸟与盘踞的青龙共守一簇火。","飞鸟衔火，","苍龙护之。"],
      'zh-Hant': ["RobinOS 畫中，金鳥與盤踞的青龍共守一簇火。","飛鳥銜火，","蒼龍護之。"],
      ja: ["RobinOSの絵。金色の鳥と、とぐろを巻いた青龍の間に小さな炎。","鳥が火種を運び、","龍がぬくもりを守った。"],
    },
  },
  {
    slug: 'victoria', year: 2025, width: 665, height: 1182,
    words: {
      en: ["In a red jacket above the lights of Victoria Harbour at night.","The harbour tried on","every light in town."],
      'zh-Hans': ["一袭红衣，身后是维港夜色与两岸灯火。","一湾夜色，","遍试霓裳。"],
      'zh-Hant': ["一襲紅衣，身後是維港夜色與兩岸燈火。","一灣夜色，","遍試霓裳。"],
      ja: ["赤いジャケットの私。背後には夜のビクトリア・ハーバーの灯。","港は街じゅうの灯りを","ひとつずつ試着した。"],
    },
  },
  {
    slug: 'stage', year: 2025, width: 1086, height: 724,
    words: {
      en: ["On a panel beneath a large projection of my portrait.","My larger self, up on the screen,","lets the little one do the talking."],
      'zh-Hans': ["座谈会台上，上方大屏幕映出我的肖像。","影悬高处，","我自徐言。"],
      'zh-Hant': ["座談會臺上，上方大螢幕映出我的肖像。","影懸高處，","我自徐言。"],
      ja: ["壇上の私の頭上に、大きく映し出された自分の顔。","スクリーンの大きな私は、","話すのを小さな私にまかせた。"],
    },
  },
  {
    slug: 'spell', year: 2025, width: 1089, height: 1560,
    words: {
      en: ["A striped scarf, dark robe and wand held out in front of me.","My first spell gives today","one more hour."],
      'zh-Hans': ["披黑袍，系条纹围巾，手中魔杖向前一指。","一杖轻挥，","白日为留。"],
      'zh-Hant': ["披黑袍，繫條紋圍巾，手中魔杖向前一指。","一杖輕揮，","白日為留。"],
      ja: ["黒いローブと縞のマフラーで、杖を前に差し出して。","最初の魔法は、","今日をもう一時間だけ長くすること。"],
    },
  },
  {
    slug: 'mist', year: 2025, width: 768, height: 1024,
    words: {
      en: ["Waving from a bamboo raft at the water’s edge, hills in mist.","The raft is still tied up.","I’m already past a thousand hills."],
      'zh-Hans': ["水边竹筏上挥手，远山笼在薄雾里。","一篙未发，","心过千山。"],
      'zh-Hant': ["水邊竹筏上揮手，遠山籠在薄霧裡。","一篙未發，","心過千山。"],
      ja: ["霞む山々を背に、岸辺の竹筏の上で手を振る私。","筏はまだ岸につながれ、","心はもう千の山を越えた。"],
    },
  },
  {
    slug: 'gold', year: 2025, width: 1024, height: 768,
    words: {
      en: ["In a red coat among rows of seated golden Buddhas.","Even the light","sits down here."],
      'zh-Hans': ["一袭红衣，身侧金佛列坐。","诸佛静坐，","光亦入定。"],
      'zh-Hant': ["一襲紅衣，身側金佛列坐。","諸佛靜坐，","光亦入定。"],
      ja: ["金色の仏像が並ぶ中に、赤いコートの私。","ここでは光さえも、","静かに座る。"],
    },
  },
  {
    slug: 'wood', year: 2026, width: 768, height: 1024,
    words: {
      en: ["In a checked top, seated in a room lined with pale wood.","January pulls up a chair.","We have time."],
      'zh-Hans': ["身穿格子上衣，坐在浅木色的房间里。","新岁入座，","来日方长。"],
      'zh-Hant': ["身穿格子上衣，坐在淺木色的房間裡。","新歲入座，","來日方長。"],
      ja: ["淡い木の色に囲まれた部屋で、格子柄の服を着て座る私。","一月が椅子を寄せる。","時間はたっぷりある。"],
    },
  },
  {
    slug: 'flowers', year: 2026, width: 768, height: 1024,
    words: {
      en: ["Standing beneath an enormous projection of flowers and lettering in Taipei.","I stood still.","Spring climbed the wall."],
      'zh-Hans': ["台北，花朵与文字投满高墙，我站在花影下。","我驻片刻，","春已满墙。"],
      'zh-Hant': ["臺北，花朵與文字投滿高牆，我站在花影下。","我駐片刻，","春已滿牆。"],
      ja: ["台北で、大きな壁に映し出された花と文字の下に立つ。","私が立ち止まると、","春が壁をのぼった。"],
    },
  },
  {
    slug: 'coin', year: 2027, width: 665, height: 1182,
    words: {
      en: ["An illustrated poster for 2027, Operation Flip a Coin. I hold a coin above an open notebook.","I toss a coin.","Tomorrow calls it."],
      'zh-Hans': ["展望二〇二七年的《掷硬币行动》海报。我手拈一枚硬币，案上摊着笔记本。","一钱飞起，","来日作答。"],
      'zh-Hant': ["展望二〇二七年的《擲硬幣行動》海報。我手拈一枚硬幣，案上攤著筆記本。","一錢飛起，","來日作答。"],
      ja: ["2027年に向けた『Operation Flip a Coin』のポスター。開いたノートの上で硬貨をつまむ私。","コインを投げるのは私。","表か裏か、決めるのは明日。"],
    },
  },
];
