/** Small hand-drawn Hokkaido motifs (64×64 SVG) used to decorate the card-game frames. */

export const kingCrab = `<svg viewBox="0 0 64 64" aria-hidden="true">
<g fill="none" stroke="#b3261e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
<path d="M21 36 L9 30 L4 38"/><path d="M20 41 L7 43 L4 52"/><path d="M23 46 L13 54 L12 61"/>
<path d="M43 36 L55 30 L60 38"/><path d="M44 41 L57 43 L60 52"/><path d="M41 46 L51 54 L52 61"/>
<path d="M25 28 L19 19"/><path d="M39 28 L45 19"/></g>
<path d="M13 17 q5 -8 11 -1 q-4 1 -5 4 z" fill="#d64535"/><path d="M51 17 q-5 -8 -11 -1 q4 1 5 4 z" fill="#d64535"/>
<ellipse cx="32" cy="37" rx="14" ry="11" fill="#d64535"/>
<g fill="#f2a093"><circle cx="26" cy="33" r="1.6"/><circle cx="32" cy="31" r="1.6"/><circle cx="38" cy="33" r="1.6"/><circle cx="29" cy="39" r="1.6"/><circle cx="35" cy="39" r="1.6"/><circle cx="32" cy="44" r="1.6"/></g>
<g stroke="#b3261e" stroke-width="1.6"><path d="M29 27 V23"/><path d="M35 27 V23"/></g>
<circle cx="29" cy="22" r="1.9" fill="#222"/><circle cx="35" cy="22" r="1.9" fill="#222"/>
</svg>`;

export const hairyCrab = `<svg viewBox="0 0 64 64" aria-hidden="true">
<g fill="none" stroke="#8a4b2a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 36 L10 33 L7 40"/><path d="M20 41 L9 44 L8 51"/><path d="M23 45 L15 51 L15 57"/>
<path d="M44 36 L54 33 L57 40"/><path d="M44 41 L55 44 L56 51"/><path d="M41 45 L49 51 L49 57"/></g>
<path d="M17 24 q3 -7 10 -2 q-4 2 -4 5 z" fill="#a85a32"/><path d="M47 24 q-3 -7 -10 -2 q4 2 4 5 z" fill="#a85a32"/>
<circle cx="32" cy="38" r="13" fill="#a85a32"/>
<circle cx="32" cy="38" r="14.5" fill="none" stroke="#c98a5e" stroke-width="2" stroke-dasharray="1.5 2.2"/>
<g fill="#7a3b1c"><circle cx="27" cy="35" r="1.3"/><circle cx="37" cy="35" r="1.3"/><circle cx="32" cy="42" r="1.3"/><circle cx="26" cy="41" r="1"/><circle cx="38" cy="41" r="1"/></g>
<circle cx="29" cy="27" r="1.8" fill="#222"/><circle cx="35" cy="27" r="1.8" fill="#222"/>
</svg>`;

export const hokke = `<svg viewBox="0 0 64 64" aria-hidden="true">
<path d="M5 32 C 14 20, 38 19, 49 29 L 60 21 L 57 32 L 60 43 L 49 35 C 38 45, 14 44, 5 32 Z" fill="#8c9a78"/>
<path d="M8 33 C 18 40, 36 41, 47 34" fill="none" stroke="#e8e2c8" stroke-width="2.5" stroke-linecap="round"/>
<g fill="#4f5d45"><path d="M18 23 q2 9 0 19 l4 0 q2 -10 0 -19z"/><path d="M27 21 q2 11 0 22 l4 0 q2 -11 0 -22z"/><path d="M36 22 q2 9 0 19 l4 -1 q2 -8 0 -17z"/></g>
<path d="M22 21 L30 15 L38 21" fill="#6f7d5f"/>
<circle cx="11" cy="30" r="2.6" fill="#fff"/><circle cx="11" cy="30" r="1.3" fill="#222"/>
</svg>`;

export const enaga = `<svg viewBox="0 0 64 64" aria-hidden="true">
<path d="M42 37 L63 31 L63 35.5 Z" fill="#3a3a3a"/>
<path d="M42 39 L62 38 L61 41 Z" fill="#555"/>
<ellipse cx="27" cy="35" rx="18" ry="16" fill="#ffffff" stroke="#d9d9d9" stroke-width="1"/>
<path d="M30 33 C 38 30, 45 35, 44 42 C 38 45, 32 43, 30 33 Z" fill="#c9b6a4"/>
<path d="M33 36 C 38 35, 42 38, 42 41" fill="none" stroke="#3a3a3a" stroke-width="1.5"/>
<circle cx="21" cy="32" r="2.4" fill="#111"/><circle cx="30" cy="32" r="2.4" fill="#111"/>
<circle cx="21.7" cy="31.3" r="0.7" fill="#fff"/><circle cx="30.7" cy="31.3" r="0.7" fill="#fff"/>
<path d="M24 36 L27 36 L25.5 38 Z" fill="#222"/>
<path d="M22 50 v4 M30 50 v4" stroke="#555" stroke-width="1.4"/>
</svg>`;

export const snowflake = `<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none">
<path d="M32 6 V58 M9.5 19 L54.5 45 M9.5 45 L54.5 19"/>
<path d="M26 10 L32 16 L38 10 M26 54 L32 48 L38 54 M10 27 L18 24 L16 15 M54 37 L46 40 L48 49 M10 37 L18 40 L16 49 M54 27 L46 24 L48 15"/></g></svg>`;

export type ArtName = 'kingCrab' | 'hairyCrab' | 'hokke' | 'enaga' | 'snowflake';
export const art: Record<ArtName, string> = { kingCrab, hairyCrab, hokke, enaga, snowflake };

export interface CardTheme {
  id: string;
  name: string;
  desc: string;
  /** motifs for the four corners: top-left, top-right, bottom-left, bottom-right */
  corners: [ArtName, ArtName, ArtName, ArtName];
}

export const cardThemes: CardTheme[] = [
  { id: 'snow', name: '雪原・雪精靈', desc: '白雪藍框，四角是雪精靈和雪花', corners: ['enaga', 'snowflake', 'snowflake', 'enaga'] },
  { id: 'market', name: '函館朝市', desc: '深藍漁網框，帝王蟹、毛蟹、花魚', corners: ['kingCrab', 'hokke', 'hairyCrab', 'kingCrab'] },
  { id: 'feast', name: '蟹宴朱漆', desc: '朱紅漆器框配金線，帝王蟹和毛蟹', corners: ['kingCrab', 'hairyCrab', 'hairyCrab', 'kingCrab'] },
  { id: 'washi', name: '和紙版畫', desc: '米色和紙、墨線，花魚和雪精靈，紅印章', corners: ['hokke', 'enaga', 'enaga', 'hokke'] },
  { id: 'ice', name: '鄂霍次克流冰', desc: '夜藍底與冰塊邊，全員出場', corners: ['enaga', 'kingCrab', 'hokke', 'hairyCrab'] },
];
