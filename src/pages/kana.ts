import { allSeion, dakuon, kataExtras, seion, toKata, youon, type Kana, type KanaRow } from '../data/kana';
import { chips, h, say, sheet, speakBtn } from '../ui/dom';
import { getLastTab, getWeight, recordAnswer, setLastTab } from '../storage';
import { speak } from '../speech';

type Script = 'h' | 'k';
let script: Script = 'h';

const SECTIONS = [
  { id: 'seion', label: '清音 50音' },
  { id: 'dakuon', label: '濁音・半濁音' },
  { id: 'youon', label: '拗音' },
  { id: 'extras', label: '片假名特殊' },
  { id: 'flash', label: '🃏 單字卡' },
  { id: 'tips', label: '💡 背誦秘訣' },
];

const show = (k: Kana) => (script === 'h' ? k.h : toKata(k.h));

export function renderKana(root: HTMLElement) {
  const body = h('div');
  let section = getLastTab('kana') ?? 'seion';

  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': '平假名或片假名' });
  const renderSeg = () =>
    seg.replaceChildren(
      ...(['h', 'k'] as Script[]).map((s) =>
        h(
          'button',
          {
            type: 'button',
            class: script === s ? 'active' : '',
            onclick: () => {
              script = s;
              renderSeg();
              draw();
            },
          },
          s === 'h' ? 'ひらがな 平假名' : 'カタカナ 片假名',
        ),
      ),
    );
  renderSeg();

  const draw = () => {
    body.replaceChildren();
    seg.style.visibility = section === 'tips' || section === 'extras' ? 'hidden' : 'visible';
    if (section === 'seion') body.append(grid(seion, 5));
    else if (section === 'dakuon') body.append(intro('在右上角加「゛」聲音變濁、加「゜」變成 p。記住清音就等於會了這一整區。'), grid(dakuon, 5));
    else if (section === 'youon') body.append(intro('小小的ゃ・ゅ・ょ 跟在前一個字後面，兩個字合成一拍念。菜單常見：ちゃ（茶）、しょう（醬油）、ぎゅう（牛）。'), grid(youon, 3));
    else if (section === 'extras') body.append(extras());
    else if (section === 'flash') body.append(flashcards());
    else body.append(tips());
  };

  root.append(
    h('div', { class: 'page-title' }, h('h1', {}, '50音'), h('span', { class: 'muted' }, '點一下就會發音')),
    h('div', { class: 'row', style: 'margin-bottom:8px' }, seg),
    chips(SECTIONS, section, (id) => {
      section = id;
      setLastTab('kana', id);
      draw();
    }),
    body,
  );
  draw();
}

function intro(text: string) {
  return h('div', { class: 'callout' }, text);
}

function grid(rows: KanaRow[], cols: number) {
  const g = h('div', { class: `kana-grid${cols === 3 ? ' cols-3' : ''}` });
  for (const row of rows) {
    const playable = row.items.filter((x): x is Kana => !!x);
    g.append(
      h(
        'div',
        { class: 'row-label' },
        h('span', {}, script === 'h' ? row.name : toKata(row.name)),
        playable.length > 1
          ? h(
              'button',
              { class: 'ghost small', type: 'button', onclick: () => say(playable.map(show).join('、')) },
              '▶ 整行',
            )
          : null,
      ),
    );
    for (const k of row.items) {
      if (!k) {
        g.append(h('div', { class: 'kana-cell empty', 'aria-hidden': 'true' }));
        continue;
      }
      const cell = h(
        'button',
        {
          class: 'kana-cell',
          type: 'button',
          'aria-label': `${show(k)} ${k.r}`,
          onclick: () => {
            say(show(k));
            g.querySelectorAll('.playing').forEach((x) => x.classList.remove('playing'));
            cell.classList.add('playing');
            if (k.ex || k.ho) detail(k);
          },
        },
        h('span', { class: 'k' }, show(k)),
        h('span', { class: 'r' }, k.r),
      );
      g.append(cell);
    }
  }
  return g;
}

function detail(k: Kana) {
  const isH = script === 'h';
  const main = show(k);
  const other = isH ? toKata(k.h) : k.h;
  const origin = isH ? k.ho : k.ko;
  const tip = isH ? k.tip : k.ktip ?? k.tip;
  sheet(
    h(
      'div',
      { class: 'kana-detail stack' },
      h('div', { class: 'big' }, main),
      h('div', { class: 'pair' }, `${isH ? '片假名' : '平假名'}：${other}　·　${k.r}`),
      h('div', { class: 'row', style: 'justify-content:center' }, speakBtn(main)),
      h(
        'dl',
        {},
        origin ? [h('dt', {}, '漢字來源'), h('dd', { class: 'jp' }, `${origin} → ${main}`)] : null,
        tip ? [h('dt', {}, '記憶法'), h('dd', {}, tip)] : null,
      ),
      k.ex
        ? h(
            'div',
            { class: 'card item' },
            h(
              'div',
              { class: 'item-head' },
              h('div', { class: 'emoji' }, k.ex.emoji),
              h(
                'div',
                {},
                h('div', { class: 'jpw' }, k.ex.jp),
                h('div', { class: 'kana' }, k.ex.read),
                h('div', { class: 'zh' }, k.ex.zh),
              ),
              h('div', { class: 'spacer' }),
              speakBtn(k.ex.jp),
            ),
          )
        : null,
    ),
  );
}

function extras() {
  return h(
    'div',
    {},
    intro('菜單和招牌上的外來語幾乎都是片假名，下面這幾個寫法最常見。'),
    h(
      'div',
      { class: 'items' },
      kataExtras.map((x) =>
        h(
          'div',
          { class: 'card item' },
          h(
            'div',
            { class: 'item-head' },
            h('div', { class: 'emoji jp', style: 'font-size:1.8rem' }, x.k),
            h(
              'div',
              {},
              h('div', { class: 'zh' }, x.r),
              h('div', { class: 'jpw' }, `${x.ex.emoji} ${x.ex.jp}`),
              h('div', { class: 'kana' }, x.ex.read),
              h('div', { class: 'note' }, x.ex.zh),
            ),
            h('div', { class: 'spacer' }),
            speakBtn(x.ex.jp),
          ),
        ),
      ),
    ),
  );
}

/** Weighted random pick: kana you miss come back more often. */
function pickKana(prev?: Kana): Kana {
  const pool = allSeion().filter((k) => k !== prev);
  const ws = pool.map((k) => getWeight(`kana:${script}:${k.h}`));
  let r = Math.random() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < pool.length; i++) {
    r -= ws[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

function flashcards() {
  const wrap = h('div', { class: 'stack' });
  let cur = pickKana();
  let revealed = false;

  const draw = () => {
    const face = h(
      'button',
      {
        class: 'card flash',
        type: 'button',
        onclick: () => {
          if (!revealed) {
            revealed = true;
            speak(show(cur));
            draw();
          }
        },
      },
      h('div', { class: 'big' }, show(cur)),
      revealed
        ? [
            h('div', { style: 'font-size:1.6rem;font-weight:700' }, cur.r),
            h('div', { class: 'hint' }, (script === 'h' ? cur.tip : cur.ktip) ?? ''),
            cur.ex ? h('div', {}, `${cur.ex.emoji} `, h('span', { class: 'jp' }, cur.ex.jp), `（${cur.ex.zh}）`) : null,
          ]
        : h('div', { class: 'hint' }, '先在心裡念念看，再點一下看答案'),
    );
    const next = (ok: boolean) => {
      recordAnswer(`kana:${script}:${cur.h}`, ok);
      cur = pickKana(cur);
      revealed = false;
      draw();
    };
    wrap.replaceChildren(
      face,
      revealed
        ? h(
            'div',
            { class: 'row', style: 'justify-content:center' },
            h('button', { class: 'ghost', type: 'button', onclick: () => next(false) }, '😵 還不熟'),
            speakBtn(show(cur)),
            h('button', { class: 'primary', type: 'button', onclick: () => next(true) }, '😎 記住了'),
          )
        : '',
      h('p', { class: 'muted', style: 'text-align:center' }, '「還不熟」的字之後會更常出現。'),
    );
  };
  draw();
  return wrap;
}

function tips() {
  const origins = allSeion().filter((k) => k.ho);
  const card = (icon: string, title: string, ...content: (Node | string)[]) =>
    h('div', { class: 'card' }, h('h3', {}, h('span', {}, icon), title), ...content);
  return h(
    'div',
    { class: 'tips' },
    card(
      '🀄',
      '秘訣 1：用漢字來記（會中文的超大優勢）',
      h('p', {}, '平假名是漢字「草書」變來的，片假名是取漢字的「一部分」。看到字先想它是哪個漢字，就很難忘。'),
      h(
        'div',
        { class: 'origin-list' },
        origins.map((k) =>
          h(
            'div',
            { class: 'origin' },
            h('div', {}, `${k.ho}→`, h('b', {}, k.h)),
            h('div', { class: 'muted' }, `${k.ko}→${toKata(k.h)}`),
            h('div', { class: 'origin-r' }, k.r),
          ),
        ),
      ),
    ),
    card(
      '🖼️',
      '秘訣 2：圖像聯想',
      h('p', {}, '把字想成一個畫面：し＝魚鉤、ぬ＝一碗麵、ね＝捲尾巴的貓、め＝眼睛、へ＝小山、ゆ＝溫泉布簾上的字。點 50 音表任何一格都看得到它的聯想。'),
    ),
    card(
      '📏',
      '秘訣 3：一次一行，按「あかさたな、はまやらわ」',
      h('p', {}, '每行都是同一個子音配 a・i・u・e・o 五個母音。一天學兩行，一週就能學完清音。'),
    ),
    card(
      '🍜',
      '秘訣 4：旅行優先學片假名',
      h('p', {}, '菜單、招牌的外來語都用片假名，拼出來就是英文：ビール＝beer、カレー＝curry、ソフトクリーム＝soft cream。很多字拼出來就懂了。'),
    ),
    card(
      '➕',
      '秘訣 5：濁音不用另外背',
      h('p', {}, 'か→が、さ→ざ、た→だ、は→ば（加 ゛）、は→ぱ（加 ゜）。清音記熟，濁音只是加點點。'),
    ),
    card(
      '⚠️',
      '秘訣 6：小心長得像的字',
      h('p', { class: 'jp' }, 'シ（shi）vs ツ（tsu）：シ的點在左邊，最後一筆往上；ツ的點在上面，三筆都往下。'),
      h('p', { class: 'jp' }, 'ソ（so）vs ン（n）：ソ由上往下，ン由下往上。'),
      h('p', { class: 'jp' }, 'ぬ vs め、ね vs れ vs わ、さ vs ち、る vs ろ'),
    ),
    card(
      '🈚',
      '秘訣 7：漢字多半看得懂，但小心「假朋友」',
      h(
        'p',
        { class: 'jp' },
        '切符＝車票、精算＝補票、改札＝驗票口、お手洗い＝廁所、大人＝成人票、小人＝兒童票、勉強＝唸書（不是勉強）、湯＝熱水/溫泉（不是湯）、丼＝蓋飯。',
      ),
    ),
    card(
      '🔁',
      '秘訣 8：每天 5 分鐘、錯的多練',
      h('p', {}, '用「單字卡」和「測驗」，答錯的字會更常出現（間隔複習）。比一次背很久有效。'),
    ),
  );
}
