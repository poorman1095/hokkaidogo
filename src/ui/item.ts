import type { Item } from '../data/types';
import { toKata } from '../data/kana';
import { examplesFor } from '../data/examples';
import { h, heartBtn, speakBtn } from './dom';
import { favFirst, isFav } from '../storage';

/** Reading line: hide it when the word is already written in kana. */
export function readingOf(it: Item): string {
  const same = it.jp === it.kana || it.jp === toKata(it.kana);
  return same ? it.romaji : `${it.kana}・${it.romaji}`;
}

/** Japanese-style mock sign. */
export function signFace(it: Item) {
  const style = it.style ?? 'navy';
  if (style === 'station') {
    return h(
      'div',
      { class: 'sign station' },
      h('div', { class: 'ja-s' }, it.jp),
      h('div', { style: 'font-size:0.85rem' }, it.kana),
      h('div', { class: 'en-s' }, it.en),
    );
  }
  if (style === 'stop') {
    return h('div', { class: 'sign stop' }, h('div', { class: 'ja-s' }, it.jp));
  }
  return h(
    'div',
    { class: `sign ${style}` },
    h('span', { class: 'pict', 'aria-hidden': 'true' }, it.emoji),
    h('div', { class: 'txt' }, h('span', { class: 'ja-s' }, it.jp), h('span', { class: 'en-s' }, it.en)),
  );
}

export const itemKey = (it: Item) => `item:${it.jp}`;
export const exKey = (ja: string) => `ex:${ja}`;

/** Word is favorited itself, or one of its sentences is. */
export function touchesFav(it: Item): boolean {
  return isFav(itemKey(it)) || examplesFor(it.jp).some(([ja]) => isFav(exKey(ja)));
}

/** Every favorited word (or word with a favorited sentence), or a hint when there are none. */
export function favList(all: Item[], opts: { sign?: boolean } = {}) {
  const favs = all.filter(touchesFav);
  if (!favs.length) {
    return h('div', { class: 'callout' }, '還沒有最愛。點單字或句子旁邊的 🤍，就會加到這裡，也會排在每個分類的最上面。');
  }
  return h('div', { class: 'items' }, favs.map((it) => itemCard(it, opts)));
}

export function itemCard(it: Item, opts: { sign?: boolean } = {}) {
  return h(
    'div',
    { class: 'card item' },
    opts.sign ? signFace(it) : null,
    h(
      'div',
      { class: 'item-head' },
      opts.sign ? null : h('div', { class: 'emoji', 'aria-hidden': 'true' }, it.emoji),
      h(
        'div',
        { style: 'flex:1;min-width:0' },
        opts.sign ? null : h('div', { class: 'jpw' }, it.jp),
        h('div', { class: 'kana' }, readingOf(it)),
        h('div', { class: 'zh' }, it.zh),
        h('div', { class: 'en-t' }, it.en),
      ),
      heartBtn(itemKey(it)),
    ),
    it.note ? h('div', { class: 'note' }, `💡 ${it.note}`) : null,
    h('div', { class: 'actions' }, speakBtn(it.kana, 'ja-JP'), speakBtn(it.en, 'en-US')),
    phrases(it.jp),
  );
}

/** Collapsible "常用句" list under a word card; favorite sentences on top. */
function phrases(jp: string) {
  const list = examplesFor(jp);
  if (!list.length) return null;
  const body = h('div');
  const draw = () => {
    body.replaceChildren(
      ...favFirst(list, ([ja]) => exKey(ja)).map(([ja, romaji, zh]) =>
        h(
          'div',
          { class: 'phrase-line' },
          h('div', { class: 'phrase-text' }, h('div', { class: 'jp ja-line' }, ja), h('div', { class: 'romaji' }, romaji), h('div', { class: 'zh-line' }, zh)),
          speakBtn(ja, 'ja-JP', '🔊'),
          heartBtn(exKey(ja), draw),
        ),
      ),
    );
  };
  draw();
  const anyFav = list.some(([ja]) => isFav(exKey(ja)));
  return h('details', { class: 'phrases', open: anyFav }, h('summary', {}, `💬 常用句（${list.length}）`), body);
}
