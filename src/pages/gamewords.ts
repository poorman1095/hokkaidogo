import { signCategories } from '../data/signs';
import { foodCategories } from '../data/food';
import type { Item } from '../data/types';

/** Word sources the games can draw from. */
export const SOURCES = [
  { id: 'all', label: '全部' },
  { id: 'signs', label: '🚉 告示' },
  { id: 'food', label: '🍜 點餐' },
];

/**
 * Words usable as game questions. Station and place names, and words whose
 * Chinese is just the same kanji, are left out because they'd be free points.
 */
export function gamePool(source: string): Item[] {
  const signs = signCategories.filter((c) => c.id !== 'stations' && c.id !== 'place').flatMap((c) => c.items);
  const food = foodCategories.flatMap((c) => c.items);
  const all = source === 'signs' ? signs : source === 'food' ? food : [...signs, ...food];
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
