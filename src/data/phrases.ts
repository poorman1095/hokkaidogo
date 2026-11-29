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
      { emoji: '3️⃣', jp: '3人です', say: 'さんにんです', romaji: 'sannin desu', zh: '我們 3 個人', en: 'Three people.' },
      { emoji: '4️⃣', jp: '4人です', say: 'よにんです', romaji: 'yonin desu', zh: '我們 4 個人', en: 'Four people.' },
      { emoji: '5️⃣', jp: '5人です', say: 'ごにんです', romaji: 'gonin desu', zh: '我們 5 個人', en: 'Five people.' },
      { emoji: '6️⃣', jp: '6人です', say: 'ろくにんです', romaji: 'rokunin desu', zh: '我們 6 個人', en: 'Six people.' },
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
    id: 'ramen',
    label: '🍜 拉麵店',
    items: [
      { emoji: '🎫', jp: '食券はどこで買いますか？', say: 'しょっけんはどこでかいますか', romaji: 'shokken wa doko de kaimasu ka', zh: '餐券在哪裡買？', en: 'Where do I buy a meal ticket?' },
      { emoji: '🟤', jp: '味噌ラーメンをください', say: 'みそラーメンをください', romaji: 'miso rāmen o kudasai', zh: '請給我味噌拉麵', en: 'Miso ramen, please.' },
      { emoji: '💪', jp: '麺はかためでお願いします', say: 'めんはかためでおねがいします', romaji: 'men wa katame de onegai shimasu', zh: '麵請煮硬一點', en: 'Firm noodles, please.' },
      { emoji: '🍜', jp: '麺の太さは選べますか？', say: 'めんのふとさはえらべますか', romaji: 'men no futosa wa erabemasu ka', zh: '可以選麵的粗細嗎？', en: 'Can I choose the noodle thickness?' },
      { emoji: '〰️', jp: '細麺でお願いします', say: 'ほそめんでおねがいします', romaji: 'hosomen de onegai shimasu', zh: '我要細麵', en: 'Thin noodles, please.' },
      { emoji: '➰', jp: '太麺でお願いします', say: 'ふとめんでおねがいします', romaji: 'futomen de onegai shimasu', zh: '我要粗麵', en: 'Thick noodles, please.' },
      { emoji: '🥣', jp: 'スープを足してもらえますか？', say: 'スープをたしてもらえますか', romaji: 'sūpu o tashite moraemasu ka', zh: '可以幫我加湯嗎？', en: 'Could you add more soup?' },
      { emoji: '💧', jp: 'スープ割りをお願いします', say: 'スープわりをおねがいします', romaji: 'sūpuwari o onegai shimasu', zh: '請幫我加湯稀釋（沾麵吃完時）', en: 'Please add broth to the dipping sauce.' },
      { emoji: '🧂', jp: '味は薄めでお願いします', say: 'あじはうすめでおねがいします', romaji: 'aji wa usume de onegai shimasu', zh: '口味請淡一點', en: 'Less salty, please.' },
      { emoji: '🧅', jp: 'ねぎ抜きでお願いします', say: 'ねぎぬきでおねがいします', romaji: 'negi nuki de onegai shimasu', zh: '不要加蔥', en: 'No green onions, please.' },
      { emoji: '➕', jp: '替え玉ください', say: 'かえだまください', romaji: 'kaedama kudasai', zh: '請幫我加麵', en: 'Extra noodles, please.' },
      { emoji: '🍚', jp: 'ライスもください', romaji: 'raisu mo kudasai', zh: '也請給我一碗白飯', en: 'Rice too, please.' },
      { emoji: '🥣', jp: '取り皿をもらえますか？', say: 'とりざらをもらえますか', romaji: 'torizara o moraemasu ka', zh: '可以給我小碗嗎？（分著吃）', en: 'Can I have a small bowl?' },
    ],
  },
  {
    id: 'jingisukan',
    label: '🐑 成吉思汗烤肉',
    items: [
      { emoji: '✌️', jp: 'ジンギスカンを2人前ください', say: 'ジンギスカンをににんまえください', romaji: 'jingisukan o ninin-mae kudasai', zh: '成吉思汗烤肉兩人份', en: 'Jingisukan for two, please.' },
      { emoji: '🐑', jp: 'ラムとマトン、どちらがおすすめですか？', romaji: 'ramu to maton, dochira ga osusume desu ka', zh: '小羊肉和成羊肉，推薦哪個？', en: 'Lamb or mutton—which do you recommend?' },
      { emoji: '👃', jp: 'このお肉は臭みがありますか？', say: 'このおにくはくさみがありますか', romaji: 'kono o-niku wa kusami ga arimasu ka', zh: '這個羊肉有騷味嗎？', en: 'Does this meat have a gamey smell?' },
      { emoji: '🌿', jp: '臭みが少ないのはどれですか？', say: 'くさみがすくないのはどれですか', romaji: 'kusami ga sukunai no wa dore desu ka', zh: '哪一種比較沒有騷味？', en: 'Which one is least gamey?' },
      { emoji: '🍳', jp: '焼き方を教えてください', say: 'やきかたをおしえてください', romaji: 'yakikata o oshiete kudasai', zh: '請教我怎麼烤', en: 'Please show me how to grill it.' },
      { emoji: '🥬', jp: '野菜を追加してください', say: 'やさいをついかしてください', romaji: 'yasai o tsuika shite kudasai', zh: '請幫我加蔬菜', en: 'More vegetables, please.' },
      { emoji: '🥩', jp: 'お肉を1人前追加してください', say: 'おにくをいちにんまえついかしてください', romaji: 'o-niku o ichinin-mae tsuika shite kudasai', zh: '請加一份肉', en: 'One more portion of meat, please.' },
      { emoji: '👕', jp: 'エプロンをもらえますか？', romaji: 'epuron o moraemasu ka', zh: '可以給我圍裙嗎？（防油煙）', en: 'Can I have an apron?' },
      { emoji: '🛍️', jp: '服を入れる袋はありますか？', say: 'ふくをいれるふくろはありますか', romaji: 'fuku o ireru fukuro wa arimasu ka', zh: '有裝外套的袋子嗎？（防味道）', en: 'Do you have a bag for my coat?' },
      { emoji: '🔥', jp: '鍋を替えてください', say: 'なべをかえてください', romaji: 'nabe o kaete kudasai', zh: '請幫我換烤盤', en: 'Please change the grill pan.' },
    ],
  },
  {
    id: 'sashimi',
    label: '🍣 生魚片・壽司店',
    items: [
      { emoji: '👨‍🍳', jp: 'おまかせでお願いします', romaji: 'omakase de onegai shimasu', zh: '請主廚幫我配', en: "Chef's choice, please." },
      { emoji: '📅', jp: '今日のおすすめは何ですか？', say: 'きょうのおすすめはなんですか', romaji: 'kyō no osusume wa nan desu ka', zh: '今天推薦什麼？', en: "What's good today?" },
      { emoji: '🍱', jp: '刺身の盛り合わせをください', say: 'さしみのもりあわせをください', romaji: 'sashimi no moriawase o kudasai', zh: '請給我綜合生魚片', en: 'Assorted sashimi, please.' },
      { emoji: '🟢', jp: 'わさび抜きでお願いします', say: 'わさびぬきでおねがいします', romaji: 'wasabi nuki de onegai shimasu', zh: '不要加芥末', en: 'No wasabi, please.' },
      { emoji: '🐟', jp: 'これは何の魚ですか？', say: 'これはなんのさかなですか', romaji: 'kore wa nan no sakana desu ka', zh: '這是什麼魚？', en: 'What fish is this?' },
      { emoji: '💴', jp: '時価はいくらですか？', say: 'じかはいくらですか', romaji: 'jika wa ikura desu ka', zh: '時價是多少錢？', en: 'How much is the market price?' },
      { emoji: '🔥', jp: '炙りにできますか？', say: 'あぶりにできますか', romaji: 'aburi ni dekimasu ka', zh: '可以炙燒嗎？', en: 'Can you sear it?' },
      { emoji: '🍵', jp: 'あがりをください', romaji: 'agari o kudasai', zh: '請給我熱茶（壽司店用語）', en: 'Green tea, please.' },
    ],
  },
  {
    id: 'ichiyaboshi',
    label: '🐟 一夜干・居酒屋',
    items: [
      { emoji: '🐟', jp: 'ほっけの一夜干しをください', say: 'ほっけのいちやぼしをください', romaji: 'hokke no ichiyaboshi o kudasai', zh: '請給我一夜干花魚', en: 'Overnight-dried atka mackerel, please.' },
      { emoji: '🦑', jp: 'イカの一夜干しはありますか？', say: 'イカのいちやぼしはありますか', romaji: 'ika no ichiyaboshi wa arimasu ka', zh: '有一夜干烏賊嗎？', en: 'Do you have overnight-dried squid?' },
      { emoji: '📏', jp: '大きさはどのくらいですか？', say: 'おおきさはどのくらいですか', romaji: 'ōkisa wa dono kurai desu ka', zh: '大概多大份？', en: 'How big is it?' },
      { emoji: '👥', jp: '2人で食べられますか？', say: 'ふたりでたべられますか', romaji: 'futari de taberaremasu ka', zh: '兩個人吃得完嗎？', en: 'Is it enough for two?' },
      { emoji: '⏱️', jp: '焼くのに何分かかりますか？', say: 'やくのになんぷんかかりますか', romaji: 'yaku no ni nan-pun kakarimasu ka', zh: '烤要幾分鐘？', en: 'How long does it take to grill?' },
      { emoji: '🍋', jp: 'レモンをもらえますか？', romaji: 'remon o moraemasu ka', zh: '可以給我檸檬嗎？', en: 'Can I have some lemon?' },
      { emoji: '🍺', jp: 'とりあえず生ビール2つ', say: 'とりあえずなまビールふたつ', romaji: 'toriaezu nama bīru futatsu', zh: '先來兩杯生啤酒', en: 'Two draft beers to start.' },
      { emoji: '⏰', jp: 'ラストオーダーは何時ですか？', say: 'ラストオーダーはなんじですか', romaji: 'rasuto ōdā wa nan-ji desu ka', zh: '最後點餐是幾點？', en: 'When is last order?' },
    ],
  },
  {
    id: 'cafe',
    label: '☕ 咖啡廳',
    items: [
      { emoji: '☕', jp: 'ホットコーヒーをください', romaji: 'hotto kōhī o kudasai', zh: '請給我熱咖啡', en: 'Hot coffee, please.' },
      { emoji: '🧊', jp: 'アイスラテをください', romaji: 'aisu rate o kudasai', zh: '請給我冰拿鐵', en: 'Iced latte, please.' },
      { emoji: '☕', jp: 'カプチーノをください', romaji: 'kapuchīno o kudasai', zh: '請給我卡布奇諾', en: 'A cappuccino, please.' },
      { emoji: '🥛', jp: 'カフェラテをください', romaji: 'kafe rate o kudasai', zh: '請給我拿鐵', en: 'A caffè latte, please.' },
      { emoji: '🍵', jp: '抹茶ラテをください', say: 'まっちゃラテをください', romaji: 'maccha rate o kudasai', zh: '請給我抹茶拿鐵', en: 'A matcha latte, please.' },
      { emoji: '🟤', jp: 'ほうじ茶ラテをください', say: 'ほうじちゃラテをください', romaji: 'hōjicha rate o kudasai', zh: '請給我焙茶拿鐵', en: 'A roasted green tea latte, please.' },
      { emoji: '🍫', jp: 'カフェモカをください', romaji: 'kafe moka o kudasai', zh: '請給我摩卡', en: 'A caffè mocha, please.' },
      { emoji: '🍮', jp: 'キャラメルラテをください', romaji: 'kyarameru rate o kudasai', zh: '請給我焦糖拿鐵', en: 'A caramel latte, please.' },
      { emoji: '🥯', jp: 'ベーグルをください', romaji: 'bēguru o kudasai', zh: '請給我貝果', en: 'A bagel, please.' },
      { emoji: '🧈', jp: 'クリームチーズのベーグルはありますか？', romaji: 'kurīmu chīzu no bēguru wa arimasu ka', zh: '有奶油起司貝果嗎？', en: 'Do you have a cream cheese bagel?' },
      { emoji: '🥐', jp: 'おすすめのパンはどれですか？', romaji: 'osusume no pan wa dore desu ka', zh: '推薦哪一種麵包？', en: 'Which bread do you recommend?' },
      { emoji: '🔥', jp: 'パンを温めてもらえますか？', say: 'パンをあたためてもらえますか', romaji: 'pan o atatamete moraemasu ka', zh: '麵包可以幫我加熱嗎？', en: 'Could you warm the bread?' },
      { emoji: '📏', jp: 'サイズはMでお願いします', say: 'サイズはエムでおねがいします', romaji: 'saizu wa emu de onegai shimasu', zh: '中杯，麻煩了', en: 'Medium, please.' },
      { emoji: '🍬', jp: '砂糖とミルクは要りません', say: 'さとうとミルクはいりません', romaji: 'satō to miruku wa irimasen', zh: '不要糖和奶精', en: 'No sugar or milk.' },
      { emoji: '🍰', jp: 'ケーキセットにできますか？', romaji: 'kēki setto ni dekimasu ka', zh: '可以改蛋糕套餐嗎？', en: 'Can I make it a cake set?' },
      { emoji: '🪑', jp: '店内で飲みます', say: 'てんないでのみます', romaji: 'tennai de nomimasu', zh: '我要內用', en: "I'll drink it here." },
      { emoji: '🥡', jp: '持ち帰りでお願いします', say: 'もちかえりでおねがいします', romaji: 'mochikaeri de onegai shimasu', zh: '我要外帶', en: 'To go, please.' },
      { emoji: '📶', jp: 'Wi-Fiとコンセントはありますか？', say: 'ワイファイとコンセントはありますか', romaji: 'waifai to konsento wa arimasu ka', zh: '有 Wi-Fi 和插座嗎？', en: 'Do you have Wi-Fi and outlets?' },
    ],
  },
  {
    id: 'burger',
    label: '🍔 漢堡店',
    items: [
      { emoji: '🍔', jp: 'このセットをください', romaji: 'kono setto o kudasai', zh: '請給我這個套餐', en: 'This set, please.' },
      { emoji: '1️⃣', jp: '単品でお願いします', say: 'たんぴんでおねがいします', romaji: 'tanpin de onegai shimasu', zh: '我要單點', en: 'Just the burger, please.' },
      { emoji: '🍟', jp: 'ポテトをLサイズにしてください', say: 'ポテトをエルサイズにしてください', romaji: 'poteto o eru saizu ni shite kudasai', zh: '薯條請換大份', en: 'Large fries, please.' },
      { emoji: '🥤', jp: '飲み物はコーラでお願いします', say: 'のみものはコーラでおねがいします', romaji: 'nomimono wa kōra de onegai shimasu', zh: '飲料要可樂', en: 'Coke for the drink, please.' },
      { emoji: '🧊', jp: '氷少なめでお願いします', say: 'こおりすくなめでおねがいします', romaji: 'kōri sukuname de onegai shimasu', zh: '少冰，麻煩了', en: 'Light ice, please.' },
      { emoji: '🧅', jp: '玉ねぎ抜きにできますか？', say: 'たまねぎぬきにできますか', romaji: 'tamanegi nuki ni dekimasu ka', zh: '可以不要洋蔥嗎？', en: 'Can I get it without onions?' },
      { emoji: '🧀', jp: 'チーズを追加してください', say: 'チーズをついかしてください', romaji: 'chīzu o tsuika shite kudasai', zh: '請加起司', en: 'Add cheese, please.' },
      { emoji: '🥡', jp: '持ち帰りです', say: 'もちかえりです', romaji: 'mochikaeri desu', zh: '外帶', en: 'To go.' },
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
