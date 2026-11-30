import type { Item } from '../data/types';
import { h, say, shuffle, speakBtn, toast } from '../ui/dom';
import { readingOf } from '../ui/item';
import { gamePool, kanaOnly, shortZh, SOURCES } from './gamewords';
import { PLAYERS } from './tictactoe';

/**
 * Two-player memory matching with two piles: Japanese (kana-only) cards on the left,
 * Chinese cards on the right, each an N×N grid (3×3 or 4×4).
 * On your turn flip one card from each pile. A match stays open, counts for you and
 * you go again; a miss turns both back over and the other team plays.
 * Most pairs at the end wins.
 */

const SIZES = [3, 4];
const MISMATCH_MS = 1100;

interface Card {
  item: Item;
  kind: 'ja' | 'zh';
  matched: boolean;
  el: HTMLButtonElement;
}

/** Pick words that can't be confused with each other and fit on the cards. */
function pickWords(source: string, count: number, size: number): Item[] {
  // 4×4 cards are narrower, so allow shorter words there
  const maxKana = size === 3 ? 8 : 6;
  const maxZh = size === 3 ? 6 : 5;
  const out: Item[] = [];
  const zh = new Set<string>();
  const kana = new Set<string>();
  const emoji = new Set<string>();
  for (const it of shuffle(gamePool(source))) {
    const z = shortZh(it);
    const k = kanaOnly(it);
    if (k.length > maxKana || z.length > maxZh || zh.has(z) || kana.has(k) || (it.emoji && emoji.has(it.emoji))) continue;
    zh.add(z);
    kana.add(k);
    emoji.add(it.emoji);
    out.push(it);
    if (out.length === count) break;
  }
  return out;
}

export function memoryGame(body: HTMLElement, back: () => void) {
  let source = 'all';
  let size = 3;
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
        h('b', {}, '🧠 雙人記憶配對'),
        h('span'),
      ),
      h(
        'div',
        { class: 'callout' },
        '左邊是日文卡（只有假名），右邊是中文卡。輪到你時左右各翻一張：意思相同就配對成功，卡片歸你並且可以再翻一次；配錯就蓋回去換對方。全部配完後，配對最多的隊伍獲勝！',
      ),
      h(
        'div',
        { class: 'ttt-vs' },
        h('div', { class: 'ttt-player p0' }, h('img', { src: PLAYERS[0].img, alt: '' }), h('b', {}, PLAYERS[0].name)),
        h('span', { class: 'ttt-vs-x' }, 'VS'),
        h('div', { class: 'ttt-player p1' }, h('img', { src: PLAYERS[1].img, alt: '' }), h('b', {}, PLAYERS[1].name)),
      ),
      h('h3', {}, '卡牌數量'),
      h(
        'div',
        { class: 'row', style: 'margin-bottom:12px' },
        SIZES.map((n) => pill(`日文 ${n}×${n}＋中文 ${n}×${n}（${n * n} 組）`, n === size, () => ((size = n), setup()))),
      ),
      h('h3', {}, '出題範圍'),
      h('div', { class: 'row', style: 'margin-bottom:16px' }, SOURCES.map((s) => pill(s.label, s.id === source, () => ((source = s.id), setup())))),
      h('button', { class: 'primary', type: 'button', style: 'width:100%;min-height:52px;font-size:1.1rem', onclick: () => play() }, '開始對戰'),
    );
  };

  const play = () => {
    const words = pickWords(source, size * size, size);
    // with the 五十音 source the right pile holds romaji, not Chinese
    const rightLabel = source === 'kana' ? '拼音' : '中文';
    const score = [0, 0];
    let turn: 0 | 1 = starter;
    let open: Card[] = [];
    let locked = false;
    let done = 0;

    const scoreEls = [h('b', {}, '0'), h('b', {}, '0')];
    const panels = PLAYERS.map((p, i) =>
      h('div', { class: `mm-team ${p.cls}` }, h('img', { src: p.img, alt: '' }), h('div', {}, h('div', { class: 'mm-team-name' }, p.name), h('div', {}, '配對 ', scoreEls[i]))),
    );
    const status = h('div', { class: 'ttt-status' });

    const showTurn = () => {
      panels.forEach((el, i) => el.classList.toggle('active', i === turn));
      status.className = `ttt-status ${PLAYERS[turn].cls}`;
      status.replaceChildren(h('img', { src: PLAYERS[turn].img, alt: '' }), `輪到 ${PLAYERS[turn].name}：左右各翻一張`);
    };

    const flip = (c: Card) => {
      if (c.matched) {
        if (c.kind === 'ja') say(c.item.kana);
        return;
      }
      if (open.includes(c)) {
        // tapping the face-up Japanese card again replays its sound
        if (c.kind === 'ja') say(c.item.kana);
        return;
      }
      if (locked) return;
      if (open.some((o) => o.kind === c.kind)) {
        toast(c.kind === 'ja' ? `這邊已經翻了一張，請翻右邊的${rightLabel}卡` : '這邊已經翻了一張，請翻左邊的日文卡');
        return;
      }
      c.el.classList.add('flipped');
      if (c.kind === 'ja') say(c.item.kana);
      open.push(c);
      if (open.length < 2) return;

      const [a, b] = open;
      if (a.item === b.item) {
        a.matched = b.matched = true;
        for (const x of [a, b]) x.el.classList.add('matched', PLAYERS[turn].cls);
        open = [];
        score[turn]++;
        scoreEls[turn].textContent = String(score[turn]);
        done++;
        if (done === words.length) {
          window.setTimeout(finish, 700);
        } else {
          toast(`⭕ ${PLAYERS[turn].name} 配對成功，再翻一次！`);
        }
      } else {
        locked = true;
        a.el.classList.add('miss');
        b.el.classList.add('miss');
        window.setTimeout(() => {
          a.el.classList.remove('flipped', 'miss');
          b.el.classList.remove('flipped', 'miss');
          open = [];
          locked = false;
          turn = turn === 0 ? 1 : 0;
          showTurn();
        }, MISMATCH_MS);
      }
    };

    const makePile = (kind: 'ja' | 'zh') =>
      shuffle(words).map((item) => {
        const c: Card = { item, kind, matched: false, el: null as unknown as HTMLButtonElement };
        const face =
          kind === 'ja'
            ? h('div', { class: 'mm-face mm-ja' }, h('span', { class: 'mm-text jp' }, kanaOnly(item)), h('span', { class: 'mm-sound', 'aria-hidden': 'true' }, '🔊'))
            : h('div', { class: 'mm-face mm-zh' }, h('span', { class: 'mm-text' }, shortZh(item)));
        c.el = h(
          'button',
          { class: 'mm-card', type: 'button', 'aria-label': kind === 'ja' ? '翻開日文卡' : '翻開中文卡', 'data-pair': words.indexOf(item), onclick: () => flip(c) },
          h('div', { class: 'mm-inner' }, h('div', { class: `mm-face mm-back ${kind}` }, h('span', {}, kind === 'ja' ? '日' : rightLabel[0])), face),
        );
        return c;
      });

    const jaPile = makePile('ja');
    const zhPile = makePile('zh');

    body.replaceChildren(
      h(
        'div',
        { class: 'scorebar' },
        h('button', { class: 'ghost small', type: 'button', onclick: setup }, '← 結束'),
        h('span', { class: 'muted' }, `戰績 ${wins[0]} : ${wins[1]}`),
        h('span'),
      ),
      h('div', { class: 'mm-teams' }, panels),
      status,
      h(
        'div',
        { class: `mm-piles n${size}` },
        h('div', { class: 'mm-pile' }, h('div', { class: 'mm-pile-title ja' }, '日文'), h('div', { class: 'mm-grid' }, jaPile.map((c) => c.el))),
        h('div', { class: 'mm-pile' }, h('div', { class: 'mm-pile-title zh' }, rightLabel), h('div', { class: 'mm-grid' }, zhPile.map((c) => c.el))),
      ),
    );
    showTurn();

    const finish = () => {
      const winner = score[0] === score[1] ? null : score[0] > score[1] ? 0 : 1;
      if (winner !== null) wins[winner]++;
      starter = starter === 0 ? 1 : 0; // the other team opens next game
      body.replaceChildren(
        h(
          'div',
          { class: 'card stack', style: 'text-align:center' },
          winner === null
            ? h('div', { style: 'font-size:3rem' }, '🤝')
            : h('img', { src: PLAYERS[winner].img, alt: '', style: 'width:140px;height:120px;object-fit:contain;margin:0 auto' }),
          h('h2', {}, winner === null ? '平手！' : `🎉 ${PLAYERS[winner].name} 獲勝！`),
          h('p', { style: 'font-size:1.2rem;font-weight:700' }, `${PLAYERS[0].name} ${score[0]} 組 : ${score[1]} 組 ${PLAYERS[1].name}`),
          h('p', { class: 'muted' }, `總戰績 ${wins[0]} : ${wins[1]}`),
          h(
            'div',
            { class: 'stack', style: 'text-align:left' },
            h('b', {}, `這局的 ${words.length} 個單字：`),
            words.map((w) =>
              h(
                'div',
                { class: 'row' },
                h('span', {}, w.emoji),
                h('span', { class: 'jp', style: 'font-size:1.1rem;font-weight:700' }, w.jp),
                h('span', { class: 'muted' }, readingOf(w)),
                h('span', {}, `→ ${shortZh(w)}`),
                h('div', { class: 'spacer' }),
                speakBtn(w.kana),
              ),
            ),
          ),
          h(
            'div',
            { class: 'row', style: 'justify-content:center' },
            h('button', { class: 'ghost', type: 'button', onclick: setup }, '換設定'),
            h('button', { class: 'primary', type: 'button', onclick: play }, '再來一局'),
          ),
        ),
      );
    };
  };

  setup();
}
