import { findFood, foodCategories, menuBoards, type MenuBoard } from '../data/food';
import { chips, h, say, sheet, speakBtn } from '../ui/dom';
import { favList, itemCard, touchesFav } from '../ui/item';
import { getLastTab, setLastTab } from '../storage';

const MENU_TAB = 'boards';
const FAV_TAB = 'favs';

export function renderFood(root: HTMLElement) {
  const tabs = [{ id: FAV_TAB, label: '❤️ 我的最愛' }, { id: MENU_TAB, label: '📜 看菜單練習' }, ...foodCategories.map((c) => ({ id: c.id, label: c.label }))];
  let cat = getLastTab('food') ?? MENU_TAB;
  if (!tabs.some((t) => t.id === cat)) cat = MENU_TAB;
  const body = h('div');

  const draw = () => {
    if (cat === MENU_TAB) {
      body.replaceChildren(
        h('div', { class: 'callout' }, '👆 點菜單上任何一行，看每個字的意思和發音。'),
        h('div', { class: 'stack' }, menuBoards.map(board)),
      );
      return;
    }
    if (cat === FAV_TAB) {
      body.replaceChildren(favList(foodCategories.flatMap((c) => c.items)));
      return;
    }
    const c = foodCategories.find((x) => x.id === cat)!;
    const items = [...c.items.filter(touchesFav), ...c.items.filter((it) => !touchesFav(it))];
    body.replaceChildren(h('div', { class: 'items' }, items.map((it) => itemCard(it))));
  };

  root.append(
    h('div', { class: 'page-title' }, h('h1', {}, '點餐・菜單'), h('span', { class: 'muted' }, '看懂菜單、講得出單字')),
    chips(tabs, cat, (id) => {
      cat = id;
      setLastTab('food', id);
      draw();
    }),
    body,
  );
  draw();
}

function board(b: MenuBoard) {
  return h(
    'div',
    { class: 'menu-board' },
    h('h3', {}, b.title),
    h('div', { style: 'text-align:center;font-size:0.8rem;color:#f2c48d;margin-bottom:6px' }, b.subtitle),
    b.lines.map((line) => {
      const refs = line.refs.map(findFood).filter((x) => !!x);
      const gloss = refs.map((r) => `${r!.emoji}${r!.zh}`).join(' + ');
      return h(
        'button',
        {
          class: 'menu-line',
          type: 'button',
          onclick: () => {
            say(line.jp);
            sheet(
              h(
                'div',
                { class: 'stack' },
                h('h2', { class: 'jp' }, line.jp),
                h('div', { class: 'row' }, h('b', {}, line.price), speakBtn(line.jp)),
                line.price === '時価' ? h('div', { class: 'callout' }, '⚠️ 時価＝時價，點之前先問：「いくらですか？」（多少錢？）') : null,
                h('div', { class: 'muted' }, '這一行裡的單字：'),
                refs.map((r) => itemCard(r!)),
              ),
            );
          },
        },
        h('span', {}, h('span', { class: 'name' }, line.jp), h('span', { class: 'gloss' }, gloss)),
        h('span', { class: 'dots' }),
        h('span', { class: 'price' }, line.price),
      );
    }),
  );
}
