import { phraseGroups, type Phrase } from '../data/phrases';
import { chips, h, say, speakBtn } from '../ui/dom';
import { getLastTab, setLastTab } from '../storage';

export function renderCards(root: HTMLElement) {
  let gid = getLastTab('cards') ?? phraseGroups[0].id;
  if (!phraseGroups.some((g) => g.id === gid)) gid = phraseGroups[0].id;
  const list = h('div', { class: 'items' });

  const draw = () => {
    const g = phraseGroups.find((x) => x.id === gid)!;
    list.replaceChildren(
      ...g.items.map((p) =>
        h(
          'button',
          { class: 'card phrase', type: 'button', onclick: () => showFull(p) },
          h('div', { class: 'emoji', 'aria-hidden': 'true' }, p.emoji),
          h('div', {}, h('div', { class: 'jpw' }, p.jp), h('div', { class: 'muted' }, p.zh)),
        ),
      ),
    );
  };

  root.append(
    h('div', { class: 'page-title' }, h('h1', {}, '指給店員看'), h('span', { class: 'muted' }, '點一下全螢幕放大')),
    chips(
      phraseGroups.map((g) => ({ id: g.id, label: g.label })),
      gid,
      (id) => {
        gid = id;
        setLastTab('cards', id);
        draw();
      },
    ),
    list,
  );
  draw();
}

function showFull(p: Phrase) {
  const overlay = h(
    'div',
    { class: 'show', role: 'dialog', 'aria-modal': 'true' },
    h('div', { class: 'emoji', 'aria-hidden': 'true' }, p.emoji),
    h('div', { class: 'jpbig' }, p.jp),
    h('div', { class: 'zh' }, `${p.zh}　/　${p.en}`),
    h('div', { class: 'romaji-big' }, p.romaji),
    h(
      'div',
      { class: 'actions' },
      speakBtn(p.say ?? p.jp, 'ja-JP', '🔊 念給他聽'),
      speakBtn(p.en, 'en-US'),
      h('button', { class: 'ghost', type: 'button', onclick: () => overlay.remove() }, '✕ 關閉'),
    ),
  );
  document.body.append(overlay);
  say(p.say ?? p.jp);
}
