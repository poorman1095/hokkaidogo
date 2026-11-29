/**
 * Hokkaido motifs for the card-game frames.
 * The four animals are cut out of the user's own illustration `asset/北海道四天王.jpg`
 * (see `public/art/*.png`); the snowflake is a small inline SVG.
 */

const snowflake = `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M32 6 V58 M9.5 19 L54.5 45 M9.5 45 L54.5 19"/>
<path d="M26 10 L32 16 L38 10 M26 54 L32 48 L38 54 M10 27 L18 24 L16 15 M54 37 L46 40 L48 49 M10 37 L18 40 L16 49 M54 27 L46 24 L48 15"/></g></svg>`;

export type ArtName = 'kingCrab' | 'penguin' | 'hokke' | 'enaga' | 'snowflake';

const images: Partial<Record<ArtName, string>> = {
  kingCrab: 'art/kingcrab.png',
  penguin: 'art/penguin.png',
  hokke: 'art/hokke.png',
  enaga: 'art/enaga.png',
};

/** Markup for one corner motif. */
export function artHtml(name: ArtName): string {
  const src = images[name];
  return src ? `<img src="${src}" alt="" draggable="false">` : snowflake;
}

export interface CardTheme {
  id: string;
  name: string;
  desc: string;
  /** motifs for the four corners: top-left, top-right, bottom-left, bottom-right */
  corners: [ArtName, ArtName, ArtName, ArtName];
}

/** Theme used until the player picks another one. */
export const DEFAULT_THEME = 'washi';

export const cardThemes: CardTheme[] = [
  { id: 'snow', name: '雪原・雪精靈', desc: '白雪藍框，雪精靈、企鵝和雪花', corners: ['enaga', 'snowflake', 'snowflake', 'penguin'] },
  { id: 'market', name: '函館朝市', desc: '深藍漁網框，帝王蟹和花魚', corners: ['kingCrab', 'hokke', 'hokke', 'kingCrab'] },
  { id: 'feast', name: '蟹宴朱漆', desc: '朱紅漆器框配金線，帝王蟹和花魚', corners: ['kingCrab', 'kingCrab', 'hokke', 'hokke'] },
  { id: 'washi', name: '和紙版畫', desc: '米色和紙、墨線、紅印章，四天王全員出場', corners: ['enaga', 'kingCrab', 'hokke', 'penguin'] },
  { id: 'ice', name: '鄂霍次克流冰', desc: '夜藍底與冰塊邊，四天王全員出場', corners: ['enaga', 'kingCrab', 'hokke', 'penguin'] },
];
