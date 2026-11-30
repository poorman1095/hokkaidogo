import './styles.css';
import { registerSW } from 'virtual:pwa-register';
import { renderKana } from './pages/kana';
import { renderSigns } from './pages/signs';
import { renderFood } from './pages/food';
import { renderShopping } from './pages/shopping';
import { renderQuiz } from './pages/quiz';
import { renderCards } from './pages/cards';
import { h, sheet, say, toast } from './ui/dom';
import { getRate, setRate, speechSupported, voiceName } from './speech';
import { getRatePref, setRatePref } from './storage';

const routes: Record<string, (root: HTMLElement) => void> = {
  kana: renderKana,
  signs: renderSigns,
  food: renderFood,
  shop: renderShopping,
  quiz: renderQuiz,
  cards: renderCards,
};

const app = document.getElementById('app')!;

function route() {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0] || 'kana';
  const render = routes[name] ?? renderKana;
  window.speechSynthesis?.cancel();
  document.querySelectorAll('.show, .sheet-backdrop, .ttt-overlay').forEach((el) => el.remove());
  app.replaceChildren();
  render(app);
  window.scrollTo(0, 0);
  document.querySelectorAll<HTMLAnchorElement>('#tabbar a').forEach((a) => {
    a.classList.toggle('active', a.dataset.tab === name);
  });
}

const savedRate = getRatePref();
if (savedRate) setRate(savedRate);

document.getElementById('voice-check')!.addEventListener('click', () => {
  if (!speechSupported()) {
    toast('這個瀏覽器不支援語音播放，建議用 Safari 或 Chrome');
    return;
  }
  const ja = voiceName('ja-JP');
  const en = voiceName('en-US');
  const rateLabel = h('span', {}, getRate().toFixed(2));
  const slider = h('input', {
    type: 'range',
    min: '0.5',
    max: '1.2',
    step: '0.05',
    value: String(getRate()),
    oninput: (e: Event) => {
      const v = Number((e.target as HTMLInputElement).value);
      setRate(v);
      setRatePref(v);
      rateLabel.textContent = v.toFixed(2);
    },
  });
  sheet(
    h(
      'div',
      { class: 'stack' },
      h('h2', {}, '語音設定'),
      h('p', {}, '日文語音：', h('b', {}, ja ?? '找不到（請到手機設定下載日文語音）')),
      h('p', {}, '英文語音：', h('b', {}, en ?? '找不到')),
      h('label', { class: 'row' }, '語速 ', slider, rateLabel),
      h(
        'div',
        { class: 'row' },
        h('button', { class: 'primary', type: 'button', onclick: () => say('こんにちは、北海道へようこそ', 'ja-JP') }, '🔊 試聽日文'),
        h('button', { class: 'primary en', type: 'button', onclick: () => say('Welcome to Hokkaido', 'en-US') }, '🔊 試聽英文'),
      ),
      h(
        'p',
        { class: 'muted' },
        'iPhone：設定 → 輔助使用 → 朗讀內容 → 聲音 → 日文，可下載更自然的語音（如 Kyoko）。Android：設定 → 文字轉語音 → 安裝日文語音資料，下載後離線也能發音。',
      ),
    ),
  );
});

window.addEventListener('hashchange', route);
route();

registerSW({ immediate: true });
