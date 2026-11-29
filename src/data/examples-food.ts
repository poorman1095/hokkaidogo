import type { ExampleMap } from './examples';

/** Short, practical sentences for each food word: [日文, romaji, 中文] */
export const foodExamples: ExampleMap = {
  // --- 拉麵 ---
  ラーメン: [
    ['おすすめのラーメンはどれですか？', 'osusume no rāmen wa dore desu ka', '推薦哪一種拉麵？'],
    ['ラーメンを一つください。', 'rāmen o hitotsu kudasai', '請給我一碗拉麵。'],
  ],
  味噌: [
    ['味噌ラーメンをください。', 'miso rāmen o kudasai', '請給我味噌拉麵。'],
    ['味噌と塩、どちらが人気ですか？', 'miso to shio, dochira ga ninki desu ka', '味噌和鹽味，哪個比較受歡迎？'],
  ],
  塩: [
    ['塩ラーメンを一つお願いします。', 'shio rāmen o hitotsu onegai shimasu', '一碗鹽味拉麵，麻煩了。'],
    ['塩はあっさりしていますか？', 'shio wa assari shite imasu ka', '鹽味的比較清淡嗎？'],
  ],
  醤油: [
    ['醤油ラーメンにします。', 'shōyu rāmen ni shimasu', '我要醬油拉麵。'],
    ['醤油をもらえますか？', 'shōyu o moraemasu ka', '可以給我醬油嗎？'],
  ],
  豚骨: [
    ['豚骨スープは濃いですか？', 'tonkotsu sūpu wa koi desu ka', '豬骨湯頭很濃嗎？'],
    ['豚骨ラーメンをください。', 'tonkotsu rāmen o kudasai', '請給我豬骨拉麵。'],
  ],
  チャーシュー: [
    ['チャーシューを追加できますか？', 'chāshū o tsuika dekimasu ka', '可以加叉燒嗎？'],
    ['チャーシュー麺をください。', 'chāshū-men o kudasai', '請給我叉燒麵。'],
  ],
  味玉: [
    ['味玉をトッピングしてください。', 'ajitama o toppingu shite kudasai', '請幫我加溏心蛋。'],
    ['味玉は入っていますか？', 'ajitama wa haitte imasu ka', '裡面有溏心蛋嗎？'],
  ],
  メンマ: [
    ['メンマは要りません。', 'menma wa irimasen', '不要筍乾。'],
    ['メンマ多めでお願いします。', 'menma ōme de onegai shimasu', '筍乾多一點，麻煩了。'],
  ],
  ねぎ: [
    ['ねぎ抜きでお願いします。', 'negi nuki de onegai shimasu', '不要加蔥，麻煩了。'],
    ['ねぎ多めにできますか？', 'negi ōme ni dekimasu ka', '可以多加蔥嗎？'],
  ],
  バター: [
    ['バターをトッピングしてください。', 'batā o toppingu shite kudasai', '請幫我加奶油。'],
    ['味噌バターコーンをください。', 'miso batā kōn o kudasai', '請給我味噌奶油玉米拉麵。'],
  ],
  コーン: [
    ['コーンを追加でお願いします。', 'kōn o tsuika de onegai shimasu', '麻煩加玉米。'],
    ['北海道のコーンは甘いです。', 'Hokkaidō no kōn wa amai desu', '北海道的玉米很甜。'],
  ],
  替え玉: [
    ['替え玉ください！', 'kaedama kudasai!', '請幫我加麵！'],
    ['替え玉はいくらですか？', 'kaedama wa ikura desu ka', '加麵多少錢？'],
  ],
  麺かため: [
    ['麺はかためでお願いします。', 'men wa katame de onegai shimasu', '麵請煮硬一點。'],
    ['麺はやわらかめにできますか？', 'men wa yawarakame ni dekimasu ka', '麵可以煮軟一點嗎？'],
  ],
  つけ麺: [
    ['つけ麺の大盛りをください。', 'tsukemen no ōmori o kudasai', '請給我大碗沾麵。'],
    ['スープ割りをお願いします。', 'sūpuwari o onegai shimasu', '請幫我加湯（沾麵吃完時）。'],
  ],
  餃子: [
    ['餃子を一皿ください。', 'gyōza o hitosara kudasai', '請給我一盤煎餃。'],
    ['餃子のタレはどれですか？', 'gyōza no tare wa dore desu ka', '煎餃的沾醬是哪個？'],
  ],

  // --- 海鮮 ---
  海鮮丼: [
    ['海鮮丼を一つください。', 'kaisendon o hitotsu kudasai', '請給我一碗海鮮丼。'],
    ['ご飯少なめにできますか？', 'gohan sukuname ni dekimasu ka', '飯可以少一點嗎？'],
  ],
  いくら: [
    ['いくら丼をください。', 'ikuradon o kudasai', '請給我鮭魚卵蓋飯。'],
    ['いくらは生ですか？', 'ikura wa nama desu ka', '鮭魚卵是生的嗎？'],
  ],
  うに: [
    ['うには今日いくらですか？', 'uni wa kyō ikura desu ka', '海膽今天多少錢？'],
    ['うには苦手です。', 'uni wa nigate desu', '我不太敢吃海膽。'],
  ],
  蟹: [
    ['カニを食べたいです。', 'kani o tabetai desu', '我想吃螃蟹。'],
    ['どのカニがおすすめですか？', 'dono kani ga osusume desu ka', '推薦哪一種螃蟹？'],
  ],
  タラバガニ: [
    ['タラバガニは1キロいくらですか？', 'tarabagani wa ichi-kiro ikura desu ka', '帝王蟹一公斤多少錢？'],
    ['ゆでてもらえますか？', 'yudete moraemasu ka', '可以幫我煮嗎？'],
  ],
  ズワイガニ: [
    ['ズワイガニの脚をください。', 'zuwaigani no ashi o kudasai', '請給我松葉蟹腳。'],
    ['食べやすく切ってもらえますか？', 'tabeyasuku kitte moraemasu ka', '可以幫我切好方便吃嗎？'],
  ],
  毛ガニ: [
    ['毛ガニを一杯ください。', 'kegani o ippai kudasai', '請給我一隻毛蟹。'],
    ['ここで食べられますか？', 'koko de taberaremasu ka', '可以在這裡吃嗎？'],
  ],
  帆立: [
    ['ホタテを焼いてください。', 'hotate o yaite kudasai', '請幫我烤扇貝。'],
    ['ホタテのバター焼きをください。', 'hotate no batā-yaki o kudasai', '請給我奶油烤扇貝。'],
  ],
  サーモン: [
    ['サーモンのお寿司をください。', 'sāmon no o-sushi o kudasai', '請給我鮭魚壽司。'],
    ['サーモン丼はありますか？', 'sāmondon wa arimasu ka', '有鮭魚蓋飯嗎？'],
  ],
  鮪: [
    ['マグロを二貫ください。', 'maguro o ni-kan kudasai', '請給我兩貫鮪魚。'],
    ['中トロはありますか？', 'chūtoro wa arimasu ka', '有中腹鮪魚嗎？'],
  ],
  甘エビ: [
    ['甘エビのお寿司をください。', 'amaebi no o-sushi o kudasai', '請給我甜蝦壽司。'],
    ['甘エビは今が旬ですか？', 'amaebi wa ima ga shun desu ka', '甜蝦現在是產季嗎？'],
  ],
  イカ: [
    ['イカ刺しをください。', 'ikasashi o kudasai', '請給我花枝生魚片。'],
    ['活イカはありますか？', 'katsu-ika wa arimasu ka', '有活烏賊嗎？'],
  ],
  ほっけ: [
    ['ほっけ焼きをください。', 'hokke-yaki o kudasai', '請給我烤花魚。'],
    ['ほっけは大きいですか？', 'hokke wa ōkii desu ka', '花魚很大條嗎？'],
  ],
  刺身: [
    ['刺身の盛り合わせをください。', 'sashimi no moriawase o kudasai', '請給我綜合生魚片。'],
    ['二人前でお願いします。', 'ninin-mae de onegai shimasu', '兩人份，麻煩了。'],
  ],
  寿司: [
    ['おまかせでお願いします。', 'omakase de onegai shimasu', '請主廚幫我配（無菜單）。'],
    ['わさび抜きでお願いします。', 'wasabi nuki de onegai shimasu', '不要加芥末，麻煩了。'],
  ],
  回転寿司: [
    ['タッチパネルで注文します。', 'tatchi paneru de chūmon shimasu', '用觸控螢幕點餐。'],
    ['お皿の色で値段が違います。', 'o-sara no iro de nedan ga chigaimasu', '盤子顏色不同，價錢不同。'],
  ],
  時価: [
    ['今日はいくらですか？', 'kyō wa ikura desu ka', '今天多少錢？'],
    ['もう少し安いのはありますか？', 'mō sukoshi yasui no wa arimasu ka', '有便宜一點的嗎？'],
  ],

  // --- 北海道名物 ---
  ジンギスカン: [
    ['ジンギスカン二人前お願いします。', 'jingisukan ninin-mae onegai shimasu', '成吉思汗烤肉兩人份，麻煩了。'],
    ['ラム肉ですか？', 'ramu-niku desu ka', '是小羊肉嗎？'],
  ],
  スープカレー: [
    ['チキンのスープカレーをください。', 'chikin no sūpu karē o kudasai', '請給我雞肉湯咖哩。'],
    ['ご飯は普通でお願いします。', 'gohan wa futsū de onegai shimasu', '飯一般份量就好。'],
  ],
  辛さ: [
    ['辛さは何番ですか？', 'karasa wa nan-ban desu ka', '辣度要幾號？'],
    ['辛さは2番でお願いします。', 'karasa wa ni-ban de onegai shimasu', '辣度 2 號，麻煩了。'],
    ['一番辛くないのはどれですか？', 'ichiban karakunai no wa dore desu ka', '最不辣的是哪個？'],
  ],
  ザンギ: [
    ['ザンギを一つください。', 'zangi o hitotsu kudasai', '請給我一份北海道炸雞。'],
    ['ザンギは何個入っていますか？', 'zangi wa nan-ko haitte imasu ka', '炸雞有幾塊？'],
  ],
  豚丼: [
    ['豚丼の大盛りをください。', 'butadon no ōmori o kudasai', '請給我大碗豬肉蓋飯。'],
    ['タレ多めにできますか？', 'tare ōme ni dekimasu ka', '醬汁可以多一點嗎？'],
  ],
  じゃがバター: [
    ['じゃがバターを一つください。', 'jaga batā o hitotsu kudasai', '請給我一份奶油馬鈴薯。'],
    ['塩辛をのせますか？', 'shiokara o nosemasu ka', '要加醃漬花枝嗎？'],
  ],
  石狩鍋: [
    ['石狩鍋は何人前からですか？', 'Ishikari nabe wa nan-nin-mae kara desu ka', '石狩鍋幾人份起點？'],
    ['鍋を二人前お願いします。', 'nabe o ninin-mae onegai shimasu', '火鍋兩人份，麻煩了。'],
  ],
  ちゃんちゃん焼き: [
    ['ちゃんちゃん焼きをください。', 'chanchan-yaki o kudasai', '請給我味噌烤鮭魚。'],
    ['どうやって食べますか？', 'dō yatte tabemasu ka', '要怎麼吃？'],
  ],
  焼きとうもろこし: [
    ['焼きとうもろこしを一本ください。', 'yaki tōmorokoshi o ippon kudasai', '請給我一根烤玉米。'],
    ['醤油味ですか？', 'shōyu aji desu ka', '是醬油口味嗎？'],
  ],
  焼き鳥: [
    ['焼き鳥はタレと塩、どちらにしますか？', 'yakitori wa tare to shio, dochira ni shimasu ka', '烤雞串要醬汁還是鹽味？'],
    ['塩でお願いします。', 'shio de onegai shimasu', '鹽味，麻煩了。'],
  ],
  定食: [
    ['今日の定食は何ですか？', 'kyō no teishoku wa nan desu ka', '今天的套餐是什麼？'],
    ['ご飯のおかわりはできますか？', 'gohan no okawari wa dekimasu ka', '飯可以續嗎？'],
  ],
  おにぎり: [
    ['おにぎりを温めますか？', 'onigiri o atatamemasu ka', '飯糰要加熱嗎？（店員問）'],
    ['鮭のおにぎりはどれですか？', 'sake no onigiri wa dore desu ka', '鮭魚飯糰是哪一個？'],
  ],

  // --- 甜點・乳製品 ---
  ソフトクリーム: [
    ['ソフトクリームを一つください。', 'sofuto kurīmu o hitotsu kudasai', '請給我一支霜淇淋。'],
    ['コーンとカップ、どちらにしますか？', 'kōn to kappu, dochira ni shimasu ka', '要甜筒還是杯裝？（店員問）'],
  ],
  メロン: [
    ['夕張メロンを食べたいです。', 'Yūbari meron o tabetai desu', '我想吃夕張哈密瓜。'],
    ['カットメロンはありますか？', 'katto meron wa arimasu ka', '有切好的哈密瓜嗎？'],
  ],
  牛乳: [
    ['牛乳をください。', 'gyūnyū o kudasai', '請給我牛奶。'],
    ['この牛乳は濃いですね。', 'kono gyūnyū wa koi desu ne', '這個牛奶好濃喔。'],
  ],
  チーズケーキ: [
    ['チーズケーキを一つください。', 'chīzu kēki o hitotsu kudasai', '請給我一塊起司蛋糕。'],
    ['日持ちはどのくらいですか？', 'himochi wa dono kurai desu ka', '可以放多久？'],
  ],
  プリン: [
    ['プリンを二つください。', 'purin o futatsu kudasai', '請給我兩個布丁。'],
    ['スプーンをもらえますか？', 'supūn o moraemasu ka', '可以給我湯匙嗎？'],
  ],
  パフェ: [
    ['パフェのおすすめは何ですか？', 'pafe no osusume wa nan desu ka', '推薦哪一種聖代？'],
    ['シメパフェを食べに行きましょう。', 'shime pafe o tabe ni ikimashō', '我們去吃收尾聖代吧。'],
  ],
  チョコレート: [
    ['お土産のチョコレートはどれが人気ですか？', 'omiyage no chokorēto wa dore ga ninki desu ka', '伴手禮巧克力哪個最受歡迎？'],
    ['試食できますか？', 'shishoku dekimasu ka', '可以試吃嗎？'],
  ],
  ラベンダー: [
    ['ラベンダーのソフトクリームをください。', 'rabendā no sofuto kurīmu o kudasai', '請給我薰衣草霜淇淋。'],
    ['ラベンダーはいつ咲きますか？', 'rabendā wa itsu sakimasu ka', '薰衣草什麼時候開？'],
  ],
  抹茶: [
    ['抹茶ラテをください。', 'maccha rate o kudasai', '請給我抹茶拿鐵。'],
    ['抹茶味はありますか？', 'maccha aji wa arimasu ka', '有抹茶口味嗎？'],
  ],
  いちご: [
    ['いちごのパフェをください。', 'ichigo no pafe o kudasai', '請給我草莓聖代。'],
    ['いちご狩りができますか？', 'ichigo-gari ga dekimasu ka', '可以採草莓嗎？'],
  ],

  // --- 飲料 ---
  生ビール: [
    ['とりあえず生ビール二つ！', 'toriaezu nama bīru futatsu!', '先來兩杯生啤酒！'],
    ['サッポロビールはありますか？', 'Sapporo bīru wa arimasu ka', '有札幌啤酒嗎？'],
  ],
  お冷: [
    ['お冷をください。', 'ohiya o kudasai', '請給我冰開水。'],
    ['お冷はセルフサービスですか？', 'ohiya wa serufu sābisu desu ka', '冰水是自助的嗎？'],
  ],
  水: [
    ['お水をもう一杯ください。', 'o-mizu o mō ippai kudasai', '請再給我一杯水。'],
    ['氷なしでお願いします。', 'kōri nashi de onegai shimasu', '不要加冰，麻煩了。'],
  ],
  お茶: [
    ['温かいお茶をください。', 'atatakai o-cha o kudasai', '請給我熱茶。'],
    ['お茶は無料ですか？', 'o-cha wa muryō desu ka', '茶是免費的嗎？'],
  ],
  ウーロン茶: [
    ['ウーロン茶をください。', 'ūron-cha o kudasai', '請給我烏龍茶。'],
    ['お酒は飲めません。', 'o-sake wa nomemasen', '我不能喝酒。'],
  ],
  コーヒー: [
    ['ホットコーヒーをください。', 'hotto kōhī o kudasai', '請給我熱咖啡。'],
    ['ミルクと砂糖は要りません。', 'miruku to satō wa irimasen', '不用奶精和糖。'],
  ],
  ホット: [
    ['ホットでお願いします。', 'hotto de onegai shimasu', '要熱的，麻煩了。'],
    ['ホットとアイス、どちらにしますか？', 'hotto to aisu, dochira ni shimasu ka', '要熱的還是冰的？（店員問）'],
  ],
  アイス: [
    ['アイスでお願いします。', 'aisu de onegai shimasu', '要冰的，麻煩了。'],
    ['氷少なめにできますか？', 'kōri sukuname ni dekimasu ka', '可以少冰嗎？'],
  ],
  日本酒: [
    ['北海道の日本酒はありますか？', 'Hokkaidō no nihonshu wa arimasu ka', '有北海道產的日本酒嗎？'],
    ['冷やでお願いします。', 'hiya de onegai shimasu', '要冷的，麻煩了。'],
  ],
  ハイボール: [
    ['ハイボールを一つください。', 'haibōru o hitotsu kudasai', '請給我一杯威士忌蘇打。'],
    ['濃いめにできますか？', 'koime ni dekimasu ka', '可以調濃一點嗎？'],
  ],
  サワー: [
    ['レモンサワーをください。', 'remon sawā o kudasai', '請給我檸檬沙瓦。'],
    ['どんなサワーがありますか？', 'donna sawā ga arimasu ka', '有哪些沙瓦？'],
  ],
  ソフトドリンク: [
    ['ソフトドリンクは何がありますか？', 'sofuto dorinku wa nani ga arimasu ka', '有哪些無酒精飲料？'],
    ['ノンアルコールビールはありますか？', 'non-arukōru bīru wa arimasu ka', '有無酒精啤酒嗎？'],
  ],
  オレンジジュース: [
    ['オレンジジュースをください。', 'orenji jūsu o kudasai', '請給我柳橙汁。'],
    ['子ども用のコップをもらえますか？', 'kodomo-yō no koppu o moraemasu ka', '可以給我兒童用的杯子嗎？'],
  ],
  飲み放題: [
    ['飲み放題は何分ですか？', 'nomihōdai wa nan-pun desu ka', '喝到飽是多少分鐘？'],
    ['ラストオーダーは何時ですか？', 'rasuto ōdā wa nan-ji desu ka', '最後點餐是幾點？'],
  ],

  // --- 菜單用語 ---
  円: [
    ['全部でいくらですか？', 'zenbu de ikura desu ka', '全部多少錢？'],
    ['千円です。', 'sen-en desu', '一千日圓。'],
  ],
  税込: [
    ['これは税込ですか？', 'kore wa zeikomi desu ka', '這是含稅價嗎？'],
    ['税込で千百円です。', 'zeikomi de sen-hyaku-en desu', '含稅一千一百日圓。'],
  ],
  税抜: [
    ['この値段は税抜ですか？', 'kono nedan wa zeinuki desu ka', '這個價錢是未稅的嗎？'],
    ['税金は別ですか？', 'zeikin wa betsu desu ka', '稅金另外算嗎？'],
  ],
  並: [
    ['並でお願いします。', 'nami de onegai shimasu', '一般份量就好。'],
    ['並と大盛りは値段が同じですか？', 'nami to ōmori wa nedan ga onaji desu ka', '一般和大碗價錢一樣嗎？'],
  ],
  大盛り: [
    ['大盛りでお願いします。', 'ōmori de onegai shimasu', '要大碗，麻煩了。'],
    ['大盛りは無料ですか？', 'ōmori wa muryō desu ka', '加大是免費的嗎？'],
  ],
  小盛り: [
    ['小盛りにできますか？', 'komori ni dekimasu ka', '可以改小碗嗎？'],
    ['ご飯は少なめでお願いします。', 'gohan wa sukuname de onegai shimasu', '飯少一點，麻煩了。'],
  ],
  単品: [
    ['単品でお願いします。', 'tanpin de onegai shimasu', '我要單點。'],
    ['単品だといくらですか？', 'tanpin da to ikura desu ka', '單點的話多少錢？'],
  ],
  セット: [
    ['セットにしてください。', 'setto ni shite kudasai', '請幫我改成套餐。'],
    ['セットには何が付きますか？', 'setto ni wa nani ga tsukimasu ka', '套餐附什麼？'],
  ],
  おすすめ: [
    ['おすすめは何ですか？', 'osusume wa nan desu ka', '推薦什麼？'],
    ['おすすめをください。', 'osusume o kudasai', '請給我推薦的那個。'],
  ],
  人気: [
    ['一番人気はどれですか？', 'ichiban ninki wa dore desu ka', '最受歡迎的是哪個？'],
    ['人気のものを二つください。', 'ninki no mono o futatsu kudasai', '請給我兩份最受歡迎的。'],
  ],
  限定: [
    ['北海道限定はどれですか？', 'Hokkaidō gentei wa dore desu ka', '北海道限定的是哪個？'],
    ['期間限定ですか？', 'kikan gentei desu ka', '是期間限定嗎？'],
  ],
  売り切れ: [
    ['すみません、売り切れです。', 'sumimasen, urikire desu', '不好意思，賣完了。（店員說）'],
    ['じゃあ、これにします。', 'jā, kore ni shimasu', '那我改點這個。'],
  ],
  食券: [
    ['食券はどこで買いますか？', 'shokken wa doko de kaimasu ka', '餐券在哪裡買？'],
    ['食券機の使い方を教えてください。', 'shokkenki no tsukaikata o oshiete kudasai', '請教我怎麼用餐券機。'],
  ],
  お持ち帰り: [
    ['持ち帰りでお願いします。', 'mochikaeri de onegai shimasu', '我要外帶。'],
    ['店内ですか、お持ち帰りですか？', 'tennai desu ka, o-mochikaeri desu ka', '內用還是外帶？（店員問）'],
  ],
  店内: [
    ['店内で食べます。', 'tennai de tabemasu', '我要內用。'],
    ['席は空いていますか？', 'seki wa aite imasu ka', '有空位嗎？'],
  ],
  お会計: [
    ['お会計お願いします。', 'o-kaikei onegai shimasu', '麻煩結帳。'],
    ['別々に払えますか？', 'betsubetsu ni haraemasu ka', '可以分開付嗎？'],
  ],
  現金のみ: [
    ['カードは使えますか？', 'kādo wa tsukaemasu ka', '可以刷卡嗎？'],
    ['現金のみです。', 'genkin nomi desu', '只收現金。（店員說）'],
    ['近くにATMはありますか？', 'chikaku ni ētīemu wa arimasu ka', '附近有 ATM 嗎？'],
  ],
  お通し: [
    ['お通しは有料ですか？', 'otōshi wa yūryō desu ka', '小菜要收費嗎？'],
    ['お通しは要りません。', 'otōshi wa irimasen', '不需要小菜。'],
  ],

  // --- 口味・過敏 ---
  辛い: [
    ['これは辛いですか？', 'kore wa karai desu ka', '這個辣嗎？'],
    ['辛くしないでください。', 'karaku shinaide kudasai', '請不要做辣。'],
  ],
  甘い: [
    ['これは甘いですか？', 'kore wa amai desu ka', '這個甜嗎？'],
    ['甘さ控えめにできますか？', 'amasa hikaeme ni dekimasu ka', '可以少甜嗎？'],
  ],
  しょっぱい: [
    ['ちょっとしょっぱいです。', 'chotto shoppai desu', '有點鹹。'],
    ['薄味にできますか？', 'usuaji ni dekimasu ka', '可以做淡一點嗎？'],
  ],
  生: [
    ['これは生ですか？', 'kore wa nama desu ka', '這是生的嗎？'],
    ['火を通してもらえますか？', 'hi o tōshite moraemasu ka', '可以幫我煮熟嗎？'],
  ],
  '〜抜き': [
    ['わさび抜きでお願いします。', 'wasabi nuki de onegai shimasu', '不要加芥末，麻煩了。'],
    ['玉ねぎ抜きにできますか？', 'tamanegi nuki ni dekimasu ka', '可以不要加洋蔥嗎？'],
  ],
  卵: [
    ['卵アレルギーがあります。', 'tamago arerugī ga arimasu', '我對蛋過敏。'],
    ['これに卵は入っていますか？', 'kore ni tamago wa haitte imasu ka', '這個有加蛋嗎？'],
  ],
  乳: [
    ['乳製品は入っていますか？', 'nyūseihin wa haitte imasu ka', '有加乳製品嗎？'],
    ['牛乳が飲めません。', 'gyūnyū ga nomemasen', '我不能喝牛奶。'],
  ],
  小麦: [
    ['小麦アレルギーがあります。', 'komugi arerugī ga arimasu', '我對小麥過敏。'],
    ['小麦を使っていますか？', 'komugi o tsukatte imasu ka', '有用到小麥嗎？'],
  ],
  そば: [
    ['そばアレルギーがあります。', 'soba arerugī ga arimasu', '我對蕎麥過敏。'],
    ['そば粉は入っていますか？', 'sobako wa haitte imasu ka', '有加蕎麥粉嗎？'],
  ],
  えび: [
    ['えびアレルギーがあります。', 'ebi arerugī ga arimasu', '我對蝦子過敏。'],
    ['えびを抜いてもらえますか？', 'ebi o nuite moraemasu ka', '可以不要放蝦嗎？'],
  ],
  かに: [
    ['かにアレルギーがあります。', 'kani arerugī ga arimasu', '我對螃蟹過敏。'],
    ['これにかには入っていますか？', 'kore ni kani wa haitte imasu ka', '這個有螃蟹嗎？'],
  ],
  落花生: [
    ['ピーナッツアレルギーがあります。', 'pīnattsu arerugī ga arimasu', '我對花生過敏。'],
    ['ナッツ類は入っていますか？', 'nattsu-rui wa haitte imasu ka', '有加堅果類嗎？'],
  ],
  豚肉: [
    ['豚肉が食べられません。', 'butaniku ga taberaremasen', '我不能吃豬肉。'],
    ['これは何の肉ですか？', 'kore wa nan no niku desu ka', '這是什麼肉？'],
  ],
  牛肉: [
    ['牛肉が食べられません。', 'gyūniku ga taberaremasen', '我不能吃牛肉。'],
    ['牛肉を使っていますか？', 'gyūniku o tsukatte imasu ka', '有用到牛肉嗎？'],
  ],
  鶏肉: [
    ['鶏肉にしてください。', 'toriniku ni shite kudasai', '請幫我換成雞肉。'],
    ['これは鶏肉ですか？', 'kore wa toriniku desu ka', '這是雞肉嗎？'],
  ],
  ベジタリアン: [
    ['ベジタリアンです。', 'bejitarian desu', '我吃素。'],
    ['肉と魚が食べられません。', 'niku to sakana ga taberaremasen', '我不能吃肉和魚。'],
    ['だしに魚は使っていますか？', 'dashi ni sakana wa tsukatte imasu ka', '高湯有用魚嗎？'],
  ],
};
