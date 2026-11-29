import { signCategories } from '../data/signs';
import { foodCategories } from '../data/food';
import type { Item } from '../data/types';
import { artHtml, cardThemes, DEFAULT_THEME, type CardTheme } from '../ui/art';
import { h, shuffle, speakBtn } from '../ui/dom';
import { readingOf } from '../ui/item';
import { getCardTheme, recordAnswer, setCardTheme } from '../storage';

const COUNTS = [10, 30, 50];
const SOURCES = [
  { id: 'all', label: '全部' },
  { id: 'signs', label: '🚉 告示' },
  { id: 'food', label: '🍜 點餐' },
];

function pool(source: string): Item[] {
  const signs = signCategories.flatMap((c) => c.items);
  const food = foodCategories.flatMap((c) => c.items);
  return source === 'signs' ? signs : source === 'food' ? food : [...signs, ...food];
}

/** ≥90 S, 80–89 A, 70–79 B, 60–69 C, below 60 fails. */
export function rankOf(pct: number): { rank: string; cls: string; msg: string } {
  if (pct >= 90) return { rank: 'S', cls: 'S', msg: '太強了！北海道隨你逛！' };
  if (pct >= 80) return { rank: 'A', cls: 'A', msg: '很厲害，再一點點就 S 了！' };
  if (pct >= 70) return { rank: 'B', cls: 'B', msg: '不錯喔，多玩幾次會更熟。' };
  if (pct >= 60) return { rank: 'C', cls: 'C', msg: '及格了！把不會的再看一遍。' };
  return { rank: '不及格', cls: 'F', msg: '別灰心，錯的卡多翻幾次就記住了。' };
}

function currentTheme(): CardTheme {
  const id = getCardTheme() ?? DEFAULT_THEME;
  return cardThemes.find((t) => t.id === id) ?? cardThemes[0];
}

function corners(t: CardTheme) {
  return (['tl', 'tr', 'bl', 'br'] as const).map((pos, i) => {
    const el = h('span', { class: `fc-corner ${pos}` });
    el.innerHTML = artHtml(t.corners[i]);
    return el;
  });
}

/** A flip card. Front: emoji + Japanese + 🔊. Back: Chinese + reading + English. */
export function flipCard(it: Item, t: CardTheme, onFlip?: (flipped: boolean) => void) {
  const card = h(
    'div',
    { class: `fc theme-${t.id}`, role: 'button', tabindex: '0', 'aria-label': '點一下翻面' },
    h(
      'div',
      { class: 'fc-inner' },
      h(
        'div',
        { class: 'fc-face fc-front' },
        ...corners(t),
        h('div', { class: 'fc-emoji', 'aria-hidden': 'true' }, it.emoji),
        h('div', { class: 'fc-jp' }, it.jp),
        speakBtn(it.kana, 'ja-JP', '🔊 念日文'),
        h('div', { class: 'fc-hint' }, '點卡片翻面看中文'),
      ),
      h(
        'div',
        { class: 'fc-face fc-back' },
        ...corners(t),
        h('div', { class: 'fc-zh' }, it.zh),
        h('div', { class: 'fc-read' }, readingOf(it)),
        h('div', { class: 'fc-en' }, it.en),
      ),
    ),
  );
  const flip = () => {
    card.classList.toggle('flipped');
    onFlip?.(card.classList.contains('flipped'));
  };
  card.addEventListener('click', flip);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  });
  return card;
}

export function cardGame(body: HTMLElement, back: () => void) {
  let count = 10;
  let source = 'all';

  const sample: Item = { id: 'sample', jp: 'ラーメン', kana: 'らーめん', romaji: 'rāmen', zh: '拉麵', en: 'Ramen', emoji: '🍜' };

  const setup = () => {
    const theme = currentTheme();
    const pill = (label: string, active: boolean, onclick: () => void) =>
      h('button', { class: `chip${active ? ' active' : ''}`, type: 'button', onclick }, label);
    body.replaceChildren(
      h(
        'div',
        { class: 'scorebar' },
        h('button', { class: 'ghost small', type: 'button', onclick: back }, '← 返回'),
        h('b', {}, '🃏 卡牌遊戲'),
        h('span'),
      ),
      h('div', { class: 'callout' }, '看圖案和日文，先在心裡想中文意思，再翻牌對答案，自己判斷「會」或「不會」。'),
      h('h3', {}, '挑戰幾張？'),
      h('div', { class: 'row', style: 'margin-bottom:12px' }, COUNTS.map((n) => pill(`${n} 張`, n === count, () => ((count = n), setup())))),
      h('h3', {}, '出題範圍'),
      h('div', { class: 'row', style: 'margin-bottom:12px' }, SOURCES.map((s) => pill(s.label, s.id === source, () => ((source = s.id), setup())))),
      h('h3', {}, '卡牌設計'),
      h(
        'div',
        { class: 'theme-pick', style: 'margin-bottom:16px' },
        cardThemes.map((t) =>
          h(
            'button',
            { class: `theme-opt${t.id === theme.id ? ' active' : ''}`, type: 'button', onclick: () => (setCardTheme(t.id), setup()) },
            h('div', { style: 'max-width:130px;margin:0 auto 6px' }, flipCard(sample, t)),
            h('b', {}, t.name),
          ),
        ),
      ),
      h('button', { class: 'primary', type: 'button', style: 'width:100%;min-height:52px;font-size:1.1rem', onclick: () => play() }, `開始挑戰 ${count} 張`),
    );
  };

  const play = () => {
    const theme = currentTheme();
    const deck = shuffle(pool(source)).slice(0, count);
    let i = 0;
    let known = 0;
    const missed: Item[] = [];

    const show = () => {
      if (i >= deck.length) return finish();
      const it = deck[i];
      const actions = h('div', { class: 'row', style: 'justify-content:center;margin-top:16px;visibility:hidden' });
      const answer = (ok: boolean) => {
        recordAnswer(`card:${it.jp}`, ok);
        if (ok) known++;
        else missed.push(it);
        i++;
        show();
      };
      actions.append(
        h('button', { class: 'ghost', type: 'button', style: 'min-width:120px;min-height:48px', onclick: () => answer(false) }, '❌ 不會'),
        h('button', { class: 'primary', type: 'button', style: 'min-width:120px;min-height:48px', onclick: () => answer(true) }, '⭕ 會'),
      );
      body.replaceChildren(
        h(
          'div',
          { class: 'scorebar' },
          h('button', { class: 'ghost small', type: 'button', onclick: setup }, '← 結束'),
          h('span', { class: 'muted' }, `第 ${i + 1} / ${deck.length} 張`),
          h('b', {}, `⭕ ${known}`),
        ),
        h('div', { class: 'progress' }, h('i', { style: `width:${(i / deck.length) * 100}%` })),
        h(
          'div',
          { class: 'fc-stage' },
          flipCard(it, theme, (flipped) => {
            if (flipped) actions.style.visibility = 'visible';
          }),
        ),
        actions,
      );
    };

    const finish = () => {
      const pct = Math.round((known / deck.length) * 100);
      const r = rankOf(pct);
      body.replaceChildren(
        h(
          'div',
          { class: 'card stack', style: 'text-align:center' },
          h('div', { class: `rank ${r.cls}` }, r.rank),
          h('h2', {}, `命中率 ${pct}%`),
          h('p', { class: 'muted' }, `${deck.length} 張裡答對 ${known} 張。${r.msg}`),
          missed.length
            ? h(
                'div',
                { class: 'stack', style: 'text-align:left' },
                h('b', {}, '這次不會的卡：'),
                missed.map((m) =>
                  h(
                    'div',
                    { class: 'row' },
                    h('span', {}, m.emoji),
                    h('span', { class: 'jp', style: 'font-size:1.15rem;font-weight:700' }, m.jp),
                    h('span', {}, `→ ${m.zh}`),
                    h('div', { class: 'spacer' }),
                    speakBtn(m.kana),
                  ),
                ),
              )
            : null,
          h(
            'div',
            { class: 'row', style: 'justify-content:center' },
            h('button', { class: 'ghost', type: 'button', onclick: setup }, '換設定'),
            h('button', { class: 'primary', type: 'button', onclick: play }, '再挑戰一次'),
          ),
        ),
      );
    };

    show();
  };

  setup();
}
