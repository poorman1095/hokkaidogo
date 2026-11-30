import { shopCategories } from '../data/shopping';
import { chips, h } from '../ui/dom';
import { favList, itemCard, touchesFav } from '../ui/item';
import { getLastTab, setLastTab } from '../storage';

const FAV_TAB = 'favs';

/** 血拚: clothing (衣服・帽子圍巾手套・鞋子包包・試穿結帳) and Hokkaido souvenirs. */
export function renderShopping(root: HTMLElement) {
  const tabs = [{ id: FAV_TAB, label: '❤️ 我的最愛' }, ...shopCategories.map((c) => ({ id: c.id, label: c.label }))];
  let cat = getLastTab('shop') ?? shopCategories[0].id;
  if (!tabs.some((t) => t.id === cat)) cat = shopCategories[0].id;
  const body = h('div');

  const draw = () => {
    if (cat === FAV_TAB) {
      body.replaceChildren(favList(shopCategories.flatMap((c) => c.items)));
      return;
    }
    const c = shopCategories.find((x) => x.id === cat)!;
    const items = [...c.items.filter(touchesFav), ...c.items.filter((it) => !touchesFav(it))];
    body.replaceChildren(h('div', { class: 'items' }, items.map((it) => itemCard(it))));
  };

  root.append(
    h('div', { class: 'page-title' }, h('h1', {}, '血拚'), h('span', { class: 'muted' }, '買衣物、買伴手禮')),
    h('div', { class: 'callout' }, '👕 前四類是買衣物（衣服、帽子圍巾手套、鞋子包包、試穿結帳），🍪 後三類是北海道伴手禮。'),
    chips(tabs, cat, (id) => {
      cat = id;
      setLastTab('shop', id);
      draw();
    }),
    body,
  );
  draw();
}
