import { signCategories } from '../data/signs';
import { chips, h } from '../ui/dom';
import { favList, itemCard, touchesFav } from '../ui/item';
import { getLastTab, setLastTab } from '../storage';

const FAV_TAB = 'favs';

export function renderSigns(root: HTMLElement) {
  const tabs = [{ id: FAV_TAB, label: '❤️ 我的最愛' }, ...signCategories.map((c) => ({ id: c.id, label: c.label }))];
  let cat = getLastTab('signs') ?? signCategories[0].id;
  if (!tabs.some((t) => t.id === cat)) cat = signCategories[0].id;
  const body = h('div');

  const draw = () => {
    if (cat === FAV_TAB) {
      body.replaceChildren(favList(signCategories.flatMap((c) => c.items), { sign: true }));
      return;
    }
    const c = signCategories.find((x) => x.id === cat)!;
    const items = [...c.items.filter(touchesFav), ...c.items.filter((it) => !touchesFav(it))];
    body.replaceChildren(h('div', { class: 'items' }, items.map((it) => itemCard(it, { sign: true }))));
  };

  root.append(
    h('div', { class: 'page-title' }, h('h1', {}, '告示・路牌'), h('span', { class: 'muted' }, '長得像現場的牌子')),
    h(
      'div',
      { class: 'callout' },
      '🎨 看顏色就先懂一半：黃色＝出口、綠色＝緊急出口／安全、紅色＝禁止、藍色＝指引。',
    ),
    chips(tabs, cat, (id) => {
      cat = id;
      setLastTab('signs', id);
      draw();
    }),
    body,
  );
  draw();
}
