import { diaryLanguage } from './editionMetadata';
import { Converter } from 'opencc-js';
import { parseFragment, serialize, type DefaultTreeAdapterMap } from 'parse5';
import type { CollectionEntry } from 'astro:content';

type Diary = CollectionEntry<'diary'>;
export function traditionalSource(family: Diary[]) {
  const lang = (e: Diary) => diaryLanguage(e.data.inLanguage, e.body ?? '', e.data.originalLanguage);
  if (family.some(e => lang(e) === 'zh-Hant')) return;
  return family.find(e => lang(e) === 'zh-Hans');
}
export function traditionalPath(source: Diary) {
  return new URL(source.data.canonical).pathname.replace(/(?:zh-hans\/)?$/, 'zh-hant/');
}

// Standard traditional characters only. No regional vocabulary substitution.
let convert: ReturnType<typeof Converter> | undefined;
export function traditional(text: string) {
  convert ??= Converter({from: 'cn', to: 't'});
  return convert(text);
}
export function traditionalHtml(html: string) {
  const fragment = parseFragment(html);
  function visit(node: DefaultTreeAdapterMap['node']) {
    if ('value' in node && node.nodeName === '#text') node.value = traditional(node.value);
    if ('tagName' in node) {
      if (['script','style','code','pre','kbd','samp','svg','math'].includes(node.tagName)
        || node.attrs.some(a => (a.name === 'translate' && a.value === 'no') ||
          (a.name === 'lang' && !/^zh(?:-Hans|-CN)?$/i.test(a.value)))) return;
      for (const attr of node.attrs) {
        if (['alt','title','aria-label'].includes(attr.name)) attr.value = traditional(attr.value);
        if (attr.name === 'lang') attr.value = 'zh-Hant';
      }
    }
    if ('childNodes' in node) node.childNodes.forEach(visit);
  }
  visit(fragment);
  return serialize(fragment);
}
