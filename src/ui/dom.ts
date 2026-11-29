import { speak, speechSupported, type Lang } from '../speech';
import { isFav, toggleFav } from '../storage';

type AttrVal = string | number | boolean | EventListener | undefined;
type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, AttrVal> = {},
  ...children: (Child | Child[])[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') {
      el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
    } else if (k === 'class') {
      el.className = String(v);
    } else if (k === 'style') {
      el.setAttribute('style', String(v));
    } else {
      el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined || c === false) continue;
    el.append(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return el;
}

let toastTimer: number | undefined;
export function toast(msg: string, ms = 2200) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (t.hidden = true), ms);
}

export function say(text: string, lang: Lang = 'ja-JP') {
  if (!speechSupported() || !speak(text, lang)) {
    toast('這個瀏覽器不支援語音播放');
  }
}

/** 🔊 button. `text` is what gets spoken. */
export function speakBtn(text: string, lang: Lang = 'ja-JP', label?: string) {
  return h(
    'button',
    {
      class: `speak ${lang === 'en-US' ? 'en' : 'ja'}`,
      type: 'button',
      'aria-label': `${lang === 'en-US' ? '英文' : '日文'}發音`,
      onclick: (e: Event) => {
        e.stopPropagation();
        say(text, lang);
      },
    },
    label ?? (lang === 'en-US' ? '🔊 EN' : '🔊 日'),
  );
}

/** ❤️ toggle for a favorite key. */
export function heartBtn(key: string, onChange?: (on: boolean) => void) {
  const btn = h('button', { class: 'heart', type: 'button' });
  const paint = (on: boolean) => {
    btn.textContent = on ? '❤️' : '🤍';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? '從我的最愛移除' : '加入我的最愛');
    btn.classList.toggle('on', on);
  };
  paint(isFav(key));
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const on = toggleFav(key);
    paint(on);
    toast(on ? '❤️ 已加入我的最愛，會排在最上面' : '已從我的最愛移除');
    onChange?.(on);
  });
  return btn;
}

export interface TabDef {
  id: string;
  label: string;
}

/** Horizontally scrollable chip tabs. */
export function chips(tabs: TabDef[], active: string, onChange: (id: string) => void) {
  const bar = h('div', { class: 'chips', role: 'tablist' });
  const render = (cur: string) => {
    bar.replaceChildren(
      ...tabs.map((t) =>
        h(
          'button',
          {
            type: 'button',
            role: 'tab',
            class: `chip${t.id === cur ? ' active' : ''}`,
            'aria-selected': t.id === cur ? 'true' : 'false',
            onclick: () => {
              render(t.id);
              onChange(t.id);
            },
          },
          t.label,
        ),
      ),
    );
  };
  render(active);
  return bar;
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Bottom sheet modal. Returns a close function. */
export function sheet(content: Node): () => void {
  const backdrop = h('div', { class: 'sheet-backdrop' });
  const panel = h('div', { class: 'sheet', role: 'dialog', 'aria-modal': 'true' });
  const close = () => backdrop.remove();
  panel.append(
    h('button', { class: 'sheet-close', type: 'button', 'aria-label': '關閉', onclick: close }, '✕'),
    content,
  );
  backdrop.append(panel);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  document.body.append(backdrop);
  return close;
}
