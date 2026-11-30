import { signCategories } from '../data/signs';
import { foodCategories } from '../data/food';
import type { Item } from '../data/types';
import { cardCorners } from '../ui/art';
import { h, shuffle, speakBtn } from '../ui/dom';
import { readingOf } from '../ui/item';

/**
 * Two-player tic-tac-toe on face-down word cards.
 * Flip a card, answer it (4 choices): right → claim the square; wrong → the card is
 * covered again with a new word. First to get three in a row wins.
 */

interface Player {
  name: string;
  img: string;
  cls: string;
}

const PLAYERS: [Player, Player] = [
  { name: '雪精靈隊', img: 'art/enaga.png', cls: 'p0' },
  { name: '企鵝隊', img: 'art/penguin.png', cls: 'p1' },
];

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const SOURCES = [
  { id: 'all', label: '全部' },
  { id: 'signs', label: '🚉 告示' },
  { id: 'food', label: '🍜 點餐' },
];

function pool(source: string): Item[] {
  // station and place names read almost the same in Chinese, so they'd be free squares
  const signs = signCategories.filter((c) => c.id !== 'stations' && c.id !== 'place').flatMap((c) => c.items);
  const food = foodCategories.flatMap((c) => c.items);
  const all = source === 'signs' ? signs : source === 'food' ? food : [...signs, ...food];
  // a question whose Chinese is just the same kanji would be a free square
  return all.filter((it) => !it.zh.startsWith(it.jp));
}

const KANJI = /[㐀-鿿々〆]/;

/** The word as kana: katakana words stay as written, anything with kanji shows its hiragana reading. */
function kanaOnly(it: Item): string {
  return KANJI.test(it.jp) ? it.kana : it.jp;
}

interface Cell {
  item: Item;
  owner: 0 | 1 | null;
}

export function ticTacToe(body: HTMLElement, back: () => void) {
  let source = 'all';
  let starter: 0 | 1 = 0;
  const wins = [0, 0];

  const setup = () => {
    const pill = (label: string, active: boolean, onclick: () => void) =>
      h('button', { class: `chip${active ? ' active' : ''}`, type: 'button', onclick }, label);
    body.replaceChildren(
      h(
        'div',
        { class: 'scorebar' },
        h('button', { class: 'ghost small', type: 'button', onclick: back }, '← 返回'),
        h('b', {}, '⭕❌ 雙人井字卡牌'),
        h('span'),
      ),
      h(
        'div',
        { class: 'callout' },
        '兩人輪流掀一張卡來答題：答對就佔下那一格；答錯的話卡片會重新蓋起來，而且換成新的題目。先連成一條線（橫、直、斜）的人獲勝！',
      ),
      h(
        'div',
        { class: 'ttt-vs' },
        h('div', { class: 'ttt-player p0' }, h('img', { src: PLAYERS[0].img, alt: '' }), h('b', {}, PLAYERS[0].name)),
        h('span', { class: 'ttt-vs-x' }, 'VS'),
        h('div', { class: 'ttt-player p1' }, h('img', { src: PLAYERS[1].img, alt: '' }), h('b', {}, PLAYERS[1].name)),
      ),
      h('h3', {}, '出題範圍'),
      h('div', { class: 'row', style: 'margin-bottom:16px' }, SOURCES.map((s) => pill(s.label, s.id === source, () => ((source = s.id), setup())))),
      h('button', { class: 'primary', type: 'button', style: 'width:100%;min-height:52px;font-size:1.1rem', onclick: () => play() }, '開始對戰'),
    );
  };

  const play = () => {
    const deck = shuffle(pool(source));
    let next = 0;
    const draw = (): Item => {
      if (next >= deck.length) {
        deck.push(...shuffle(pool(source)));
      }
      return deck[next++];
    };
    const cells: Cell[] = Array.from({ length: 9 }, () => ({ item: draw(), owner: null }));
    let turn: 0 | 1 = starter;
    let winLine: number[] | null = null;
    let over = false;

    const render = () => {
      const p = PLAYERS[turn];
      const status = over
        ? winLine
          ? h('div', { class: `ttt-status ${PLAYERS[cells[winLine[0]].owner!].cls}` }, h('img', { src: PLAYERS[cells[winLine[0]].owner!].img, alt: '' }), `🎉 ${PLAYERS[cells[winLine[0]].owner!].name} 獲勝！`)
          : h('div', { class: 'ttt-status' }, '🤝 平手！九格都被佔滿了')
        : h('div', { class: `ttt-status ${p.cls}` }, h('img', { src: p.img, alt: '' }), `輪到 ${p.name}，選一張卡`);

      body.replaceChildren(
        h(
          'div',
          { class: 'scorebar' },
          h('button', { class: 'ghost small', type: 'button', onclick: setup }, '← 結束'),
          h('span', { class: 'muted' }, `戰績 ${PLAYERS[0].name} ${wins[0]} : ${wins[1]} ${PLAYERS[1].name}`),
          h('span'),
        ),
        status,
        h(
          'div',
          { class: 'ttt-grid' },
          cells.map((c, i) => {
            if (c.owner !== null) {
              const owner = PLAYERS[c.owner];
              return h(
                'div',
                { class: `ttt-cell owned ${owner.cls}${winLine?.includes(i) ? ' win' : ''}`, 'aria-label': `${owner.name} 的格子` },
                h('img', { src: owner.img, alt: '' }),
              );
            }
            return h(
              'button',
              {
                class: 'ttt-cell covered',
                type: 'button',
                'aria-label': `掀開第 ${i + 1} 張卡`,
                disabled: over,
                onclick: () => ask(i),
              },
              h('span', { class: 'ttt-q' }, '？'),
            );
          }),
        ),
        over
          ? h(
              'div',
              { class: 'row', style: 'justify-content:center;margin-top:16px' },
              h('button', { class: 'ghost', type: 'button', onclick: setup }, '換設定'),
              h('button', { class: 'primary', type: 'button', onclick: () => play() }, '再來一局'),
            )
          : '',
      );
    };

    const finishIfDone = () => {
      for (const line of LINES) {
        const [a, b, c] = line;
        const o = cells[a].owner;
        if (o !== null && o === cells[b].owner && o === cells[c].owner) {
          winLine = line;
          over = true;
          wins[o]++;
          starter = starter === 0 ? 1 : 0; // the other side opens next game
          return;
        }
      }
      if (cells.every((c) => c.owner !== null)) {
        over = true;
        starter = starter === 0 ? 1 : 0;
      }
    };

    /** Full-screen question for cell i; can't be dismissed without answering. */
    const ask = (i: number) => {
      const cell = cells[i];
      const it = cell.item;
      const p = PLAYERS[turn];
      const others = pool(source).filter((x) => x.zh !== it.zh && x.emoji !== it.emoji);
      const options = shuffle([it.zh, ...[...new Set(shuffle(others).map((x) => x.zh))].slice(0, 3)]);
      let answered = false;

      const result = h('div', { class: 'ttt-result', 'aria-live': 'polite' });
      const nextBtn = h('button', { class: 'primary', type: 'button', style: 'width:100%;min-height:48px;margin-top:10px', hidden: true }, '');

      const choiceEls = options.map((opt) =>
        h(
          'button',
          {
            class: 'choice',
            type: 'button',
            style: 'font-family:inherit',
            onclick: () => {
              if (answered) return;
              answered = true;
              const ok = opt === it.zh;
              choiceEls.forEach((el, j) => {
                if (options[j] === it.zh) el.classList.add('ok');
                else if (options[j] === opt) el.classList.add('bad');
              });
              result.replaceChildren(
                ok
                  ? h('b', { style: 'color:var(--ok)' }, `⭕ 答對了！${p.name} 佔下這一格`)
                  : h('b', { style: 'color:var(--bad)' }, `❌ 答錯了，卡片會換題重新蓋上`),
                h('div', { class: 'muted' }, `${it.jp}（${readingOf(it)}）＝ ${it.zh}`),
              );
              if (ok) cell.owner = turn;
              else cell.item = draw();
              finishIfDone();
              nextBtn.textContent = over ? '看結果' : `換 ${PLAYERS[turn === 0 ? 1 : 0].name}`;
              nextBtn.hidden = false;
            },
          },
          opt,
        ),
      );

      const overlay = h(
        'div',
        { class: 'ttt-overlay', role: 'dialog', 'aria-modal': 'true' },
        h(
          'div',
          { class: 'ttt-panel' },
          h('div', { class: `ttt-status ${p.cls}`, style: 'margin:0 0 10px' }, h('img', { src: p.img, alt: '' }), `${p.name} 作答`),
          h(
            'div',
            { class: 'ttt-card theme-washi' },
            h(
              'div',
              { class: 'fc-face' },
              ...(['tl', 'tr', 'bl', 'br'] as const).map((pos, k) => h('span', { class: `fc-corner ${pos}` }, h('img', { src: cardCorners[k], alt: '' }))),
              // no picture and no kanji: kanji and emoji give away the meaning to Chinese readers
              h('div', { class: 'fc-jp' }, kanaOnly(it)),
              speakBtn(it.kana, 'ja-JP', '🔊 念日文'),
            ),
          ),
          h('div', { class: 'choices' }, choiceEls),
          result,
          nextBtn,
        ),
      );
      nextBtn.addEventListener('click', () => {
        overlay.remove();
        if (!over) turn = turn === 0 ? 1 : 0;
        render();
      });
      document.body.append(overlay);
    };

    render();
  };

  setup();
}
