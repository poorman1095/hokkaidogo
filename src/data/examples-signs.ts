import type { ExampleMap } from './examples';

/** Short, practical sentences for each sign word: [日文, romaji, 中文] */
export const signExamples: ExampleMap = {
  // --- 車站・地鐵 ---
  駅: [
    ['駅はどこですか？', 'eki wa doko desu ka', '車站在哪裡？'],
    ['札幌駅までお願いします。', 'Sapporo-eki made onegai shimasu', '請到札幌車站（搭計程車時）。'],
    ['次の駅で降ります。', 'tsugi no eki de orimasu', '我在下一站下車。'],
  ],
  改札口: [
    ['改札口はどこですか？', 'kaisatsuguchi wa doko desu ka', '驗票口在哪裡？'],
    ['改札口で待っています。', 'kaisatsuguchi de matte imasu', '我在驗票口等你。'],
  ],
  切符売り場: [
    ['切符売り場はどこですか？', 'kippu uriba wa doko desu ka', '售票處在哪裡？'],
    ['小樽までの切符をください。', 'Otaru made no kippu o kudasai', '請給我到小樽的車票。'],
    ['大人2枚お願いします。', 'otona ni-mai onegai shimasu', '兩張成人票，麻煩了。'],
  ],
  精算機: [
    ['精算機はどこですか？', 'seisanki wa doko desu ka', '補票機在哪裡？'],
    ['乗り越しました。', 'norikoshimashita', '我坐過站了（要補票）。'],
  ],
  のりば: [
    ['旭川行きはどののりばですか？', 'Asahikawa-yuki wa dono noriba desu ka', '往旭川的車在哪個乘車處？'],
    ['タクシーのりばはどこですか？', 'takushī noriba wa doko desu ka', '計程車招呼站在哪裡？'],
  ],
  '3番線': [
    ['何番線ですか？', 'nan-bansen desu ka', '在第幾月台？'],
    ['3番線から出ます。', 'san-bansen kara demasu', '從第 3 月台發車。'],
  ],
  札幌行き: [
    ['これは札幌行きですか？', 'kore wa Sapporo-yuki desu ka', '這班是開往札幌的嗎？'],
    ['札幌行きは何時ですか？', 'Sapporo-yuki wa nan-ji desu ka', '往札幌的車幾點？'],
  ],
  地下鉄: [
    ['地下鉄の駅はどこですか？', 'chikatetsu no eki wa doko desu ka', '地鐵站在哪裡？'],
    ['地下鉄で大通まで行きます。', 'chikatetsu de Ōdōri made ikimasu', '我搭地鐵到大通。'],
  ],
  乗り換え: [
    ['どこで乗り換えますか？', 'doko de norikaemasu ka', '要在哪裡轉車？'],
    ['乗り換えは必要ですか？', 'norikae wa hitsuyō desu ka', '需要轉車嗎？'],
  ],
  特急: [
    ['特急券が必要ですか？', 'tokkyūken ga hitsuyō desu ka', '需要特急券嗎？'],
    ['特急で函館まで行きます。', 'tokkyū de Hakodate made ikimasu', '我搭特急到函館。'],
  ],
  快速: [
    ['この快速は小樽に止まりますか？', 'kono kaisoku wa Otaru ni tomarimasu ka', '這班快速車有停小樽嗎？'],
    ['快速エアポートに乗ります。', 'kaisoku eapōto ni norimasu', '我要搭快速機場線。'],
  ],
  普通: [
    ['普通列車は各駅に止まります。', 'futsū ressha wa kakueki ni tomarimasu', '普通車每站都停。'],
    ['この駅は普通しか止まりません。', 'kono eki wa futsū shika tomarimasen', '這站只有普通車停。'],
  ],
  指定席: [
    ['指定席をお願いします。', 'shiteiseki o onegai shimasu', '我要對號座。'],
    ['窓側の席はありますか？', 'madogawa no seki wa arimasu ka', '有靠窗的位子嗎？'],
  ],
  自由席: [
    ['自由席は何号車ですか？', 'jiyūseki wa nan-gōsha desu ka', '自由座在第幾車廂？'],
    ['自由席でいいです。', 'jiyūseki de ii desu', '自由座就可以了。'],
  ],
  発車: [
    ['何時に発車しますか？', 'nan-ji ni hassha shimasu ka', '幾點發車？'],
    ['まもなく発車します。', 'mamonaku hassha shimasu', '列車即將發車（廣播）。'],
  ],
  終電: [
    ['終電は何時ですか？', 'shūden wa nan-ji desu ka', '末班車是幾點？'],
    ['終電に間に合いますか？', 'shūden ni ma ni aimasu ka', '趕得上末班車嗎？'],
  ],
  遅延: [
    ['電車が遅れています。', 'densha ga okurete imasu', '電車誤點了。'],
    ['どのくらい遅れますか？', 'dono kurai okuremasu ka', '大概會延誤多久？'],
  ],
  運休: [
    ['今日は運休ですか？', 'kyō wa unkyū desu ka', '今天停駛嗎？'],
    ['雪で運休になりました。', 'yuki de unkyū ni narimashita', '因為下雪停駛了。'],
    ['ほかに行く方法はありますか？', 'hoka ni iku hōhō wa arimasu ka', '還有其他方法可以去嗎？'],
  ],
  優先席: [
    ['ここは優先席です。', 'koko wa yūsenseki desu', '這裡是博愛座。'],
    ['どうぞ、座ってください。', 'dōzo, suwatte kudasai', '請坐（讓座時說）。'],
  ],
  コインロッカー: [
    ['コインロッカーはどこですか？', 'koin rokkā wa doko desu ka', '投幣置物櫃在哪裡？'],
    ['大きいロッカーはありますか？', 'ōkii rokkā wa arimasu ka', '有大的置物櫃嗎？'],
  ],
  路面電車: [
    ['路面電車の乗り場はどこですか？', 'romen densha no noriba wa doko desu ka', '路面電車在哪裡搭？'],
    ['降りるときに払います。', 'oriru toki ni haraimasu', '下車時付錢。'],
  ],
  バスのりば: [
    ['空港行きのバスのりばはどこですか？', 'kūkō-yuki no basu noriba wa doko desu ka', '往機場的巴士站在哪裡？'],
    ['このバスは富良野に行きますか？', 'kono basu wa Furano ni ikimasu ka', '這班巴士會到富良野嗎？'],
  ],
  整理券: [
    ['整理券を取ってください。', 'seiriken o totte kudasai', '請抽號碼券（上車時）。'],
    ['整理券を取り忘れました。', 'seiriken o toriwasuremashita', '我忘了抽號碼券。'],
  ],
  両替: [
    ['両替できますか？', 'ryōgae dekimasu ka', '可以換零錢嗎？'],
    ['千円札を両替したいです。', 'sen-en satsu o ryōgae shitai desu', '我想把千元鈔換開。'],
  ],
  空港: [
    ['空港までどのくらいかかりますか？', 'kūkō made dono kurai kakarimasu ka', '到機場要多久？'],
    ['新千歳空港までお願いします。', 'Shin-Chitose kūkō made onegai shimasu', '請到新千歲機場。'],
  ],

  // --- 出口・方向 ---
  出口: [
    ['出口はどこですか？', 'deguchi wa doko desu ka', '出口在哪裡？'],
    ['何番出口ですか？', 'nan-ban deguchi desu ka', '是幾號出口？'],
  ],
  入口: [
    ['入口はどこですか？', 'iriguchi wa doko desu ka', '入口在哪裡？'],
    ['入口はあちらです。', 'iriguchi wa achira desu', '入口在那邊。'],
  ],
  北口: [
    ['北口で会いましょう。', 'kitaguchi de aimashō', '我們在北口見。'],
    ['北口はどちらですか？', 'kitaguchi wa dochira desu ka', '北口往哪邊？'],
  ],
  南口: [
    ['南口から出てください。', 'minamiguchi kara dete kudasai', '請從南口出去。'],
    ['ホテルは南口の近くです。', 'hoteru wa minamiguchi no chikaku desu', '飯店在南口附近。'],
  ],
  東口: [
    ['東口はどこですか？', 'higashiguchi wa doko desu ka', '東口在哪裡？'],
    ['東口の改札を出ます。', 'higashiguchi no kaisatsu o demasu', '從東口的驗票口出去。'],
  ],
  西口: [
    ['西口のバス停はどこですか？', 'nishiguchi no basutei wa doko desu ka', '西口的公車站在哪裡？'],
    ['西口で待っています。', 'nishiguchi de matte imasu', '我在西口等。'],
  ],
  大通方面: [
    ['大通方面はどちらですか？', 'Ōdōri hōmen wa dochira desu ka', '往大通是哪個方向？'],
    ['この電車は大通方面ですか？', 'kono densha wa Ōdōri hōmen desu ka', '這班車往大通方向嗎？'],
  ],
  階段: [
    ['階段はどこですか？', 'kaidan wa doko desu ka', '樓梯在哪裡？'],
    ['階段に気をつけてください。', 'kaidan ni ki o tsukete kudasai', '走樓梯請小心。'],
  ],
  エレベーター: [
    ['エレベーターはありますか？', 'erebētā wa arimasu ka', '有電梯嗎？'],
    ['荷物が重いので、エレベーターを使います。', 'nimotsu ga omoi node, erebētā o tsukaimasu', '行李很重，我搭電梯。'],
  ],
  エスカレーター: [
    ['エスカレーターはどこですか？', 'esukarētā wa doko desu ka', '手扶梯在哪裡？'],
    ['エスカレーターは左側に立ちます。', 'esukarētā wa hidarigawa ni tachimasu', '搭手扶梯站左邊（北海道習慣）。'],
  ],
  地下街: [
    ['地下街を通って行けますか？', 'chikagai o tōtte ikemasu ka', '可以走地下街過去嗎？'],
    ['地下街は暖かいです。', 'chikagai wa atatakai desu', '地下街很暖和。'],
  ],
  案内所: [
    ['案内所はどこですか？', 'annaijo wa doko desu ka', '服務台在哪裡？'],
    ['地図をもらえますか？', 'chizu o moraemasu ka', '可以給我一張地圖嗎？'],
  ],
  非常口: [
    ['非常口はどこですか？', 'hijōguchi wa doko desu ka', '緊急出口在哪裡？'],
    ['非常口を確認しました。', 'hijōguchi o kakunin shimashita', '我確認過緊急出口了。'],
  ],
  押す: [
    ['ドアを押してください。', 'doa o oshite kudasai', '請推門。'],
    ['このボタンを押しますか？', 'kono botan o oshimasu ka', '要按這個按鈕嗎？'],
  ],
  引く: [
    ['ドアを引いてください。', 'doa o hiite kudasai', '請拉門。'],
    ['押すんですか、引くんですか？', 'osu n desu ka, hiku n desu ka', '是推還是拉？'],
  ],
  営業中: [
    ['今、営業中ですか？', 'ima, eigyōchū desu ka', '現在有營業嗎？'],
    ['何時まで営業していますか？', 'nan-ji made eigyō shite imasu ka', '營業到幾點？'],
  ],
  準備中: [
    ['何時に開きますか？', 'nan-ji ni akimasu ka', '幾點開門？'],
    ['準備中なので、あとで来ます。', 'junbichū na node, ato de kimasu', '還在準備中，我等等再來。'],
  ],
  定休日: [
    ['定休日はいつですか？', 'teikyūbi wa itsu desu ka', '公休日是哪天？'],
    ['今日は定休日です。', 'kyō wa teikyūbi desu', '今天公休。'],
  ],

  // --- 廁所・設施 ---
  お手洗い: [
    ['お手洗いはどこですか？', 'otearai wa doko desu ka', '洗手間在哪裡？'],
    ['お手洗いを借りてもいいですか？', 'otearai o karite mo ii desu ka', '可以借用洗手間嗎？'],
  ],
  トイレ: [
    ['トイレはどこですか？', 'toire wa doko desu ka', '廁所在哪裡？'],
    ['トイレはありますか？', 'toire wa arimasu ka', '有廁所嗎？'],
  ],
  男: [
    ['男性用はどちらですか？', 'dansei-yō wa dochira desu ka', '男生用的是哪邊？'],
    ['男は左です。', 'otoko wa hidari desu', '男生在左邊。'],
  ],
  女: [
    ['女性用はどちらですか？', 'josei-yō wa dochira desu ka', '女生用的是哪邊？'],
    ['女は右です。', 'onna wa migi desu', '女生在右邊。'],
  ],
  男湯: [
    ['男湯はどちらですか？', 'otokoyu wa dochira desu ka', '男湯在哪邊？'],
    ['男湯と女湯は入れ替わりますか？', 'otokoyu to onnayu wa irekawarimasu ka', '男女湯會交換嗎？'],
  ],
  女湯: [
    ['女湯はこちらです。', 'onnayu wa kochira desu', '女湯在這邊。'],
    ['女湯は何時までですか？', 'onnayu wa nan-ji made desu ka', '女湯開到幾點？'],
  ],
  温泉: [
    ['温泉は何時まで入れますか？', 'onsen wa nan-ji made hairemasu ka', '溫泉可以泡到幾點？'],
    ['タオルはありますか？', 'taoru wa arimasu ka', '有毛巾嗎？'],
    ['タトゥーがあっても入れますか？', 'tatū ga atte mo hairemasu ka', '有刺青也可以泡嗎？'],
  ],
  貸切: [
    ['貸切風呂はありますか？', 'kashikiri buro wa arimasu ka', '有私人湯屋嗎？'],
    ['貸切は予約が必要ですか？', 'kashikiri wa yoyaku ga hitsuyō desu ka', '包場需要預約嗎？'],
  ],
  多目的トイレ: [
    ['多目的トイレはどこですか？', 'tamokuteki toire wa doko desu ka', '無障礙廁所在哪裡？'],
    ['おむつを替える場所はありますか？', 'omutsu o kaeru basho wa arimasu ka', '有換尿布的地方嗎？'],
  ],
  喫煙所: [
    ['喫煙所はどこですか？', 'kitsuenjo wa doko desu ka', '吸菸區在哪裡？'],
    ['ここでタバコを吸ってもいいですか？', 'koko de tabako o sutte mo ii desu ka', '這裡可以抽菸嗎？'],
  ],
  禁煙: [
    ['ここは禁煙です。', 'koko wa kin-en desu', '這裡禁菸。'],
    ['禁煙席をお願いします。', 'kin-enseki o onegai shimasu', '麻煩給我禁菸座位。'],
  ],
  受付: [
    ['受付はどこですか？', 'uketsuke wa doko desu ka', '櫃台在哪裡？'],
    ['予約した〇〇です。', 'yoyaku shita 〇〇 desu', '我是有預約的〇〇（說自己的姓）。'],
  ],
  無料: [
    ['これは無料ですか？', 'kore wa muryō desu ka', '這個是免費的嗎？'],
    ['Wi-Fiは無料ですか？', 'waifai wa muryō desu ka', 'Wi-Fi 是免費的嗎？'],
  ],
  有料: [
    ['これは有料ですか？', 'kore wa yūryō desu ka', '這個要付錢嗎？'],
    ['いくらですか？', 'ikura desu ka', '多少錢？'],
  ],
  免税: [
    ['免税できますか？', 'menzei dekimasu ka', '可以免稅嗎？'],
    ['パスポートはこちらです。', 'pasupōto wa kochira desu', '這是我的護照。'],
  ],
  薬局: [
    ['近くに薬局はありますか？', 'chikaku ni yakkyoku wa arimasu ka', '附近有藥局嗎？'],
    ['風邪薬はありますか？', 'kazegusuri wa arimasu ka', '有感冒藥嗎？'],
    ['頭が痛いです。', 'atama ga itai desu', '我頭痛。'],
  ],
  病院: [
    ['病院に行きたいです。', 'byōin ni ikitai desu', '我想去醫院。'],
    ['救急車を呼んでください。', 'kyūkyūsha o yonde kudasai', '請叫救護車。'],
  ],
  交番: [
    ['交番はどこですか？', 'kōban wa doko desu ka', '派出所在哪裡？'],
    ['財布をなくしました。', 'saifu o nakushimashita', '我的錢包不見了。'],
  ],

  // --- 道路・開車 ---
  止まれ: [
    ['ここで一度止まってください。', 'koko de ichido tomatte kudasai', '請在這裡先停一下。'],
    ['止まれの標識は赤い三角です。', 'tomare no hyōshiki wa akai sankaku desu', '「停」的標誌是紅色三角形。'],
  ],
  徐行: [
    ['ここは徐行してください。', 'koko wa jokō shite kudasai', '這裡請慢行。'],
    ['ゆっくり走ります。', 'yukkuri hashirimasu', '我會開慢一點。'],
  ],
  一方通行: [
    ['この道は一方通行です。', 'kono michi wa ippō tsūkō desu', '這條路是單行道。'],
    ['反対からは入れません。', 'hantai kara wa hairemasen', '反方向不能進。'],
  ],
  通行止め: [
    ['この先は通行止めです。', 'kono saki wa tsūkōdome desu', '前面禁止通行。'],
    ['ほかの道はありますか？', 'hoka no michi wa arimasu ka', '有其他路可以走嗎？'],
  ],
  冬期閉鎖: [
    ['この道は冬期閉鎖ですか？', 'kono michi wa tōki heisa desu ka', '這條路冬天封閉嗎？'],
    ['いつから通れますか？', 'itsu kara tōremasu ka', '什麼時候可以通行？'],
  ],
  凍結注意: [
    ['道が凍っています。', 'michi ga kōtte imasu', '路面結冰了。'],
    ['スタッドレスタイヤですか？', 'sutaddoresu taiya desu ka', '是雪地胎嗎？'],
  ],
  シカ注意: [
    ['シカが出ます。気をつけてください。', 'shika ga demasu. ki o tsukete kudasai', '會有鹿出沒，請小心。'],
    ['夜はゆっくり運転します。', 'yoru wa yukkuri unten shimasu', '晚上我會開慢一點。'],
  ],
  駐車場: [
    ['駐車場はありますか？', 'chūshajō wa arimasu ka', '有停車場嗎？'],
    ['駐車場は無料ですか？', 'chūshajō wa muryō desu ka', '停車場免費嗎？'],
  ],
  満車: [
    ['満車です。', 'mansha desu', '停車場滿了。'],
    ['近くにほかの駐車場はありますか？', 'chikaku ni hoka no chūshajō wa arimasu ka', '附近有別的停車場嗎？'],
  ],
  空車: [
    ['空車のタクシーを止めます。', 'kūsha no takushī o tomemasu', '我攔一台空車的計程車。'],
    ['駐車場は空車です。', 'chūshajō wa kūsha desu', '停車場有空位。'],
  ],
  横断歩道: [
    ['横断歩道を渡ってください。', 'ōdan hodō o watatte kudasai', '請走斑馬線過馬路。'],
    ['信号が青になったら渡ります。', 'shingō ga ao ni nattara watarimasu', '綠燈了再過。'],
  ],
  道の駅: [
    ['近くに道の駅はありますか？', 'chikaku ni michi no eki wa arimasu ka', '附近有公路休息站嗎？'],
    ['道の駅で休憩しましょう。', 'michi no eki de kyūkei shimashō', '我們在休息站休息一下吧。'],
  ],
  ガソリンスタンド: [
    ['近くにガソリンスタンドはありますか？', 'chikaku ni gasorin sutando wa arimasu ka', '附近有加油站嗎？'],
    ['レギュラー満タンでお願いします。', 'regyurā mantan de onegai shimasu', '一般汽油加滿，麻煩了。'],
  ],
  レギュラー: [
    ['レギュラーでいいですか？', 'regyurā de ii desu ka', '加一般汽油可以嗎？'],
    ['満タンでお願いします。', 'mantan de onegai shimasu', '請加滿。'],
  ],

  // --- 警告・禁止 ---
  危険: [
    ['危ない！', 'abunai!', '危險！小心！'],
    ['ここは危険です。入らないでください。', 'koko wa kiken desu. hairanaide kudasai', '這裡很危險，請勿進入。'],
  ],
  注意: [
    ['気をつけてください。', 'ki o tsukete kudasai', '請小心。'],
    ['注意してください。', 'chūi shite kudasai', '請注意。'],
  ],
  立入禁止: [
    ['ここは立入禁止です。', 'koko wa tachiiri kinshi desu', '這裡禁止進入。'],
    ['入ってもいいですか？', 'haitte mo ii desu ka', '可以進去嗎？'],
  ],
  撮影禁止: [
    ['写真を撮ってもいいですか？', 'shashin o totte mo ii desu ka', '可以拍照嗎？'],
    ['ここは撮影禁止です。', 'koko wa satsuei kinshi desu', '這裡禁止拍照。'],
  ],
  落雪注意: [
    ['屋根から雪が落ちます。', 'yane kara yuki ga ochimasu', '屋頂的雪會掉下來。'],
    ['軒下を歩かないでください。', 'nokishita o arukanaide kudasai', '請不要走在屋簷下。'],
  ],
  足元注意: [
    ['足元に気をつけてください。', 'ashimoto ni ki o tsukete kudasai', '請小心腳步。'],
    ['段差があります。', 'dansa ga arimasu', '有高低差。'],
  ],
  滑りやすい: [
    ['道が滑りやすいです。', 'michi ga suberiyasui desu', '路很滑。'],
    ['ゆっくり歩いてください。', 'yukkuri aruite kudasai', '請慢慢走。'],
  ],
  故障中: [
    ['この機械は故障中です。', 'kono kikai wa koshōchū desu', '這台機器故障了。'],
    ['動きません。', 'ugokimasen', '它不會動。'],
  ],
  使用中: [
    ['トイレは使用中です。', 'toire wa shiyōchū desu', '廁所有人。'],
    ['使っていますか？', 'tsukatte imasu ka', '有人在用嗎？'],
  ],
  空き: [
    ['この席は空いていますか？', 'kono seki wa aite imasu ka', '這個位子有人坐嗎？'],
    ['今日、部屋は空いていますか？', 'kyō, heya wa aite imasu ka', '今天有空房嗎？'],
  ],
  触らないで: [
    ['触らないでください。', 'sawaranaide kudasai', '請不要摸。'],
    ['触ってもいいですか？', 'sawatte mo ii desu ka', '可以摸嗎？'],
  ],
  ペット禁止: [
    ['ペットは入れません。', 'petto wa hairemasen', '寵物不能進入。'],
    ['犬と一緒に入れますか？', 'inu to issho ni hairemasu ka', '可以帶狗一起進去嗎？'],
  ],

  // --- 主要車站 ---
  札幌駅: [
    ['札幌駅まで行きたいです。', 'Sapporo-eki made ikitai desu', '我想去札幌站。'],
    ['JRの札幌駅はどちらですか？', 'jei-āru no Sapporo-eki wa dochira desu ka', 'JR 札幌站往哪邊？'],
  ],
  大通駅: [
    ['大通駅で東西線に乗り換えます。', 'Ōdōri-eki de Tōzai-sen ni norikaemasu', '在大通站轉東西線。'],
    ['大通公園は何番出口ですか？', 'Ōdōri kōen wa nan-ban deguchi desu ka', '大通公園是幾號出口？'],
  ],
  すすきの駅: [
    ['すすきの駅で降ります。', 'Susukino-eki de orimasu', '我在薄野站下車。'],
    ['すすきのまで何駅ですか？', 'Susukino made nan-eki desu ka', '到薄野要坐幾站？'],
  ],
  中島公園駅: [
    ['中島公園駅の近くのホテルです。', 'Nakajima-kōen-eki no chikaku no hoteru desu', '飯店在中島公園站附近。'],
    ['中島公園は次ですか？', 'Nakajima-kōen wa tsugi desu ka', '下一站是中島公園嗎？'],
  ],
  円山公園駅: [
    ['北海道神宮へはどう行きますか？', 'Hokkaidō jingū e wa dō ikimasu ka', '北海道神宮怎麼去？'],
    ['円山公園駅から歩けますか？', 'Maruyama-kōen-eki kara arukemasu ka', '從圓山公園站走得到嗎？'],
  ],
  新さっぽろ駅: [
    ['新さっぽろ駅でJRに乗り換えます。', 'Shin-Sapporo-eki de jei-āru ni norikaemasu', '在新札幌站轉 JR。'],
    ['これは新さっぽろ行きですか？', 'kore wa Shin-Sapporo-yuki desu ka', '這班是開往新札幌的嗎？'],
  ],
  福住駅: [
    ['札幌ドームへは福住駅が近いですか？', 'Sapporo dōmu e wa Fukuzumi-eki ga chikai desu ka', '去札幌巨蛋是福住站比較近嗎？'],
    ['福住駅から歩いて何分ですか？', 'Fukuzumi-eki kara aruite nan-pun desu ka', '從福住站走路要幾分鐘？'],
  ],
  西4丁目: [
    ['市電の西4丁目はどこですか？', 'shiden no Nishi-yon-chōme wa doko desu ka', '市電的西 4 丁目站在哪裡？'],
    ['市電は一回いくらですか？', 'shiden wa ikkai ikura desu ka', '市電搭一次多少錢？'],
  ],
  ロープウェイ入口: [
    ['ロープウェイ入口で降ります。', 'rōpuwei iriguchi de orimasu', '我在纜車入口站下車。'],
    ['シャトルバスはどこから出ますか？', 'shatoru basu wa doko kara demasu ka', '接駁車從哪裡出發？'],
  ],
  新千歳空港駅: [
    ['札幌までの切符をください。', 'Sapporo made no kippu o kudasai', '請給我到札幌的車票。'],
    ['快速エアポートは何番線ですか？', 'kaisoku eapōto wa nan-bansen desu ka', '快速機場線在第幾月台？'],
  ],
  南千歳駅: [
    ['南千歳で乗り換えますか？', 'Minami-Chitose de norikaemasu ka', '要在南千歲轉車嗎？'],
    ['帯広行きの特急は何番線ですか？', 'Obihiro-yuki no tokkyū wa nan-bansen desu ka', '往帶廣的特急在第幾月台？'],
  ],
  小樽駅: [
    ['小樽運河まで歩けますか？', 'Otaru unga made arukemasu ka', '走得到小樽運河嗎？'],
    ['札幌まで何分かかりますか？', 'Sapporo made nan-pun kakarimasu ka', '到札幌要幾分鐘？'],
  ],
  南小樽駅: [
    ['オルゴール堂は南小樽駅が近いですか？', 'orugōru-dō wa Minami-Otaru-eki ga chikai desu ka', '音樂盒堂是南小樽站比較近嗎？'],
    ['南小樽で降ります。', 'Minami-Otaru de orimasu', '我在南小樽下車。'],
  ],
  小樽築港駅: [
    ['小樽築港駅は次ですか？', 'Otaru-chikkō-eki wa tsugi desu ka', '下一站是小樽築港嗎？'],
    ['ショッピングモールはどこですか？', 'shoppingu mōru wa doko desu ka', '購物中心在哪裡？'],
  ],
  函館駅: [
    ['函館朝市はどちらですか？', 'Hakodate asaichi wa dochira desu ka', '函館朝市往哪邊？'],
    ['函館駅から市電に乗ります。', 'Hakodate-eki kara shiden ni norimasu', '我從函館站搭市電。'],
  ],
  新函館北斗駅: [
    ['函館駅へ行く電車はどれですか？', 'Hakodate-eki e iku densha wa dore desu ka', '往函館站的電車是哪一班？'],
    ['新幹線の改札はどこですか？', 'shinkansen no kaisatsu wa doko desu ka', '新幹線的驗票口在哪裡？'],
  ],
  五稜郭公園前: [
    ['五稜郭タワーはどちらですか？', 'Goryōkaku tawā wa dochira desu ka', '五稜郭塔往哪邊？'],
    ['五稜郭公園前で降ります。', 'Goryōkaku-kōen-mae de orimasu', '我在五稜郭公園前下車。'],
  ],
  十字街: [
    ['函館山ロープウェイはどちらですか？', 'Hakodateyama rōpuwei wa dochira desu ka', '函館山纜車往哪邊？'],
    ['十字街で降ります。', 'Jūjigai de orimasu', '我在十字街下車。'],
  ],
  湯の川温泉: [
    ['湯の川温泉まで何分ですか？', 'Yunokawa onsen made nan-pun desu ka', '到湯之川溫泉要幾分鐘？'],
    ['終点まで乗ります。', 'shūten made norimasu', '我坐到終點站。'],
  ],
  旭川駅: [
    ['旭山動物園行きのバスは何番乗り場ですか？', 'Asahiyama dōbutsuen-yuki no basu wa nan-ban noriba desu ka', '往旭山動物園的巴士在幾號乘車處？'],
    ['富良野線は何番線ですか？', 'Furano-sen wa nan-bansen desu ka', '富良野線在第幾月台？'],
  ],
  美瑛駅: [
    ['自転車を借りたいです。', 'jitensha o karitai desu', '我想租腳踏車。'],
    ['青い池行きのバスはありますか？', 'Aoi-ike-yuki no basu wa arimasu ka', '有往青池的巴士嗎？'],
  ],
  富良野駅: [
    ['ファーム富田へはどう行きますか？', 'Fāmu Tomita e wa dō ikimasu ka', '富田農場怎麼去？'],
    ['富良野駅の近くでレンタカーを借ります。', 'Furano-eki no chikaku de rentakā o karimasu', '我在富良野站附近租車。'],
  ],
  ラベンダー畑駅: [
    ['ラベンダー畑駅に止まりますか？', 'Rabendā-batake-eki ni tomarimasu ka', '會停薰衣草田站嗎？'],
    ['この駅はいつまで開いていますか？', 'kono eki wa itsu made aite imasu ka', '這個站開放到什麼時候？'],
  ],
  倶知安駅: [
    ['ニセコ行きのバスはどこですか？', 'Niseko-yuki no basu wa doko desu ka', '往二世古的巴士在哪裡？'],
    ['倶知安で降ります。', 'Kutchan de orimasu', '我在俱知安下車。'],
  ],
  余市駅: [
    ['蒸溜所は駅から近いですか？', 'jōryūsho wa eki kara chikai desu ka', '蒸餾所離車站近嗎？'],
    ['小樽行きは何時ですか？', 'Otaru-yuki wa nan-ji desu ka', '往小樽的車幾點？'],
  ],
  登別駅: [
    ['登別温泉行きのバスはどこですか？', 'Noboribetsu onsen-yuki no basu wa doko desu ka', '往登別溫泉的巴士在哪裡？'],
    ['登別温泉まで何分ですか？', 'Noboribetsu onsen made nan-pun desu ka', '到登別溫泉要幾分鐘？'],
  ],
  洞爺駅: [
    ['洞爺湖温泉行きのバスはどこですか？', 'Tōyako onsen-yuki no basu wa doko desu ka', '往洞爺湖溫泉的巴士在哪裡？'],
    ['次のバスは何時ですか？', 'tsugi no basu wa nan-ji desu ka', '下一班巴士幾點？'],
  ],
  帯広駅: [
    ['帯広駅の近くに豚丼のお店はありますか？', 'Obihiro-eki no chikaku ni butadon no o-mise wa arimasu ka', '帶廣站附近有豬肉蓋飯店嗎？'],
    ['札幌行きの特急は何時ですか？', 'Sapporo-yuki no tokkyū wa nan-ji desu ka', '往札幌的特急幾點？'],
  ],
  釧路駅: [
    ['和商市場はどちらですか？', 'Washō ichiba wa dochira desu ka', '和商市場往哪邊？'],
    ['釧路湿原行きの電車はどれですか？', 'Kushiro shitsugen-yuki no densha wa dore desu ka', '往釧路濕原的電車是哪一班？'],
  ],
  網走駅: [
    ['流氷船乗り場までバスで行けますか？', 'ryūhyōsen noriba made basu de ikemasu ka', '可以搭巴士到破冰船碼頭嗎？'],
    ['網走駅から空港行きのバスはありますか？', 'Abashiri-eki kara kūkō-yuki no basu wa arimasu ka', '網走站有往機場的巴士嗎？'],
  ],
  知床斜里駅: [
    ['ウトロ行きのバスはどこですか？', 'Utoro-yuki no basu wa doko desu ka', '往宇登呂的巴士在哪裡？'],
    ['知床まで何時間かかりますか？', 'Shiretoko made nan-jikan kakarimasu ka', '到知床要幾個小時？'],
  ],
  稚内駅: [
    ['宗谷岬行きのバスはありますか？', 'Sōya misaki-yuki no basu wa arimasu ka', '有往宗谷岬的巴士嗎？'],
    ['最北端の駅で写真を撮りたいです。', 'saihokutan no eki de shashin o toritai desu', '我想在最北端的車站拍照。'],
  ],

  // --- 北海道地名 ---
  札幌: [
    ['札幌まで行きたいです。', 'Sapporo made ikitai desu', '我想去札幌。'],
    ['札幌は初めてです。', 'Sapporo wa hajimete desu', '我第一次來札幌。'],
  ],
  新千歳空港: [
    ['新千歳空港まで何分ですか？', 'Shin-Chitose kūkō made nan-pun desu ka', '到新千歲機場要幾分鐘？'],
    ['空港行きの電車はどれですか？', 'kūkō-yuki no densha wa dore desu ka', '往機場的電車是哪一班？'],
  ],
  大通: [
    ['大通公園はどちらですか？', 'Ōdōri kōen wa dochira desu ka', '大通公園往哪邊？'],
    ['大通駅で降ります。', 'Ōdōri-eki de orimasu', '我在大通站下車。'],
  ],
  すすきの: [
    ['すすきのでラーメンを食べたいです。', 'Susukino de rāmen o tabetai desu', '我想在薄野吃拉麵。'],
    ['すすきの駅はどこですか？', 'Susukino-eki wa doko desu ka', '薄野站在哪裡？'],
  ],
  小樽: [
    ['小樽運河に行きたいです。', 'Otaru unga ni ikitai desu', '我想去小樽運河。'],
    ['小樽まで片道いくらですか？', 'Otaru made katamichi ikura desu ka', '到小樽單程多少錢？'],
  ],
  函館: [
    ['函館山の夜景を見たいです。', 'Hakodateyama no yakei o mitai desu', '我想看函館山夜景。'],
    ['朝市はどこですか？', 'asaichi wa doko desu ka', '朝市在哪裡？'],
  ],
  旭川: [
    ['旭山動物園へのバスはどれですか？', 'Asahiyama dōbutsuen e no basu wa dore desu ka', '往旭山動物園的巴士是哪一班？'],
    ['旭川で醤油ラーメンを食べます。', 'Asahikawa de shōyu rāmen o tabemasu', '我在旭川吃醬油拉麵。'],
  ],
  富良野: [
    ['ラベンダー畑はどこですか？', 'rabendā batake wa doko desu ka', '薰衣草田在哪裡？'],
    ['富良野までバスで行けますか？', 'Furano made basu de ikemasu ka', '可以搭巴士到富良野嗎？'],
  ],
  美瑛: [
    ['青い池に行きたいです。', 'Aoi-ike ni ikitai desu', '我想去青池。'],
    ['美瑛で自転車を借りられますか？', 'Biei de jitensha o kariraremasu ka', '在美瑛可以租腳踏車嗎？'],
  ],
  登別: [
    ['地獄谷はどちらですか？', 'Jigokudani wa dochira desu ka', '地獄谷往哪邊？'],
    ['登別温泉に泊まります。', 'Noboribetsu onsen ni tomarimasu', '我住登別溫泉。'],
  ],
  洞爺湖: [
    ['洞爺湖の花火は何時からですか？', 'Tōyako no hanabi wa nan-ji kara desu ka', '洞爺湖的煙火幾點開始？'],
    ['遊覧船に乗りたいです。', 'yūransen ni noritai desu', '我想搭遊覽船。'],
  ],
  定山渓: [
    ['定山渓行きのバスはどこですか？', 'Jōzankei-yuki no basu wa doko desu ka', '往定山溪的巴士在哪裡？'],
    ['日帰り温泉はありますか？', 'higaeri onsen wa arimasu ka', '有不住宿的溫泉嗎？'],
  ],
  ニセコ: [
    ['ニセコでスキーをします。', 'Niseko de sukī o shimasu', '我要去二世古滑雪。'],
    ['リフト券はどこで買えますか？', 'rifuto-ken wa doko de kaemasu ka', '纜車票在哪裡買？'],
  ],
  帯広: [
    ['帯広で豚丼を食べたいです。', 'Obihiro de butadon o tabetai desu', '我想在帶廣吃豬肉蓋飯。'],
    ['帯広駅の近くです。', 'Obihiro-eki no chikaku desu', '在帶廣車站附近。'],
  ],
  釧路: [
    ['釧路湿原に行きたいです。', 'Kushiro shitsugen ni ikitai desu', '我想去釧路濕原。'],
    ['タンチョウが見られますか？', 'tanchō ga miraremasu ka', '看得到丹頂鶴嗎？'],
  ],
  網走: [
    ['流氷はいつ見られますか？', 'ryūhyō wa itsu miraremasu ka', '流冰什麼時候看得到？'],
    ['砕氷船に乗りたいです。', 'saihyōsen ni noritai desu', '我想搭破冰船。'],
  ],
  知床: [
    ['知床五湖に行きたいです。', 'Shiretoko goko ni ikitai desu', '我想去知床五湖。'],
    ['クマが出ますか？', 'kuma ga demasu ka', '會有熊出沒嗎？'],
  ],
  稚内: [
    ['宗谷岬に行きたいです。', 'Sōya misaki ni ikitai desu', '我想去宗谷岬。'],
    ['日本の最北端です。', 'Nihon no saihokutan desu', '這裡是日本最北端。'],
  ],
  余市: [
    ['ウイスキーの蒸溜所に行きたいです。', 'uisukī no jōryūsho ni ikitai desu', '我想去威士忌蒸餾所。'],
    ['試飲できますか？', 'shiin dekimasu ka', '可以試喝嗎？'],
  ],
};
