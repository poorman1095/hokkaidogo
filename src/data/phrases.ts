export interface Phrase {
  emoji: string;
  jp: string;
  /** reading used for speech when jp has kanji that TTS might misread */
  say?: string;
  romaji: string;
  zh: string;
  en: string;
}

export interface PhraseGroup {
  id: string;
  label: string;
  items: Phrase[];
}

export const phraseGroups: PhraseGroup[] = [
  {
    id: 'eat',
    label: '🍽️ 餐廳',
    items: [
      { emoji: '👉', jp: 'これをください', romaji: 'kore o kudasai', zh: '請給我這個', en: 'This one, please.' },
      { emoji: '✌️', jp: '2人です', say: 'ふたりです', romaji: 'futari desu', zh: '我們 2 個人', en: 'Two people.' },
      { emoji: '📖', jp: '英語のメニューはありますか？', say: 'えいごのメニューはありますか', romaji: 'eigo no menyū wa arimasu ka', zh: '有英文菜單嗎？', en: 'Do you have an English menu?' },
      { emoji: '👍', jp: 'おすすめは何ですか？', say: 'おすすめはなんですか', romaji: 'osusume wa nan desu ka', zh: '推薦什麼？', en: 'What do you recommend?' },
      { emoji: '🌶️', jp: '辛くしないでください', say: 'からくしないでください', romaji: 'karaku shinaide kudasai', zh: '請不要做辣的', en: 'Not spicy, please.' },
      { emoji: '🟢', jp: 'わさび抜きでお願いします', say: 'わさびぬきでおねがいします', romaji: 'wasabi nuki de onegai shimasu', zh: '請不要加芥末', en: 'No wasabi, please.' },
      { emoji: '🧊', jp: 'お水をください', say: 'おみずをください', romaji: 'o-mizu o kudasai', zh: '請給我水', en: 'Water, please.' },
      { emoji: '🥡', jp: '持ち帰りできますか？', say: 'もちかえりできますか', romaji: 'mochikaeri dekimasu ka', zh: '可以外帶嗎？', en: 'Can I take this out?' },
      { emoji: '🧾', jp: 'お会計お願いします', say: 'おかいけいおねがいします', romaji: 'o-kaikei onegai shimasu', zh: '麻煩結帳', en: 'Check, please.' },
      { emoji: '😋', jp: 'ごちそうさまでした', romaji: 'gochisōsama deshita', zh: '謝謝招待（吃完時說）', en: 'Thank you for the meal.' },
    ],
  },
  {
    id: 'allergy',
    label: '⚠️ 過敏・飲食限制',
    items: [
      { emoji: '🦐', jp: 'えびアレルギーがあります', romaji: 'ebi arerugī ga arimasu', zh: '我對蝦子過敏', en: 'I am allergic to shrimp.' },
      { emoji: '🥜', jp: 'ピーナッツアレルギーがあります', romaji: 'pīnattsu arerugī ga arimasu', zh: '我對花生過敏', en: 'I am allergic to peanuts.' },
      { emoji: '🥛', jp: '乳製品が食べられません', say: 'にゅうせいひんがたべられません', romaji: 'nyūseihin ga taberaremasen', zh: '我不能吃乳製品', en: "I can't eat dairy." },
      { emoji: '🐖', jp: '豚肉が食べられません', say: 'ぶたにくがたべられません', romaji: 'butaniku ga taberaremasen', zh: '我不能吃豬肉', en: "I can't eat pork." },
      { emoji: '🍣', jp: '生ものが食べられません', say: 'なまものがたべられません', romaji: 'namamono ga taberaremasen', zh: '我不能吃生的', en: "I can't eat raw food." },
      { emoji: '🥬', jp: 'ベジタリアンです', romaji: 'bejitarian desu', zh: '我吃素', en: 'I am vegetarian.' },
    ],
  },
  {
    id: 'shop',
    label: '🛍️ 購物・付款',
    items: [
      { emoji: '💴', jp: 'いくらですか？', romaji: 'ikura desu ka', zh: '多少錢？', en: 'How much is it?' },
      { emoji: '💳', jp: 'カードは使えますか？', say: 'カードはつかえますか', romaji: 'kādo wa tsukaemasu ka', zh: '可以刷卡嗎？', en: 'Can I pay by card?' },
      { emoji: '🛍️', jp: '免税できますか？', say: 'めんぜいできますか', romaji: 'menzei dekimasu ka', zh: '可以免稅嗎？', en: 'Can I get tax-free?' },
      { emoji: '🛒', jp: '袋をください', say: 'ふくろをください', romaji: 'fukuro o kudasai', zh: '請給我袋子', en: 'A bag, please.' },
      { emoji: '🙅', jp: '袋はいりません', say: 'ふくろはいりません', romaji: 'fukuro wa irimasen', zh: '不用袋子', en: "I don't need a bag." },
      { emoji: '🔥', jp: '温めてください', say: 'あたためてください', romaji: 'atatamete kudasai', zh: '請幫我加熱（便利商店）', en: 'Please heat it up.' },
    ],
  },
  {
    id: 'move',
    label: '🚉 交通・問路',
    items: [
      { emoji: '🚻', jp: 'トイレはどこですか？', romaji: 'toire wa doko desu ka', zh: '廁所在哪裡？', en: 'Where is the restroom?' },
      { emoji: '🚉', jp: '駅はどこですか？', say: 'えきはどこですか', romaji: 'eki wa doko desu ka', zh: '車站在哪裡？', en: 'Where is the station?' },
      { emoji: '🚆', jp: 'この電車は札幌に行きますか？', say: 'このでんしゃはさっぽろにいきますか', romaji: 'kono densha wa Sapporo ni ikimasu ka', zh: '這班車會到札幌嗎？', en: 'Does this train go to Sapporo?' },
      { emoji: '🚕', jp: 'ここまでお願いします', say: 'ここまでおねがいします', romaji: 'koko made onegai shimasu', zh: '請載我到這裡（指地圖）', en: 'Please take me here.' },
      { emoji: '🧳', jp: '荷物を預けられますか？', say: 'にもつをあずけられますか', romaji: 'nimotsu o azukeraremasu ka', zh: '可以寄放行李嗎？', en: 'Can I leave my luggage?' },
      { emoji: '📸', jp: '写真を撮ってもいいですか？', say: 'しゃしんをとってもいいですか', romaji: 'shashin o tottemo ii desu ka', zh: '可以拍照嗎？', en: 'May I take a photo?' },
    ],
  },
  {
    id: 'help',
    label: '🆘 緊急',
    items: [
      { emoji: '🆘', jp: '助けてください', say: 'たすけてください', romaji: 'tasukete kudasai', zh: '請幫幫我', en: 'Please help me.' },
      { emoji: '🏥', jp: '病院に行きたいです', say: 'びょういんにいきたいです', romaji: 'byōin ni ikitai desu', zh: '我想去醫院', en: 'I need to go to a hospital.' },
      { emoji: '🤒', jp: '気分が悪いです', say: 'きぶんがわるいです', romaji: 'kibun ga warui desu', zh: '我身體不舒服', en: "I don't feel well." },
      { emoji: '👛', jp: '財布をなくしました', say: 'さいふをなくしました', romaji: 'saifu o nakushimashita', zh: '我的錢包不見了', en: 'I lost my wallet.' },
      { emoji: '🗣️', jp: '中国語を話せる人はいますか？', say: 'ちゅうごくごをはなせるひとはいますか', romaji: 'chūgokugo o hanaseru hito wa imasu ka', zh: '有會說中文的人嗎？', en: 'Does anyone speak Chinese?' },
    ],
  },
];
