import { makeItems, type Category, type Item } from './types';

export const foodCategories: Category[] = [
  {
    id: 'ramen',
    label: '🍜 拉麵',
    items: makeItems('food-ramen', [
      ['ラーメン', 'らーめん', 'rāmen', '拉麵', 'Ramen', '🍜'],
      ['味噌', 'みそ', 'miso', '味噌（札幌名物）', 'Miso', '🟤', '札幌＝味噌拉麵'],
      ['塩', 'しお', 'shio', '鹽味（函館名物）', 'Salt', '🧂', '函館＝鹽味拉麵'],
      ['醤油', 'しょうゆ', 'shōyu', '醬油（旭川名物）', 'Soy Sauce', '🫙', '旭川＝醬油拉麵'],
      ['豚骨', 'とんこつ', 'tonkotsu', '豬骨湯頭', 'Pork Bone Broth', '🐖'],
      ['チャーシュー', 'ちゃーしゅー', 'chāshū', '叉燒', 'Roast Pork', '🥓'],
      ['味玉', 'あじたま', 'ajitama', '溏心蛋', 'Seasoned Egg', '🥚'],
      ['メンマ', 'めんま', 'menma', '筍乾', 'Bamboo Shoots', '🎋'],
      ['ねぎ', 'ねぎ', 'negi', '蔥', 'Green Onion', '🧅'],
      ['バター', 'ばたー', 'batā', '奶油', 'Butter', '🧈', '味噌拉麵常加奶油＋玉米'],
      ['コーン', 'こーん', 'kōn', '玉米', 'Corn', '🌽'],
      ['替え玉', 'かえだま', 'kaedama', '加麵', 'Extra Noodles', '➕'],
      ['麺かため', 'めんかため', 'men katame', '麵硬一點', 'Firm Noodles', '💪'],
      ['つけ麺', 'つけめん', 'tsukemen', '沾麵', 'Dipping Noodles', '🥢'],
      ['餃子', 'ぎょうざ', 'gyōza', '煎餃', 'Dumplings', '🥟'],
    ]),
  },
  {
    id: 'seafood',
    label: '🦀 海鮮',
    items: makeItems('food-sea', [
      ['海鮮丼', 'かいせんどん', 'kaisen-don', '海鮮蓋飯', 'Seafood Rice Bowl', '🍱', '丼＝蓋飯'],
      ['いくら', 'いくら', 'ikura', '鮭魚卵', 'Salmon Roe', '🟠'],
      ['うに', 'うに', 'uni', '海膽', 'Sea Urchin', '🦔'],
      ['蟹', 'かに', 'kani', '螃蟹', 'Crab', '🦀', '也常寫成カニ'],
      ['タラバガニ', 'たらばがに', 'taraba-gani', '帝王蟹', 'King Crab', '👑'],
      ['ズワイガニ', 'ずわいがに', 'zuwai-gani', '松葉蟹', 'Snow Crab', '❄️'],
      ['毛ガニ', 'けがに', 'ke-gani', '毛蟹', 'Hairy Crab', '🦀'],
      ['帆立', 'ほたて', 'hotate', '扇貝', 'Scallop', '🐚', '也寫成ホタテ'],
      ['サーモン', 'さーもん', 'sāmon', '鮭魚', 'Salmon', '🍣'],
      ['鮪', 'まぐろ', 'maguro', '鮪魚', 'Tuna', '🐟', '常寫成マグロ'],
      ['甘エビ', 'あまえび', 'ama-ebi', '甜蝦', 'Sweet Shrimp', '🦐'],
      ['イカ', 'いか', 'ika', '烏賊、花枝', 'Squid', '🦑', '函館名物'],
      ['ほっけ', 'ほっけ', 'hokke', '花魚（烤）', 'Atka Mackerel', '🐟'],
      ['刺身', 'さしみ', 'sashimi', '生魚片', 'Sashimi', '🍣'],
      ['寿司', 'すし', 'sushi', '壽司', 'Sushi', '🍣'],
      ['回転寿司', 'かいてんずし', 'kaiten-zushi', '迴轉壽司', 'Conveyor Belt Sushi', '🔄'],
      ['時価', 'じか', 'jika', '時價（價格不固定）', 'Market Price', '❓', '看到要先問價錢！'],
    ]),
  },
  {
    id: 'local',
    label: '🐑 北海道名物',
    items: makeItems('food-local', [
      ['ジンギスカン', 'じんぎすかん', 'jingisukan', '成吉思汗烤羊肉', 'Grilled Mutton', '🐑'],
      ['スープカレー', 'すーぷかれー', 'sūpu karē', '湯咖哩', 'Soup Curry', '🍛', '札幌名物，可選辣度'],
      ['辛さ', 'からさ', 'karasa', '辣度', 'Spiciness Level', '🌶️', '湯咖哩店會問你要幾辣'],
      ['ザンギ', 'ざんぎ', 'zangi', '北海道炸雞', 'Hokkaido Fried Chicken', '🍗'],
      ['豚丼', 'ぶたどん', 'buta-don', '豬肉蓋飯（帶廣）', 'Pork Rice Bowl', '🐖'],
      ['じゃがバター', 'じゃがばたー', 'jaga batā', '奶油馬鈴薯', 'Potato with Butter', '🥔'],
      ['石狩鍋', 'いしかりなべ', 'Ishikari nabe', '石狩鮭魚味噌鍋', 'Salmon Hot Pot', '🍲'],
      ['ちゃんちゃん焼き', 'ちゃんちゃんやき', 'chanchan-yaki', '味噌鐵板烤鮭魚', 'Grilled Salmon with Miso', '🐟'],
      ['焼きとうもろこし', 'やきとうもろこし', 'yaki tōmorokoshi', '烤玉米', 'Grilled Corn', '🌽'],
      ['焼き鳥', 'やきとり', 'yakitori', '烤雞串', 'Grilled Chicken Skewers', '🍢'],
      ['定食', 'ていしょく', 'teishoku', '套餐（飯＋湯＋小菜）', 'Set Meal', '🍱'],
      ['おにぎり', 'おにぎり', 'onigiri', '飯糰', 'Rice Ball', '🍙'],
    ]),
  },
  {
    id: 'sweets',
    label: '🍦 甜點・乳製品',
    items: makeItems('food-sweets', [
      ['ソフトクリーム', 'そふとくりーむ', 'sofuto kurīmu', '霜淇淋', 'Soft Serve', '🍦', '北海道必吃'],
      ['メロン', 'めろん', 'meron', '哈密瓜（夕張）', 'Melon', '🍈'],
      ['牛乳', 'ぎゅうにゅう', 'gyūnyū', '牛奶', 'Milk', '🥛'],
      ['チーズケーキ', 'ちーずけーき', 'chīzu kēki', '起司蛋糕', 'Cheesecake', '🍰'],
      ['プリン', 'ぷりん', 'purin', '布丁', 'Pudding', '🍮'],
      ['パフェ', 'ぱふぇ', 'pafe', '聖代', 'Parfait', '🍨', '札幌流行「シメパフェ」：喝完酒吃聖代'],
      ['チョコレート', 'ちょこれーと', 'chokorēto', '巧克力', 'Chocolate', '🍫'],
      ['ラベンダー', 'らべんだー', 'rabendā', '薰衣草（口味）', 'Lavender', '💜'],
      ['抹茶', 'まっちゃ', 'maccha', '抹茶', 'Matcha', '🍵'],
      ['いちご', 'いちご', 'ichigo', '草莓', 'Strawberry', '🍓'],
    ]),
  },
  {
    id: 'drink',
    label: '🍺 飲料',
    items: makeItems('food-drink', [
      ['生ビール', 'なまびーる', 'nama bīru', '生啤酒', 'Draft Beer', '🍺', '「とりあえず生」＝先來杯生啤'],
      ['お冷', 'おひや', 'ohiya', '冰開水（免費）', 'Ice Water', '🧊'],
      ['水', 'みず', 'mizu', '水', 'Water', '💧'],
      ['お茶', 'おちゃ', 'ocha', '茶', 'Tea', '🍵'],
      ['ウーロン茶', 'うーろんちゃ', 'ūron-cha', '烏龍茶', 'Oolong Tea', '🍵'],
      ['コーヒー', 'こーひー', 'kōhī', '咖啡', 'Coffee', '☕'],
      ['ホット', 'ほっと', 'hotto', '熱的', 'Hot', '🔥'],
      ['アイス', 'あいす', 'aisu', '冰的', 'Iced', '🧊', '也可以指冰淇淋'],
      ['日本酒', 'にほんしゅ', 'nihonshu', '日本酒', 'Sake', '🍶'],
      ['ハイボール', 'はいぼーる', 'haibōru', '威士忌蘇打', 'Highball', '🥃'],
      ['サワー', 'さわー', 'sawā', '沙瓦（水果調酒）', 'Sour', '🍋'],
      ['ソフトドリンク', 'そふとどりんく', 'sofuto dorinku', '無酒精飲料', 'Soft Drink', '🥤'],
      ['オレンジジュース', 'おれんじじゅーす', 'orenji jūsu', '柳橙汁', 'Orange Juice', '🍊'],
      ['飲み放題', 'のみほうだい', 'nomi-hōdai', '喝到飽', 'All You Can Drink', '♾️'],
    ]),
  },
  {
    id: 'menu',
    label: '📋 菜單用語',
    items: makeItems('food-menu', [
      ['円', 'えん', 'en', '日圓', 'Yen', '💴'],
      ['税込', 'ぜいこみ', 'zeikomi', '含稅', 'Tax Included', '✅'],
      ['税抜', 'ぜいぬき', 'zeinuki', '未稅（結帳會再加稅）', 'Tax Excluded', '➕'],
      ['並', 'なみ', 'nami', '一般份量', 'Regular Size', '🍚'],
      ['大盛り', 'おおもり', 'ōmori', '大碗', 'Large Portion', '🍚', '有些店大盛り免費'],
      ['小盛り', 'こもり', 'komori', '小碗', 'Small Portion', '🥣'],
      ['単品', 'たんぴん', 'tanpin', '單點', 'À la carte', '1️⃣'],
      ['セット', 'せっと', 'setto', '套餐', 'Set', '🍱'],
      ['おすすめ', 'おすすめ', 'osusume', '推薦', 'Recommended', '👍'],
      ['人気', 'にんき', 'ninki', '人氣', 'Popular', '🔥'],
      ['限定', 'げんてい', 'gentei', '限定', 'Limited', '⭐'],
      ['売り切れ', 'うりきれ', 'urikire', '賣完了', 'Sold Out', '🈚'],
      ['食券', 'しょっけん', 'shokken', '餐券（先在販賣機買）', 'Meal Ticket', '🎫', '拉麵店常見：先買券再交給店員'],
      ['お持ち帰り', 'おもちかえり', 'o-mochikaeri', '外帶', 'Take Out', '🥡', '也說「テイクアウト」'],
      ['店内', 'てんない', 'tennai', '內用', 'Eat In', '🍽️'],
      ['お会計', 'おかいけい', 'o-kaikei', '結帳', 'Check / Bill', '🧾'],
      ['現金のみ', 'げんきんのみ', 'genkin nomi', '只收現金', 'Cash Only', '💵'],
      ['お通し', 'おとおし', 'otōshi', '居酒屋小菜（要收費）', 'Table Charge Appetizer', '🥗'],
    ]),
  },
  {
    id: 'allergy',
    label: '🌶️ 口味・過敏',
    items: makeItems('food-allergy', [
      ['辛い', 'からい', 'karai', '辣', 'Spicy', '🌶️'],
      ['甘い', 'あまい', 'amai', '甜', 'Sweet', '🍬'],
      ['しょっぱい', 'しょっぱい', 'shoppai', '鹹', 'Salty', '🧂'],
      ['生', 'なま', 'nama', '生的', 'Raw', '🥩'],
      ['〜抜き', 'ぬき', 'nuki', '不要加〜', 'Without ~', '🚫', '例：わさび抜き＝不要芥末'],
      ['卵', 'たまご', 'tamago', '蛋', 'Egg', '🥚'],
      ['乳', 'にゅう', 'nyū', '乳製品', 'Dairy', '🥛'],
      ['小麦', 'こむぎ', 'komugi', '小麥（麩質）', 'Wheat', '🌾'],
      ['そば', 'そば', 'soba', '蕎麥', 'Buckwheat', '🍜'],
      ['えび', 'えび', 'ebi', '蝦', 'Shrimp', '🦐'],
      ['かに', 'かに', 'kani', '蟹', 'Crab', '🦀'],
      ['落花生', 'らっかせい', 'rakkasei', '花生', 'Peanut', '🥜'],
      ['豚肉', 'ぶたにく', 'butaniku', '豬肉', 'Pork', '🐖'],
      ['牛肉', 'ぎゅうにく', 'gyūniku', '牛肉', 'Beef', '🐄'],
      ['鶏肉', 'とりにく', 'toriniku', '雞肉', 'Chicken', '🐔'],
      ['ベジタリアン', 'べじたりあん', 'bejitarian', '素食', 'Vegetarian', '🥬'],
    ]),
  },
];

export function findFood(jp: string): Item | undefined {
  for (const c of foodCategories) {
    const it = c.items.find((i) => i.jp === jp);
    if (it) return it;
  }
  return undefined;
}

export interface MenuBoard {
  title: string;
  subtitle: string;
  lines: { jp: string; price: string; refs: string[] }[];
}

/** Mock menus: tap a line to see what each word means. */
export const menuBoards: MenuBoard[] = [
  {
    title: 'らーめん　北の湯',
    subtitle: '拉麵店（先在食券機買券）',
    lines: [
      { jp: '味噌ラーメン', price: '950円', refs: ['味噌', 'ラーメン'] },
      { jp: '塩ラーメン', price: '900円', refs: ['塩', 'ラーメン'] },
      { jp: '醤油ラーメン', price: '900円', refs: ['醤油', 'ラーメン'] },
      { jp: '味噌バターコーン', price: '1,150円', refs: ['味噌', 'バター', 'コーン'] },
      { jp: 'チャーシュー麺', price: '1,200円', refs: ['チャーシュー'] },
      { jp: '味玉', price: '+150円', refs: ['味玉'] },
      { jp: '替え玉', price: '+150円', refs: ['替え玉'] },
      { jp: '大盛り', price: '+100円', refs: ['大盛り'] },
      { jp: '餃子（6個）', price: '400円', refs: ['餃子'] },
      { jp: '生ビール', price: '600円', refs: ['生ビール'] },
    ],
  },
  {
    title: '海鮮食堂　朝市',
    subtitle: '市場海鮮丼店（税込）',
    lines: [
      { jp: 'うに丼', price: '時価', refs: ['うに', '時価'] },
      { jp: 'いくら丼', price: '2,800円', refs: ['いくら'] },
      { jp: '三色丼（うに・いくら・カニ）', price: '3,900円', refs: ['うに', 'いくら', '蟹'] },
      { jp: '海鮮丼', price: '3,200円', refs: ['海鮮丼'] },
      { jp: 'ホタテ刺身', price: '1,200円', refs: ['帆立', '刺身'] },
      { jp: 'イカ刺身', price: '900円', refs: ['イカ', '刺身'] },
      { jp: '焼きほっけ定食', price: '1,500円', refs: ['ほっけ', '定食'] },
      { jp: '毛ガニ（1杯）', price: '時価', refs: ['毛ガニ', '時価'] },
    ],
  },
  {
    title: '居酒屋　雪あかり',
    subtitle: '居酒屋（税抜・お通し 300円）',
    lines: [
      { jp: 'ザンギ', price: '680円', refs: ['ザンギ'] },
      { jp: 'ジンギスカン', price: '1,280円', refs: ['ジンギスカン'] },
      { jp: '焼き鳥盛り合わせ', price: '980円', refs: ['焼き鳥'] },
      { jp: 'じゃがバター', price: '480円', refs: ['じゃがバター'] },
      { jp: '生ビール', price: '580円', refs: ['生ビール'] },
      { jp: 'ハイボール', price: '480円', refs: ['ハイボール'] },
      { jp: 'レモンサワー', price: '450円', refs: ['サワー'] },
      { jp: 'ウーロン茶', price: '300円', refs: ['ウーロン茶'] },
      { jp: '飲み放題（90分）', price: '1,800円', refs: ['飲み放題'] },
    ],
  },
];
