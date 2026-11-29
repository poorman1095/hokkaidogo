export interface Example {
  jp: string;
  read: string;
  zh: string;
  emoji: string;
}

export interface Kana {
  /** hiragana */
  h: string;
  /** romaji */
  r: string;
  /** kanji the hiragana came from */
  ho?: string;
  /** kanji the katakana came from */
  ko?: string;
  /** memory hook for hiragana */
  tip?: string;
  /** memory hook for katakana */
  ktip?: string;
  ex?: Example;
}

export interface KanaRow {
  name: string;
  items: (Kana | null)[];
}

/** Hiragana -> katakana (works for all hiragana incl. small ones). */
export function toKata(s: string): string {
  return s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

const ex = (jp: string, read: string, zh: string, emoji: string): Example => ({ jp, read, zh, emoji });

export const seion: KanaRow[] = [
  {
    name: 'あ行',
    items: [
      { h: 'あ', r: 'a', ho: '安', ko: '阿', tip: '「安」的草書；像嘴巴張大喊「啊」', ktip: '取「阿」的左邊耳朵旁', ex: ex('アイス', 'aisu', '冰淇淋', '🍦') },
      { h: 'い', r: 'i', ho: '以', ko: '伊', tip: '兩根並排的小草，像注音「一」站起來', ktip: '取「伊」的人字旁', ex: ex('いくら', 'ikura', '鮭魚卵', '🟠') },
      { h: 'う', r: 'u', ho: '宇', ko: '宇', tip: '「宇」去掉下半，像有人彎腰「嗚」', ktip: '「宇」的寶蓋頭', ex: ex('うに', 'uni', '海膽', '🦔') },
      { h: 'え', r: 'e', ho: '衣', ko: '江', tip: '像一個人在跳舞，「欸」一聲', ktip: '取「江」右邊的「工」', ex: ex('えき', 'eki', '車站（駅）', '🚉') },
      { h: 'お', r: 'o', ho: '於', ko: '於', tip: '像一個人在打高爾夫，揮桿「喔」', ktip: '取「於」的左邊「方」', ex: ex('おちゃ', 'ocha', '茶', '🍵') },
    ],
  },
  {
    name: 'か行',
    items: [
      { h: 'か', r: 'ka', ho: '加', ko: '加', tip: '「加」草書：刀(カ)旁邊多一點，「咖」', ktip: '取「加」的「力」', ex: ex('カニ', 'kani', '螃蟹', '🦀') },
      { h: 'き', r: 'ki', ho: '幾', ko: '幾', tip: '像一把鑰匙（key）', ktip: '「き」去掉下面的勾', ex: ex('きっぷ', 'kippu', '車票（切符）', '🎫') },
      { h: 'く', r: 'ku', ho: '久', ko: '久', tip: '像鳥嘴張開「咕咕」叫', ktip: '「久」的前兩筆', ex: ex('くるま', 'kuruma', '汽車', '🚗') },
      { h: 'け', r: 'ke', ho: '計', ko: '介', tip: '「計」的草書，左言右十', ktip: '取「介」的上半', ex: ex('ケーキ', 'kēki', '蛋糕', '🍰') },
      { h: 'こ', r: 'ko', ho: '己', ko: '己', tip: '兩條上下的線，像兩條毛巾', ktip: '「己」的上半，四方的「コ」', ex: ex('コーヒー', 'kōhī', '咖啡', '☕') },
    ],
  },
  {
    name: 'さ行',
    items: [
      { h: 'さ', r: 'sa', ho: '左', ko: '散', tip: '「左」的草書', ktip: '取「散」的左上角', ex: ex('さっぽろ', 'sapporo', '札幌', '🏙️') },
      { h: 'し', r: 'shi', ho: '之', ko: '之', tip: '像一根魚鉤，也像吸管「吸」', ktip: 'シ：兩點在左、斜線往上，像笑臉「嘻」', ex: ex('しお', 'shio', '鹽味', '🧂') },
      { h: 'す', r: 'su', ho: '寸', ko: '須', tip: '像一條打了結的繩子', ktip: '像一個人張開腳站', ex: ex('すし', 'sushi', '壽司', '🍣') },
      { h: 'せ', r: 'se', ho: '世', ko: '世', tip: '就是「世」的變形', ktip: '「世」的變形', ex: ex('せき', 'seki', '座位（席）', '💺') },
      { h: 'そ', r: 'so', ho: '曽', ko: '曽', tip: '像一道 Z 字閃電', ktip: 'ソ：兩筆由上往下，比ン直', ex: ex('ソフトクリーム', 'sofuto kurīmu', '霜淇淋', '🍦') },
    ],
  },
  {
    name: 'た行',
    items: [
      { h: 'た', r: 'ta', ho: '太', ko: '多', tip: '左邊像 t，右邊像 a（こ）→ ta', ktip: '取「多」的上半「夕」', ex: ex('タクシー', 'takushī', '計程車', '🚕') },
      { h: 'ち', r: 'chi', ho: '知', ko: '千', tip: '像反過來的數字 5', ktip: '就是「千」', ex: ex('ちず', 'chizu', '地圖', '🗺️') },
      { h: 'つ', r: 'tsu', ho: '川', ko: '川', tip: '像一道海浪', ktip: 'ツ：三筆由上往下（シ是往上）', ex: ex('つぎ', 'tsugi', '下一站／下一個', '⏭️') },
      { h: 'て', r: 'te', ho: '天', ko: '天', tip: '像一隻伸出去的手（手＝て）', ktip: '「天」的上半', ex: ex('てんぷら', 'tenpura', '天婦羅', '🍤') },
      { h: 'と', r: 'to', ho: '止', ko: '止', tip: '像腳趾（toe）上插了一根刺', ktip: '「止」的右半', ex: ex('トイレ', 'toire', '廁所', '🚻') },
    ],
  },
  {
    name: 'な行',
    items: [
      { h: 'な', r: 'na', ho: '奈', ko: '奈', tip: '「奈」的草書；像人跪著祈禱', ktip: '「奈」的上半「大」', ex: ex('なまビール', 'nama bīru', '生啤酒', '🍺') },
      { h: 'に', r: 'ni', ho: '仁', ko: '仁', tip: '「仁」的草書：左一豎、右兩橫', ktip: '就是「二」', ex: ex('にく', 'niku', '肉', '🥩') },
      { h: 'ぬ', r: 'nu', ho: '奴', ko: '奴', tip: '像一碗麵條（noodle）用筷子夾起', ktip: '「奴」的右半「又」', ex: ex('ぬいぐるみ', 'nuigurumi', '布偶', '🧸') },
      { h: 'ね', r: 'ne', ho: '祢', ko: '祢', tip: '像一隻貓（ねこ）捲著尾巴', ktip: '「示」部首的變形', ex: ex('ねこ', 'neko', '貓', '🐱') },
      { h: 'の', r: 'no', ho: '乃', ko: '乃', tip: '像禁止符號「No!」', ktip: 'ノ：只剩一撇', ex: ex('のりば', 'noriba', '乘車處', '🚏') },
    ],
  },
  {
    name: 'は行',
    items: [
      { h: 'は', r: 'ha', ho: '波', ko: '八', tip: '左邊像 H、右邊像 a', ktip: 'ハ：就是「八」', ex: ex('はこだて', 'hakodate', '函館', '🌃') },
      { h: 'ひ', r: 'hi', ho: '比', ko: '比', tip: '像一個笑嘻嘻的嘴巴', ktip: '「比」的右半', ex: ex('ひだり', 'hidari', '左', '⬅️') },
      { h: 'ふ', r: 'fu', ho: '不', ko: '不', tip: '像富士山（ふじさん）和兩朵雲', ktip: 'フ：一筆的勾', ex: ex('ふね', 'fune', '船', '⛴️') },
      { h: 'へ', r: 'he', ho: '部', ko: '部', tip: '像一座小山坡', ktip: '平假名、片假名幾乎一樣', ex: ex('へや', 'heya', '房間', '🛏️') },
      { h: 'ほ', r: 'ho', ho: '保', ko: '保', tip: '「は」右邊多一橫', ktip: '「保」的右下「木」', ex: ex('ホテル', 'hoteru', '飯店', '🏨') },
    ],
  },
  {
    name: 'ま行',
    items: [
      { h: 'ま', r: 'ma', ho: '末', ko: '末', tip: '「末」的草書；像媽媽綁了兩條帶子', ktip: 'マ：像一個往下的勾', ex: ex('まっちゃ', 'maccha', '抹茶', '🍵') },
      { h: 'み', r: 'mi', ho: '美', ko: '三', tip: '像數字 21', ktip: 'ミ：就是「三」斜著寫', ex: ex('みぎ', 'migi', '右', '➡️') },
      { h: 'む', r: 'mu', ho: '武', ko: '牟', tip: '像一頭牛在「哞」（moo）', ktip: '「牟」的上半', ex: ex('むらさき', 'murasaki', '紫色（富良野薰衣草）', '💜') },
      { h: 'め', r: 'me', ho: '女', ko: '女', tip: '像一隻眼睛（め＝眼）', ktip: 'メ：一個叉叉', ex: ex('メロン', 'meron', '哈密瓜（夕張）', '🍈') },
      { h: 'も', r: 'mo', ho: '毛', ko: '毛', tip: '就是「毛」的變形', ktip: '「毛」的變形', ex: ex('もも', 'momo', '桃子', '🍑') },
    ],
  },
  {
    name: 'や行',
    items: [
      { h: 'や', r: 'ya', ho: '也', ko: '也', tip: '像犛牛（yak）的角', ktip: '「也」的變形', ex: ex('やきとり', 'yakitori', '烤雞串', '🍢') },
      null,
      { h: 'ゆ', r: 'yu', ho: '由', ko: '由', tip: '溫泉門口布簾上的大字就是「ゆ」（熱水）', ktip: 'ユ：像一個橫放的 U', ex: ex('ゆき', 'yuki', '雪', '❄️') },
      null,
      { h: 'よ', r: 'yo', ho: '与', ko: '与', tip: '像一個溜溜球（yo-yo）', ktip: 'ヨ：反過來的 E', ex: ex('よる', 'yoru', '晚上', '🌙') },
    ],
  },
  {
    name: 'ら行',
    items: [
      { h: 'ら', r: 'ra', ho: '良', ko: '良', tip: '「ら」就是拉麵的「拉」', ktip: '「良」的上半', ex: ex('ラーメン', 'rāmen', '拉麵', '🍜') },
      { h: 'り', r: 'ri', ho: '利', ko: '利', tip: '「利」右邊的立刀', ktip: '「利」的立刀旁', ex: ex('りんご', 'ringo', '蘋果', '🍎') },
      { h: 'る', r: 'ru', ho: '留', ko: '流', tip: '底下打一個圈（loop）', ktip: '像一條往右上甩的尾巴', ex: ex('ビール', 'bīru', '啤酒', '🍺') },
      { h: 'れ', r: 're', ho: '礼', ko: '礼', tip: '像「ね」但尾巴往外甩', ktip: '「礼」的右半', ex: ex('レシート', 'reshīto', '收據', '🧾') },
      { h: 'ろ', r: 'ro', ho: '呂', ko: '呂', tip: '「る」少了底下的圈', ktip: 'ロ：就是「口」', ex: ex('ロープウェイ', 'rōpuwei', '纜車', '🚡') },
    ],
  },
  {
    name: 'わ行',
    items: [
      { h: 'わ', r: 'wa', ho: '和', ko: '和', tip: '像「ね」沒有尾巴', ktip: 'ワ：像一個寶蓋頭', ex: ex('わさび', 'wasabi', '芥末', '🌿') },
      null,
      null,
      null,
      { h: 'を', r: 'o (wo)', ho: '遠', ko: '乎', tip: '幾乎只當助詞用，例：「これをください」', ktip: 'ヲ：很少見', ex: ex('これをください', 'kore o kudasai', '請給我這個', '👉') },
    ],
  },
  {
    name: 'ん',
    items: [
      { h: 'ん', r: 'n', ho: '无', ko: '尓', tip: '像小寫的 n', ktip: 'ン：一點在左上、一筆由下往上（和ソ相反）', ex: ex('パン', 'pan', '麵包', '🍞') },
      null,
      null,
      null,
      null,
    ],
  },
];

function simpleRow(name: string, hs: string[], rs: string[], note: string): KanaRow {
  return { name, items: hs.map((h, i) => ({ h, r: rs[i], tip: note })) };
}

export const dakuon: KanaRow[] = [
  simpleRow('が行', ['が', 'ぎ', 'ぐ', 'げ', 'ご'], ['ga', 'gi', 'gu', 'ge', 'go'], 'か行 + 兩點（゛）→ 聲音變濁 k→g'),
  simpleRow('ざ行', ['ざ', 'じ', 'ず', 'ぜ', 'ぞ'], ['za', 'ji', 'zu', 'ze', 'zo'], 'さ行 + 兩點 → s→z'),
  simpleRow('だ行', ['だ', 'ぢ', 'づ', 'で', 'ど'], ['da', 'ji', 'zu', 'de', 'do'], 'た行 + 兩點 → t→d'),
  simpleRow('ば行', ['ば', 'び', 'ぶ', 'べ', 'ぼ'], ['ba', 'bi', 'bu', 'be', 'bo'], 'は行 + 兩點 → h→b'),
  simpleRow('ぱ行', ['ぱ', 'ぴ', 'ぷ', 'ぺ', 'ぽ'], ['pa', 'pi', 'pu', 'pe', 'po'], 'は行 + 小圈（゜）→ h→p'),
];

export const youon: KanaRow[] = [
  simpleRow('きゃ', ['きゃ', 'きゅ', 'きょ'], ['kya', 'kyu', 'kyo'], 'き + 小ゃゅょ，兩個字念成一拍'),
  simpleRow('しゃ', ['しゃ', 'しゅ', 'しょ'], ['sha', 'shu', 'sho'], 'し + 小ゃゅょ'),
  simpleRow('ちゃ', ['ちゃ', 'ちゅ', 'ちょ'], ['cha', 'chu', 'cho'], 'ち + 小ゃゅょ'),
  simpleRow('にゃ', ['にゃ', 'にゅ', 'にょ'], ['nya', 'nyu', 'nyo'], 'に + 小ゃゅょ'),
  simpleRow('ひゃ', ['ひゃ', 'ひゅ', 'ひょ'], ['hya', 'hyu', 'hyo'], 'ひ + 小ゃゅょ'),
  simpleRow('みゃ', ['みゃ', 'みゅ', 'みょ'], ['mya', 'myu', 'myo'], 'み + 小ゃゅょ'),
  simpleRow('りゃ', ['りゃ', 'りゅ', 'りょ'], ['rya', 'ryu', 'ryo'], 'り + 小ゃゅょ'),
  simpleRow('ぎゃ', ['ぎゃ', 'ぎゅ', 'ぎょ'], ['gya', 'gyu', 'gyo'], 'ぎ + 小ゃゅょ'),
  simpleRow('じゃ', ['じゃ', 'じゅ', 'じょ'], ['ja', 'ju', 'jo'], 'じ + 小ゃゅょ'),
  simpleRow('びゃ', ['びゃ', 'びゅ', 'びょ'], ['bya', 'byu', 'byo'], 'び + 小ゃゅょ'),
  simpleRow('ぴゃ', ['ぴゃ', 'ぴゅ', 'ぴょ'], ['pya', 'pyu', 'pyo'], 'ぴ + 小ゃゅょ'),
];

/** Katakana-only combos that show up constantly on menus. */
export const kataExtras: { k: string; r: string; ex: Example }[] = [
  { k: 'ー', r: '拉長音', ex: ex('ラーメン', 'rāmen', '拉麵（ラ念兩拍）', '🍜') },
  { k: 'ッ', r: '停頓一拍', ex: ex('カップ', 'kappu', '杯子', '🥤') },
  { k: 'ティ', r: 'ti', ex: ex('ミルクティー', 'miruku tī', '奶茶', '🧋') },
  { k: 'ファ', r: 'fa', ex: ex('ファミリーマート', 'famirī māto', '全家便利商店', '🏪') },
  { k: 'フェ', r: 'fe', ex: ex('カフェ', 'kafe', '咖啡廳', '☕') },
  { k: 'ウィ', r: 'wi', ex: ex('ウィンナー', 'winnā', '小香腸', '🌭') },
  { k: 'ジェ', r: 'je', ex: ex('ジェラート', 'jerāto', '義式冰淇淋', '🍨') },
  { k: 'チェ', r: 'che', ex: ex('チェックイン', 'chekku in', '入住登記', '🛎️') },
];

export function allSeion(): Kana[] {
  return seion.flatMap((r) => r.items.filter((x): x is Kana => !!x));
}
