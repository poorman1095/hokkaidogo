export type Lang = 'ja-JP' | 'en-US';

const synth: SpeechSynthesis | undefined =
  typeof window !== 'undefined' ? window.speechSynthesis : undefined;
let voices: SpeechSynthesisVoice[] = [];

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices();
}
loadVoices();
synth?.addEventListener?.('voiceschanged', loadVoices);

function norm(lang: string) {
  return lang.replace('_', '-');
}

function pickVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  const prefix = lang.slice(0, 2);
  const matches = voices.filter((v) => norm(v.lang).startsWith(prefix));
  // Prefer exact region, then known higher-quality voices, then on-device voices.
  const score = (v: SpeechSynthesisVoice) =>
    (norm(v.lang) === lang ? 4 : 0) +
    (/google|enhanced|premium|siri|kyoko|o-ren|samantha|nanami/i.test(v.name) ? 2 : 0) +
    (v.localService ? 1 : 0);
  return matches.sort((a, b) => score(b) - score(a))[0];
}

export function speechSupported(): boolean {
  return !!synth && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function voiceName(lang: Lang): string | undefined {
  loadVoices();
  return pickVoice(lang)?.name;
}

let rate = 0.85;
export function setRate(r: number) {
  rate = r;
}
export function getRate() {
  return rate;
}

export function speak(text: string, lang: Lang = 'ja-JP'): boolean {
  if (!speechSupported() || !synth) return false;
  loadVoices();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  const v = pickVoice(lang);
  if (v) u.voice = v;
  u.rate = lang === 'ja-JP' ? rate : Math.min(1, rate + 0.1);
  synth.speak(u);
  return true;
}
