import { identityHomeAlternates, identityProfiles, type IdentityLocale } from './identity';

export const albumPath = (locale: IdentityLocale) => identityProfiles[locale].homePath + 'photo/';
export const albumAlternates = identityHomeAlternates.map(({ hreflang, path }) => ({ hreflang, path: path + 'photo/' }));

export const album = {
  en: {
    heading: ['Inside the', 'Watch'], title: 'Inside the Watch',
    intro: 'A cup of tea in Tokyo found its way onto my watch. Turn the dial and see what else I kept.',
    edition: 'A photo album', link: 'Open the photo album', index: 'All photographs',
    previous: 'Previous photograph', next: 'Next photograph', play: 'Play', pause: 'Pause',
    music: 'Music · Moon on the Water', retry: 'Music unavailable. Tap the note to try again.',
    close: 'Close', enlarge: 'Enlarge photograph', year: 'Go to year', home: 'Back to the watch',
  },
  'zh-Hans': {
    heading: ['光阴', '小集'], title: '光阴小集',
    intro: '在东京喝的一盏茶，后来住进了腕表。拨一拨指针，看看我还留住了什么。',
    edition: '岁月留影', link: '翻阅光阴小集', index: '全部照片',
    previous: '上一张', next: '下一张', play: '播放', pause: '暂停',
    music: '配乐《水中月》', retry: '音乐暂时无法播放。轻点音符重试。',
    close: '关闭', enlarge: '放大照片', year: '跳至年份', home: '回到腕表',
  },
  'zh-Hant': {
    heading: ['光陰', '小集'], title: '光陰小集',
    intro: '在東京喝的一盞茶，後來住進了腕錶。撥一撥指針，看看我還留住了什麼。',
    edition: '歲月留影', link: '翻閱光陰小集', index: '全部照片',
    previous: '上一張', next: '下一張', play: '播放', pause: '暫停',
    music: '配樂《水中月》', retry: '音樂暫時無法播放。輕點音符重試。',
    close: '關閉', enlarge: '放大照片', year: '跳至年份', home: '回到腕錶',
  },
  ja: {
    heading: ['時の', '小景'], title: '時の小景',
    intro: '東京で飲んだ一杯のお茶が、いつしか私の腕時計に。針を回して、ほかの思い出もご一緒に。',
    edition: '写真帖', link: '写真帖を開く', index: 'すべての写真',
    previous: '前の写真', next: '次の写真', play: '再生', pause: '一時停止',
    music: '音楽「水面の月」', retry: '音楽を再生できません。音符をもう一度タップしてください。',
    close: '閉じる', enlarge: '写真を拡大', year: '年を選ぶ', home: '時計に戻る',
  },
};
