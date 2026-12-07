import type { HomeLocale } from './homeChinese';
const en = {
  eyebrow: 'A living atlas', title: 'Follow your curiosity.', intro: 'A few things I make, study and keep coming back to. Every star opens a door.',
  search: 'Find a thought, a project…', searchLabel: 'Search the site map', all: 'All eight doors', map: 'Interactive three-dimensional site map',
  hint: 'Drag sideways to turn · Select a star to explore', mobileHint: 'Swipe sideways to turn · Scroll as usual',
  pause: 'Pause motion', resume: 'Resume motion', reset: 'Reset view', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
  directory: 'Explore as a list', connected: 'Keep exploring', open: 'Open this page', selected: 'A place to begin',
  overviewTitle: 'Everything is connected.', overview: 'Ideas become experiments. Experiments become questions. Follow a thread and see where it leads.',
  foot: 'Follow pages into their chapters, and studies into their playable seeds.', results: 'destinations', noResults: 'No matching destinations. Try another word.',
  story: 'A life in motion', storyNote: 'Read Now & Past',
};
const copy: Record<HomeLocale, typeof en> = {
  en,
  'zh-Hans': { eyebrow:'生长中的星图', title:'跟着好奇心走。', intro:'我构建、研究，也一再回望的事物。每一颗星，都是一扇门。', search:'寻找一个念头、一个项目…', searchLabel:'搜索网站星图', all:'全部八扇门', map:'交互式三维网站星图', hint:'横向拖动旋转 · 选择星点探索', mobileHint:'横向滑动旋转 · 纵向照常滚动', pause:'暂停旋转',resume:'继续旋转',reset:'重置视角',zoomIn:'放大',zoomOut:'缩小',directory:'以列表探索',connected:'继续探索',open:'打开这一页',selected:'从这里开始',overviewTitle:'万物，在此相连。',overview:'念头成为实验，实验引出追问。沿着一条线，看看它会通向哪里。',foot:'沿连线探索页面与篇章，以及研究与可玩的实验。',results:'个去处',noResults:'没有匹配的页面，请换一个词。',story:'流转中的人生',storyNote:'阅读此刻与过往' },
  'zh-Hant': { eyebrow:'生長中的星圖',title:'跟著好奇心走。',intro:'我構建、研究，也一再回望的事物。每一顆星，都是一扇門。',search:'尋找一個念頭、一個項目…',searchLabel:'搜尋網站星圖',all:'全部八扇門',map:'互動式三維網站星圖',hint:'橫向拖動旋轉 · 選擇星點探索',mobileHint:'橫向滑動旋轉 · 縱向照常捲動',pause:'暫停旋轉',resume:'繼續旋轉',reset:'重置視角',zoomIn:'放大',zoomOut:'縮小',directory:'以列表探索',connected:'繼續探索',open:'打開這一頁',selected:'從這裡開始',overviewTitle:'萬物，在此相連。',overview:'念頭成為實驗，實驗引出追問。沿著一條線，看看它會通向哪裡。',foot:'沿連線探索頁面與篇章，以及研究與可玩的實驗。',results:'個去處',noResults:'沒有匹配的頁面，請換一個詞。',story:'流轉中的人生',storyNote:'閱讀此刻與過往' },
  ja: { eyebrow:'育ち続ける星図',title:'好奇心の、その先へ。',intro:'つくるもの、調べること、何度も戻ってくる問い。ひとつの星から、次の扉へ。',search:'考えやプロジェクトを探す…',searchLabel:'サイトマップを検索',all:'八つの扉すべて',map:'インタラクティブな三次元サイトマップ',hint:'横にドラッグして回転 · 星を選んで探索',mobileHint:'横にスワイプして回転 · 縦スクロールはそのまま',pause:'回転を止める',resume:'回転を再開',reset:'表示をリセット',zoomIn:'拡大',zoomOut:'縮小',directory:'リストで見る',connected:'さらにたどる',open:'このページを開く',selected:'ここから始める',overviewTitle:'つながりの、その先に。',overview:'考えは実験になり、実験は新しい問いを生む。一本の糸をたどってみてください。',foot:'ページから章へ、研究から遊べる実験へ。線をたどってみてください。',results:'件の行き先',noResults:'見つかりませんでした。別の言葉で検索してください。',story:'歩み続ける人生',storyNote:'今と、これまでを読む' },
};
const newTab: Record<HomeLocale, string> = {
  en: 'Opens in a new tab',
  'zh-Hans': '在新标签页中打开',
  'zh-Hant': '在新分頁中開啟',
  ja: '新しいタブで開きます',
};
export const knowledgeCopy = (locale: HomeLocale) => ({ ...copy[locale], newTab: newTab[locale] });
