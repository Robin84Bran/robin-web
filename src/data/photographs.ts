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
    slug: 'first-light', year: 2011, width: 780, height: 1040,
    words: {
      en: ["I face the camera in a red hard hat and clear safety glasses, light spilling past my cheek.","The sun clocked in","just over my shoulder."],
      'zh-Hans': ["我戴着红色安全帽和护目镜，脸颊旁透出一束光。","红盔初戴，","朝日同工。"],
      'zh-Hant': ["我戴著紅色安全帽和護目鏡，臉頰旁透出一束光。","紅盔初戴，","朝日同工。"],
      ja: ["赤いヘルメットと保護眼鏡をつけた私の頬に、光が差す。","肩越しに朝日。","一緒に出勤だ。"],
    },
  },
  {
    slug: 'antlers', year: 2012, width: 1560, height: 1170,
    words: {
      en: ["A deer with branching antlers grazes among low red and gold plants.","A forest bends down","for a mouthful of grass."],
      'zh-Hans': ["红黄交织的旷野里，一头鹿低首吃草，鹿角如枝。","鹿鸣秋野，","一林俯首。"],
      'zh-Hant': ["紅黃交織的曠野裡，一頭鹿低首吃草，鹿角如枝。","鹿鳴秋野，","一林俯首。"],
      ja: ["赤や金に染まる野で、枝のような角を持つ鹿が草をはむ。","草をひと口。","小さな森がおじぎする。"],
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
    slug: 'wand', year: 2013, width: 1560, height: 1170,
    words: {
      en: ["On a forest path, I raise a slender stick above my pink hood.","One flick of a twig.","The whole wood stirs."],
      'zh-Hans': ["林间小径上，我戴着粉色兜帽，手中高举一根细枝。","拈枝为剑，","万木闻风。"],
      'zh-Hant': ["林間小徑上，我戴著粉色兜帽，手中高舉一根細枝。","拈枝為劍，","萬木聞風。"],
      ja: ["森の小道で、ピンクのフードをかぶり細い枝を掲げる私。","小枝をひと振り。","森じゅうがざわめく。"],
    },
  },
  {
    slug: 'tabby', year: 2014, width: 1560, height: 1170,
    words: {
      en: ["My ginger cat stretches across a wooden cabinet in front of framed family photographs.","The family portraits","have grown whiskers."],
      'zh-Hans': ["橘猫横卧木柜上，身后是几幅家人留影。","满堂旧影，","新添两撇。"],
      'zh-Hant': ["橘貓橫臥木櫃上，身後是幾幅家人留影。","滿堂舊影，","新添兩撇。"],
      ja: ["家族写真の額の前で、茶トラの猫が木の棚に寝そべる。","家族写真に","ひげが生えた。"],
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
    slug: 'sprout', year: 2017, width: 720, height: 1280,
    words: {
      en: ["A green crocheted shoot curls over my forehead, a little head tucked against me.","Someone planted spring","right between my eyes."],
      'zh-Hans': ["额前垂着蓝绿毛线织成的嫩芽，怀里依偎着一个小脑袋。","怀中稚子，","眉上新春。"],
      'zh-Hant': ["額前垂著藍綠毛線織成的嫩芽，懷裡依偎著一個小腦袋。","懷中稚子，","眉上新春。"],
      ja: ["胸もとに小さな頭。額には青と緑の毛糸で編んだ芽が垂れている。","胸に小さな寝息。","眉の上には春。"],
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
    slug: 'cascade', year: 2018, width: 1560, height: 1168,
    words: {
      en: ["A blur of red passes the green benches below a waterfall framed by a stone arch.","I sat down.","The water ran on."],
      'zh-Hans': ["石拱门下飞瀑层叠，一抹红影掠过绿色长椅。","长椅闲坐，","流水忘归。"],
      'zh-Hant': ["石拱門下飛瀑層疊，一抹紅影掠過綠色長椅。","長椅閒坐，","流水忘歸。"],
      ja: ["石のアーチを背に水が流れ落ちる。緑のベンチの前を赤い影が横切る。","私はひと休み。","水は走りつづける。"],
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
    slug: 'brim', year: 2023, width: 1560, height: 1170,
    words: {
      en: ["In a broad white hat and dark glasses, I look out from a hill above the bays of Hong Kong.","Under the brim of my hat,","a whole blue sea."],
      'zh-Hans': ["我戴着白色宽檐帽和墨镜，身后是香港的山峦与海湾。","一檐白雪，","万顷晴蓝。"],
      'zh-Hant': ["我戴著白色寬簷帽和墨鏡，身後是香港的山巒與海灣。","一簷白雪，","萬頃晴藍。"],
      ja: ["つばの広い白い帽子とサングラスの私。眼下に香港の入り江が広がる。","白い帽子のつばに","海がすっぽり収まる。"],
    },
  },
  {
    slug: 'white-shirt', year: 2023, width: 1155, height: 1362,
    words: {
      en: ["A portrait in a crisp white shirt against pale stone and dark horizontal bands.","A clean white page.","I button it up."],
      'zh-Hans': ["身穿白衬衫，身后浅色石墙上横过几道深色线条。","素笺一幅，","披之在身。"],
      'zh-Hant': ["身穿白襯衫，身後淺色石牆上橫過幾道深色線條。","素箋一幅，","披之在身。"],
      ja: ["白いシャツを着た私。淡い石壁を濃い色の線が横切る。","まっさらな一枚に","ボタンを留める。"],
    },
  },
  {
    slug: 'orbit', year: 2024, width: 1170, height: 1560,
    words: {
      en: ["I stretch my legs wide on the floor to watch Three-Body beside a low table set for tea.","Three bodies in orbit.","I’m working on one."],
      'zh-Hans': ["矮桌上摆着茶具，我在地板上劈着腿看《三体》。","三体凌虚，","一身着地。"],
      'zh-Hant': ["矮桌上擺著茶具，我在地板上劈著腿看《三體》。","三體凌虛，","一身著地。"],
      ja: ["茶器の並ぶ座卓の横で、床に開脚して『三体』を見る私。","宇宙では三体。","床では一体、奮闘中。"],
    },
  },
  {
    slug: 'gondola', year: 2024, width: 1170, height: 1560,
    words: {
      en: ["A clear key ring in my palm holds a photograph of three passengers in a gondola.","A whole canal fits","in the palm of my hand."],
      'zh-Hans': ["掌心托着透明钥匙扣，里面是三人同乘贡多拉的照片。","一舟三客，","尽入掌中。"],
      'zh-Hant': ["掌心托著透明鑰匙圈，裡面是三人同乘貢多拉的照片。","一舟三客，","盡入掌中。"],
      ja: ["手のひらの透明なキーホルダーに、三人でゴンドラに乗った写真。","運河が一本、","手のひらに収まった。"],
    },
  },
  {
    slug: 'pearl', year: 2024, width: 1024, height: 1536,
    words: {
      en: ["A painted portrait of me looking over my shoulder in a blue and gold headscarf and a pearl earring.","I turn to listen.","A pearl catches the light."],
      'zh-Hans': ["画中的我裹着蓝金头巾回眸，耳畔悬着一颗珍珠。","回眸欲语，","一珠先明。"],
      'zh-Hant': ["畫中的我裹著藍金頭巾回眸，耳畔懸著一顆珍珠。","回眸欲語，","一珠先明。"],
      ja: ["青と金の布を頭に巻き、真珠の耳飾りをつけて振り向く私の肖像画。","ふと振り向く。","真珠が先に光った。"],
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
    slug: 'echo', year: 2025, width: 1170, height: 1560,
    words: {
      en: ["In a blue-lit cave in Guilin, I lift an arm towards the rock above a smiling boy.","Your laugh came back","with a hundred friends."],
      'zh-Hans': ["桂林溶洞一片幽蓝，男孩在前面笑，我伸手探向洞顶。","童声一笑，","满洞相酬。"],
      'zh-Hant': ["桂林溶洞一片幽藍，男孩在前面笑，我伸手探向洞頂。","童聲一笑，","滿洞相酬。"],
      ja: ["青く照らされた桂林の鍾乳洞。笑う男の子の後ろで私が天井に手を伸ばす。","君の笑い声が","百人連れて帰ってきた。"],
    },
  },
  {
    slug: 'twin-towers', year: 2025, width: 1560, height: 1170,
    words: {
      en: ["The Sun and Moon Pagodas glow gold and silver across the water in Guilin.","One sun, one moon.","The lake keeps both."],
      'zh-Hans': ["桂林日月双塔一金一银，灯影映入湖中。","日月双塔，","一水同辉。"],
      'zh-Hant': ["桂林日月雙塔一金一銀，燈影映入湖中。","日月雙塔，","一水同輝。"],
      ja: ["桂林の日月双塔が金と銀に輝き、湖面に光を落としている。","お日さまも、お月さまも、","湖は両方もらった。"],
    },
  },
  {
    slug: 'encore', year: 2025, width: 1170, height: 1560,
    words: {
      en: ["A boy and I strike poses on either side of a singing figure on a bench.","The singer held one note.","We took the chorus."],
      'zh-Hans': ["我和男孩一左一右，坐在长椅上放声歌唱的塑像两旁。","一人引吭，","二客和之。"],
      'zh-Hant': ["我和男孩一左一右，坐在長椅上放聲歌唱的塑像兩旁。","一人引吭，","二客和之。"],
      ja: ["ベンチで歌う人形を挟み、男の子と私がポーズをとる。","歌い出しは君。","サビは私たち。"],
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
    slug: 'steps-to-sky', year: 2025, width: 1170, height: 1560,
    words: {
      en: ["Two children and I stand at the foot of a long flight of steps leading up to a seated Buddha.","Three of us look up.","The mountain sits still."],
      'zh-Hans': ["我和两个孩子站在长阶下，山巅一尊大佛端坐。","三人仰止，","一山静坐。"],
      'zh-Hant': ["我和兩個孩子站在長階下，山巔一尊大佛端坐。","三人仰止，","一山靜坐。"],
      ja: ["二人の子どもと私が長い石段の前に立ち、山の上に大仏が座っている。","三人で見上げると、","山が座っていた。"],
    },
  },
  {
    slug: 'lanterns', year: 2025, width: 1170, height: 1560,
    words: {
      en: ["Rows of glowing lanterns cast coloured reflections on rain-wet paving.","The rain has hung","a second sky at my feet."],
      'zh-Hans': ["各色灯笼悬在路上，雨湿的石板映着一路灯火。","千灯在上，","一步星河。"],
      'zh-Hant': ["各色燈籠懸在路上，雨濕的石板映著一路燈火。","千燈在上，","一步星河。"],
      ja: ["色とりどりの提灯の明かりが雨に濡れた石畳に映る。","雨が足もとに","もうひとつの空を灯した。"],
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
    slug: 'goodnight', year: 2026, width: 1024, height: 1536,
    words: {
      en: ["Two illustrated penguins snuggle under a quilt beside a glowing lamp and an open book.","I lost my place.","You kept it warm."],
      'zh-Hans': ["灯下书卷摊开，画里的两只企鹅裹着被子相拥入眠。","书翻半卷，","共暖一衾。"],
      'zh-Hant': ["燈下書卷攤開，畫裡的兩隻企鵝裹著被子相擁入眠。","書翻半卷，","共暖一衾。"],
      ja: ["ランプと開いた本のそばで、二羽のペンギンが一枚の布団にくるまる絵。","読みかけの本。","ぬくもりがしおり。"],
    },
  },
  {
    slug: 'eight-feet', year: 2026, width: 1560, height: 1170,
    words: {
      en: ["Five of us pose between two four-legged robots at Pudu Robotics.","Five of us stood still.","So did eight more feet."],
      'zh-Hans': ["五人并肩站在普渡机器人展厅，两侧各有一台四足机器人。","五人屏息，","八足齐停。"],
      'zh-Hant': ["五人並肩站在普渡機器人展廳，兩側各有一台四足機器人。","五人屏息，","八足齊停。"],
      ja: ["普渡ロボティクスの展示室で、四脚ロボット二台に挟まれて五人が並ぶ。","五人でぴたり。","八本の脚も、ぴたり。"],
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
    slug: 'butterflies', year: 2026, width: 1170, height: 1560,
    words: {
      en: ["I raise a hand among purple flowers beneath illuminated butterflies in a vaulted hall in Macau.","I offered a finger.","The roof took wing."],
      'zh-Hans': ["澳门拱顶大厅里，紫花连片，我向空中发光的蝴蝶举起手。","一指轻招，","万蝶成天。"],
      'zh-Hant': ["澳門拱頂大廳裡，紫花連片，我向空中發光的蝴蝶舉起手。","一指輕招，","萬蝶成天。"],
      ja: ["マカオの吹き抜けで、紫の花に囲まれて頭上の光る蝶に手を伸ばす私。","指を差し出すと、","天井に羽が生えた。"],
    },
  },
  {
    slug: 'glasswing', year: 2026, width: 878, height: 1560,
    words: {
      en: ["A pair of luminous glass wings casts flecks of sunlight across the floor.","The butterfly stays.","Its colours go dancing."],
      'zh-Hans': ["日光穿过玻璃蝶翼，在地上洒下斑斓光点。","蝶栖不动，","满室流光。"],
      'zh-Hant': ["日光穿過玻璃蝶翼，在地上灑下斑斕光點。","蝶棲不動，","滿室流光。"],
      ja: ["ガラスの蝶の羽を通った光が床に散らばる。","蝶はじっとしたまま。","色だけが踊り出す。"],
    },
  },
  {
    slug: 'here-we-go', year: 2026, width: 1560, height: 1235,
    words: {
      en: ["Three of us reach out over rows of colourful boxes on a table.","We laid out the rainbow","one box at a time."],
      'zh-Hans': ["我们三人伸手展示桌上一排排色彩缤纷的盒子。","开匣列彩，","一案长虹。"],
      'zh-Hant': ["我們三人伸手展示桌上一排排色彩繽紛的盒子。","開匣列彩，","一案長虹。"],
      ja: ["三人でテーブルいっぱいに並べた色とりどりの箱を紹介する。","ひと箱ずつ、","机に虹をかけた。"],
    },
  },
  {
    slug: 'iris', year: 2026, width: 1254, height: 1254,
    words: {
      en: ["Four glowing petals surround a golden eye, linking research, products, markets and attention.","Four petals open.","An eye looks back."],
      'zh-Hans': ["四片光瓣围着金色眼眸，串起研究、产品、市场与注意力。","四瓣初开，","一眸方醒。"],
      'zh-Hant': ["四片光瓣圍著金色眼眸，串起研究、產品、市場與注意力。","四瓣初開，","一眸方醒。"],
      ja: ["研究、製品、市場、注意を表す四枚の光の花びらが、金色の目を囲む。","花びらが四枚ひらく。","目がひとつ、こちらを見る。"],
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
