import { signCategories } from '../data/signs';
import { foodCategories } from '../data/food';
import { shopCategories } from '../data/shopping';
import type { Item } from '../data/types';
import { allSeion, toKata } from '../data/kana';

/** Word sources the games can draw from. */
export const SOURCES = [
  { id: 'all', label: '全部' },
  { id: 'signs', label: '🚉 告示' },
  { id: 'food', label: '🍜 點餐' },
  { id: 'shop', label: '🛍️ 血拚' },
  { id: 'kana', label: 'あ 五十音' },
];

/**
 * Words usable as game questions. Station and place names, and words whose
 * Chinese is just the same kanji, are left out because they'd be free points.
 */
export function gamePool(source: string): Item[] {
  if (source === 'kana') return kanaItems();
  const signs = signCategories.filter((c) => c.id !== 'stations' && c.id !== 'place').flatMap((c) => c.items);
  const food = foodCategories.flatMap((c) => c.items);
  const shop = shopCategories.flatMap((c) => c.items);
  const all = source === 'signs' ? signs : source === 'food' ? food : source === 'shop' ? shop : [...signs, ...food, ...shop];
  return all.filter((it) => !it.zh.startsWith(it.jp));
}

const KANJI = /[㐀-鿿々〆]/;

/** The word as kana: katakana words stay as written, anything with kanji shows its hiragana reading. */
export function kanaOnly(it: Item): string {
  return KANJI.test(it.jp) ? it.kana : it.jp;
}

/** Chinese meaning without the explanatory part in brackets, for small cards. */
export function shortZh(it: Item): string {
  return it.zh.replace(/（[^）]*）/g, '').trim();
}

/**
 * The 46 basic kana in both scripts as game items: the card shows the kana,
 * the answer is its romaji. No emoji, so there's no picture hint.
 */
export function kanaItems(): Item[] {
  return allSeion().flatMap((k) =>
    [k.h, toKata(k.h)].map((ch) => ({ id: `kana:${ch}`, jp: ch, kana: ch, romaji: k.r, zh: k.r, en: '', emoji: '' })),
  );
}
