import { allSeion, toKata } from '../data/kana';
import { signCategories } from '../data/signs';
import { foodCategories } from '../data/food';
import type { Item } from '../data/types';
import { h, say, shuffle, speakBtn } from '../ui/dom';
import { signFace } from '../ui/item';
import { cardGame } from './cardgame';
import { ticTacToe } from './tictactoe';
import { memoryGame } from './memory';
import { getWeight, mistakeCount, recordAnswer, resetProgress } from '../storage';

interface Entry {
  id: string;
  answer: string;
  prompt: () => Node;
  /** spoken when the question appears (listening mode) or after answering */
  speak: string;
  autoSpeak?: boolean;
  /** entries sharing a group (same emoji / meaning) are never used as each other's distractors */
  group?: string;
}

interface Mode {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  pool: () => Entry[];
  /** render choices in Japanese font */
  jpChoices?: boolean;
}

const kanaPrompt = (s: string) => () => h('div', { class: 'prompt' }, s);

/** Skip words whose Chinese meaning is just the same kanji — too easy to be a question. */
const notTrivial = (it: Item) => !it.zh.startsWith(it.jp);
const signItems = (): Item[] =>
  signCategories.filter((c) => c.id !== 'stations').flatMap((c) => c.items).filter(notTrivial);
const foodItems = (): Item[] => foodCategories.filter((c) => c.id !== 'menu' && c.id !== 'allergy').flatMap((c) => c.items).filter(notTrivial);

const MODES: Mode[] = [
  {
    id: 'q-hira',
    emoji: 'あ',
    title: '平假名 → 讀音',
    desc: '看平假名，選羅馬拼音',
    pool: () => allSeion().map((k) => ({ id: `q-hira:${k.h}`, answer: k.r, prompt: kanaPrompt(k.h), speak: k.h })),
  },
  {
    id: 'q-kata',
    emoji: 'ア',
    title: '片假名 → 讀音',
    desc: '看片假名，選羅馬拼音',
    pool: () =>
      allSeion().map((k) => ({ id: `q-kata:${k.h}`, answer: k.r, prompt: kanaPrompt(toKata(k.h)), speak: k.h })),
  },
  {
    id: 'q-listen',
    emoji: '👂',
    title: '聽音 → 選假名',
    desc: '聽發音，選出正確的平假名',
    jpChoices: true,
    pool: () =>
      allSeion().map((k) => ({
        id: `q-listen:${k.h}`,
        answer: k.h,
        speak: k.h,
        autoSpeak: true,
        prompt: () => h('div', { class: 'stack', style: 'align-items:center' }, h('div', { class: 'prompt' }, '👂'), speakBtn(k.h, 'ja-JP', '🔊 再聽一次')),
      })),
  },
  {
    id: 'q-sign',
    emoji: '🚉',
    title: '看告示 → 選意思',
    desc: '車站、路牌、警告標示',
    pool: () =>
      signItems().map((it) => ({
        id: `q-sign:${it.jp}`,
        answer: it.zh,
        group: it.emoji,
        speak: it.kana,
        prompt: () => h('div', { style: 'max-width:320px;margin:0 auto' }, signFace({ ...it, en: '' })),
      })),
  },
  {
    id: 'q-food',
    emoji: '🍜',
    title: '看菜單字 → 選意思',
    desc: '拉麵、海鮮、名物、飲料',
    pool: () =>
      foodItems().map((it) => ({
        id: `q-food:${it.jp}`,
        answer: `${it.emoji} ${it.zh}`,
        group: it.emoji,
        speak: it.kana,
        prompt: () => h('div', { class: `prompt${it.jp.length > 3 ? ' long' : ''}` }, it.jp),
      })),
  },
];

const ROUND = 10;

export function renderQuiz(root: HTMLElement) {
  const body = h('div');
  root.append(h('div', { class: 'page-title' }, h('h1', {}, '測驗'), h('span', { class: 'muted' }, '答錯的會更常出現')), body);
  menu(body);
}

function menu(body: HTMLElement) {
  body.replaceChildren(
    h(
      'div',
      { class: 'mode-list' },
      h(
        'button',
        { class: 'card mode', type: 'button', style: 'border:2px solid var(--brand)', onclick: () => cardGame(body, () => menu(body)) },
        h('div', { class: 'emoji', 'aria-hidden': 'true' }, '🃏'),
        h('div', {}, h('h3', { style: 'margin:0' }, '卡牌遊戲'), h('div', { class: 'muted' }, '翻牌看中文，10／30／50 張挑戰評分')),
      ),
      h(
        'button',
        { class: 'card mode', type: 'button', style: 'border:2px solid var(--brand)', onclick: () => ticTacToe(body, () => menu(body)) },
        h('div', { class: 'emoji', 'aria-hidden': 'true' }, '⭕'),
        h('div', {}, h('h3', { style: 'margin:0' }, '雙人井字卡牌'), h('div', { class: 'muted' }, '輪流掀牌答題，先連成一線的獲勝')),
      ),
      h(
        'button',
        { class: 'card mode', type: 'button', style: 'border:2px solid var(--brand)', onclick: () => memoryGame(body, () => menu(body)) },
        h('div', { class: 'emoji', 'aria-hidden': 'true' }, '🧠'),
        h('div', {}, h('h3', { style: 'margin:0' }, '記憶配對'), h('div', { class: 'muted' }, '左日文、右中文，3×3 或 4×4 翻牌配對')),
      ),
      MODES.map((m) => {
        const miss = mistakeCount(`${m.id}:`);
        return h(
          'button',
          { class: 'card mode', type: 'button', onclick: () => play(body, m) },
          h('div', { class: 'emoji jp', 'aria-hidden': 'true' }, m.emoji),
          h('div', {}, h('h3', { style: 'margin:0' }, m.title), h('div', { class: 'muted' }, m.desc)),
          h('div', { class: 'spacer' }),
          miss ? h('span', { class: 'muted' }, `待加強 ${miss}`) : null,
        );
      }),
    ),
    h(
      'p',
      { style: 'margin-top:16px;text-align:center' },
      h(
        'button',
        {
          class: 'ghost small',
          type: 'button',
          onclick: () => {
            if (confirm('要清除所有測驗紀錄嗎？')) {
              resetProgress();
              menu(body);
            }
          },
        },
        '清除紀錄',
      ),
    ),
  );
}

function weightedSample(pool: Entry[], n: number): Entry[] {
  const left = pool.slice();
  const out: Entry[] = [];
  while (out.length < n && left.length) {
    const ws = left.map((e) => getWeight(e.id));
    let r = Math.random() * ws.reduce((a, b) => a + b, 0);
    let idx = left.length - 1;
    for (let i = 0; i < left.length; i++) {
      r -= ws[i];
      if (r <= 0) {
        idx = i;
        break;
      }
    }
    out.push(left.splice(idx, 1)[0]);
  }
  return out;
}

function play(body: HTMLElement, mode: Mode) {
  const pool = mode.pool();
  const questions = weightedSample(pool, ROUND);
  let i = 0;
  let score = 0;
  const wrong: Entry[] = [];

  const ask = () => {
    if (i >= questions.length) return finish();
    const q = questions[i];
    const candidates = pool.filter((e) => e.answer !== q.answer && (!q.group || e.group !== q.group));
    const distractors = [...new Set(shuffle(candidates).map((e) => e.answer))].slice(0, 3);
    const options = shuffle([q.answer, ...distractors]);
    let answered = false;

    const choiceEls = options.map((opt) =>
      h(
        'button',
        {
          class: 'choice',
          type: 'button',
          style: mode.jpChoices ? '' : 'font-family:inherit',
          onclick: () => {
            if (answered) return;
            answered = true;
            const ok = opt === q.answer;
            recordAnswer(q.id, ok);
            if (ok) score++;
            else wrong.push(q);
            scoreEl.textContent = `✅ ${score}`;
            choiceEls.forEach((el, j) => {
              if (options[j] === q.answer) el.classList.add('ok');
              else if (el === choiceEls[options.indexOf(opt)]) el.classList.add('bad');
            });
            if (!q.autoSpeak) say(q.speak);
            next.hidden = false;
          },
        },
        opt,
      ),
    );
    const scoreEl = h('b', {}, `✅ ${score}`);
    const next = h(
      'button',
      {
        class: 'primary',
        type: 'button',
        hidden: true,
        style: 'width:100%;margin-top:14px;min-height:48px',
        onclick: () => {
          i++;
          ask();
        },
      },
      i + 1 < questions.length ? '下一題 →' : '看結果',
    );

    body.replaceChildren(
      h(
        'div',
        { class: 'scorebar' },
        h('button', { class: 'ghost small', type: 'button', onclick: () => menu(body) }, '← 返回'),
        h('span', { class: 'muted' }, `${mode.title}　${i + 1} / ${questions.length}`),
        scoreEl,
      ),
      h('div', { class: 'progress' }, h('i', { style: `width:${(i / questions.length) * 100}%` })),
      h(
        'div',
        { class: 'card quiz-q' },
        q.prompt(),
        q.autoSpeak ? null : h('div', { style: 'margin-top:12px' }, speakBtn(q.speak, 'ja-JP', '🔊 念日文')),
      ),
      h('div', { class: 'choices' }, choiceEls),
      next,
    );
    if (q.autoSpeak) say(q.speak);
  };

  const finish = () => {
    const pct = Math.round((score / questions.length) * 100);
    body.replaceChildren(
      h(
        'div',
        { class: 'card stack', style: 'text-align:center' },
        h('div', { style: 'font-size:3.5rem' }, pct >= 90 ? '🏆' : pct >= 60 ? '👏' : '💪'),
        h('h2', {}, `${score} / ${questions.length} 題答對`),
        h('p', { class: 'muted' }, pct >= 90 ? '太厲害了，北海道等你！' : pct >= 60 ? '不錯喔，再練幾次就熟了。' : '多練幾次，錯的字會一直出現直到你記住。'),
        wrong.length
          ? h(
              'div',
              { class: 'stack', style: 'text-align:left' },
              h('b', {}, '這次答錯的：'),
              wrong.map((w) =>
                h('div', { class: 'row' }, h('span', { class: 'jp', style: 'font-size:1.2rem' }, w.speak), '→', h('span', {}, w.answer), h('div', { class: 'spacer' }), speakBtn(w.speak)),
              ),
            )
          : null,
        h(
          'div',
          { class: 'row', style: 'justify-content:center' },
          h('button', { class: 'ghost', type: 'button', onclick: () => menu(body) }, '選其他測驗'),
          h('button', { class: 'primary', type: 'button', onclick: () => play(body, mode) }, '再來一輪'),
        ),
      ),
    );
  };

  ask();
}
