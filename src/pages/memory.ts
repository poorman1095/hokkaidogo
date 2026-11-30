import type { Item } from '../data/types';
import { h, say, shuffle, speakBtn, toast } from '../ui/dom';
import { readingOf } from '../ui/item';
import { gamePool, kanaOnly, shortZh, SOURCES } from './gamewords';

/**
 * Memory matching with two piles: Japanese (kana-only) cards on the left,
 * Chinese cards on the right, each an N×N grid (3×3 or 4×4).
 * Each turn flips one card from each pile; a matching pair stays open and scores,
 * otherwise both turn back over.
 */

const SIZES = [3, 4];
const MISMATCH_MS = 1000;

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
    if (k.length > maxKana || z.length > maxZh || zh.has(z) || kana.has(k) || emoji.has(it.emoji)) continue;
    zh.add(z);
    kana.add(k);
    emoji.add(it.emoji);
    out.push(it);
    if (out.length === count) break;
  }
  return out;
}

/** 100 per pair, minus 10 per miss, never below 0. */
export function scoreOf(pairs: number, misses: number): number {
  return Math.max(0, pairs * 100 - misses * 10);
}

/** Rank by misses per pair, so 3×3 and 4×4 are judged the same way. */
function rankOf(misses: number, pairs: number): { rank: string; msg: string } {
  const r = misses / pairs;
  if (r <= 0.5) return { rank: 'S', msg: '記憶力驚人！' };
  if (r <= 1) return { rank: 'A', msg: '很厲害，翻沒幾次就全配完了。' };
  if (r <= 1.6) return { rank: 'B', msg: '不錯喔，再玩幾次會更快。' };
  if (r <= 2.3) return { rank: 'C', msg: '全部配完了！記住的單字越來越多。' };
  return { rank: '加油', msg: '配完就是勝利，多玩幾次假名會越來越熟。' };
}

const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function memoryGame(body: HTMLElement, back: () => void) {
  let source = 'all';
  let size = 3;
  let timer: number | undefined;
  const stopTimer = () => window.clearInterval(timer);

  const setup = () => {
    stopTimer();
    const pill = (label: string, active: boolean, onclick: () => void) =>
      h('button', { class: `chip${active ? ' active' : ''}`, type: 'button', onclick }, label);
    body.replaceChildren(
      h(
        'div',
        { class: 'scorebar' },
        h('button', { class: 'ghost small', type: 'button', onclick: () => (stopTimer(), back()) }, '← 返回'),
        h('b', {}, '🧠 記憶配對'),
        h('span'),
      ),
      h(
        'div',
        { class: 'callout' },
        '左邊是日文卡（只有假名），右邊是中文卡。每次左右各翻一張，意思相同就配對成功，會一直開著並加分；配錯就蓋回去。日文卡翻開時會念出發音。',
      ),
      h('h3', {}, '卡牌數量'),
      h(
        'div',
        { class: 'row', style: 'margin-bottom:12px' },
        SIZES.map((n) => pill(`日文 ${n}×${n}＋中文 ${n}×${n}（${n * n} 組）`, n === size, () => ((size = n), setup()))),
      ),
      h('h3', {}, '出題範圍'),
      h('div', { class: 'row', style: 'margin-bottom:16px' }, SOURCES.map((s) => pill(s.label, s.id === source, () => ((source = s.id), setup())))),
      h('button', { class: 'primary', type: 'button', style: 'width:100%;min-height:52px;font-size:1.1rem', onclick: () => play() }, '開始配對'),
    );
  };

  const play = () => {
    stopTimer();
    const words = pickWords(source, size * size, size);
    let pairs = 0;
    let misses = 0;
    let seconds = 0;
    let open: Card[] = [];
    let locked = false;

    const pairsEl = h('b', {}, `0 / ${words.length}`);
    const scoreEl = h('b', {}, '0');
    const missEl = h('b', {}, '0');
    const timeEl = h('span', {}, '0:00');

    const updateStats = () => {
      pairsEl.textContent = `${pairs} / ${words.length}`;
      scoreEl.textContent = String(scoreOf(pairs, misses));
      missEl.textContent = String(misses);
    };

    const flip = (c: Card) => {
      if (c.matched) {
        if (c.kind === 'ja') say(c.item.kana);
        return;
      }
      if (locked || open.includes(c)) return;
      if (open.some((o) => o.kind === c.kind)) {
        toast(c.kind === 'ja' ? '這邊已經翻了一張，請翻右邊的中文卡' : '這邊已經翻了一張，請翻左邊的日文卡');
        return;
      }
      c.el.classList.add('flipped');
      if (c.kind === 'ja') say(c.item.kana);
      open.push(c);
      if (open.length < 2) return;

      const [a, b] = open;
      if (a.item === b.item) {
        a.matched = b.matched = true;
        a.el.classList.add('matched');
        b.el.classList.add('matched');
        open = [];
        pairs++;
        updateStats();
        if (pairs === words.length) window.setTimeout(finish, 600);
      } else {
        misses++;
        updateStats();
        locked = true;
        a.el.classList.add('miss');
        b.el.classList.add('miss');
        window.setTimeout(() => {
          a.el.classList.remove('flipped', 'miss');
          b.el.classList.remove('flipped', 'miss');
          open = [];
          locked = false;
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
          h('div', { class: 'mm-inner' }, h('div', { class: `mm-face mm-back ${kind}` }, h('span', {}, kind === 'ja' ? '日' : '中')), face),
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
        h('span', { class: 'muted' }, '⏱ ', timeEl),
        h('span'),
      ),
      h(
        'div',
        { class: 'mm-stats' },
        h('div', {}, h('span', { class: 'muted' }, '配對'), pairsEl),
        h('div', {}, h('span', { class: 'muted' }, '分數'), scoreEl),
        h('div', {}, h('span', { class: 'muted' }, '失敗'), missEl),
      ),
      h(
        'div',
        { class: `mm-piles n${size}` },
        h('div', { class: 'mm-pile' }, h('div', { class: 'mm-pile-title ja' }, '日文'), h('div', { class: 'mm-grid' }, jaPile.map((c) => c.el))),
        h('div', { class: 'mm-pile' }, h('div', { class: 'mm-pile-title zh' }, '中文'), h('div', { class: 'mm-grid' }, zhPile.map((c) => c.el))),
      ),
    );

    timer = window.setInterval(() => {
      if (!timeEl.isConnected) return stopTimer();
      seconds++;
      timeEl.textContent = fmtTime(seconds);
    }, 1000);

    const finish = () => {
      stopTimer();
      const r = rankOf(misses, words.length);
      body.replaceChildren(
        h(
          'div',
          { class: 'card stack', style: 'text-align:center' },
          h('div', { class: `rank ${r.rank.length === 1 ? r.rank : 'F'}` }, r.rank),
          h('h2', {}, `分數 ${scoreOf(pairs, misses)}`),
          h('p', { class: 'muted' }, `${words.length} 組全部配對完成，失敗 ${misses} 次，用時 ${fmtTime(seconds)}。${r.msg}`),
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
            h('button', { class: 'primary', type: 'button', onclick: play }, '再玩一局'),
          ),
        ),
      );
    };
  };

  setup();
}
