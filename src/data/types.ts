export type SignStyle = 'navy' | 'yellow' | 'green' | 'red' | 'blue' | 'white' | 'road' | 'station' | 'stop';

export interface Item {
  id: string;
  /** what you see written */
  jp: string;
  /** hiragana / katakana reading — also what gets spoken */
  kana: string;
  romaji: string;
  zh: string;
  en: string;
  emoji: string;
  note?: string;
  /** signs only: how the mock sign looks */
  style?: SignStyle;
}

export interface Category {
  id: string;
  label: string;
  items: Item[];
}

/** Compact constructor: [jp, kana, romaji, zh, en, emoji, note?, style?] */
export type Row = [string, string, string, string, string, string, string?, SignStyle?];

export function makeItems(prefix: string, rows: Row[], defaultStyle?: SignStyle): Item[] {
  return rows.map(([jp, kana, romaji, zh, en, emoji, note, style], i) => ({
    id: `${prefix}:${i}:${jp}`,
    jp,
    kana,
    romaji,
    zh,
    en,
    emoji,
    note: note || undefined,
    style: style ?? defaultStyle,
  }));
}
