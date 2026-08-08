export type RecipeCategory = "主菜" | "副菜" | "汁物";
export type Genre = "がっつり" | "さっぱり" | "ささっと" | "じっくり" | "こどもといっしょ" | "大人だけ";

export interface Recipe {
  id: number;
  name: string;
  category: RecipeCategory;
  genres: Genre[];
  isRiceDish?: boolean;
  description: string;
}

export const recipes: Recipe[] = [
  // =====================
  // 主菜 ― 肉メイン
  // =====================
  { id: 1, name: "豚の生姜焼き", category: "主菜", genres: ["がっつり", "ささっと", "こどもといっしょ"], description: "薄切り豚肉を生姜ダレで香ばしく焼いた定番おかず。" },
  { id: 2, name: "鶏の照り焼き", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "甘辛いタレを絡めたジューシーな鶏の照り焼き。" },
  { id: 3, name: "肉じゃが", category: "主菜", genres: ["じっくり", "こどもといっしょ"], description: "ほくほくのじゃがいもに甘辛い煮汁がしみた家庭の味。" },
  { id: 4, name: "麻婆豆腐", category: "主菜", genres: ["がっつり", "ささっと", "大人だけ"], description: "ピリ辛の本格麻婆豆腐。ご飯との相性抜群。" },
  { id: 5, name: "チキン南蛮", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "甘酢ダレとタルタルソースが絶品の宮崎名物。" },
  { id: 6, name: "豚キムチ炒め", category: "主菜", genres: ["がっつり", "ささっと", "大人だけ"], description: "キムチの旨みと豚肉のコクが合わさったスタミナ料理。" },
  { id: 7, name: "回鍋肉", category: "主菜", genres: ["がっつり", "ささっと"], description: "野菜たっぷりの中華風味噌炒め。" },
  { id: 8, name: "鶏の唐揚げ", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "外はカリッと中はジューシーなみんな大好き唐揚げ。" },
  { id: 9, name: "牛すき焼き風煮", category: "主菜", genres: ["じっくり", "がっつり"], description: "甘辛い割り下で煮込んだすき焼き風のおかず。" },
  { id: 10, name: "豚の角煮", category: "主菜", genres: ["じっくり", "がっつり"], description: "とろとろに煮込んだ豚バラの贅沢な一品。" },
  { id: 11, name: "親子丼", category: "主菜", genres: ["ささっと", "こどもといっしょ", "がっつり"], isRiceDish: true, description: "ふわとろ卵と鶏肉の王道丼もの。" },
  { id: 12, name: "青椒肉絲", category: "主菜", genres: ["ささっと", "がっつり"], description: "シャキシャキ野菜と牛肉の中華炒め。" },
  { id: 13, name: "手羽元の甘辛煮", category: "主菜", genres: ["じっくり", "こどもといっしょ"], description: "お酢でさっぱり、骨からホロリと外れる柔らかさ。" },
  { id: 14, name: "豚肉となすの味噌炒め", category: "主菜", genres: ["ささっと", "がっつり"], description: "味噌のコクとなすの相性が抜群のご飯のお供。" },
  { id: 15, name: "鶏つくね", category: "主菜", genres: ["こどもといっしょ", "がっつり"], description: "甘辛ダレが絡んだふんわりつくね。" },

  // =====================
  // 主菜 ― 魚メイン
  // =====================
  { id: 16, name: "サバの味噌煮", category: "主菜", genres: ["じっくり", "さっぱり"], description: "味噌の風味がしみ込んだ、ご飯が進む魚料理。" },
  { id: 17, name: "鮭のムニエル", category: "主菜", genres: ["ささっと", "さっぱり"], description: "バターの香りが食欲をそそる洋風魚料理。" },
  { id: 18, name: "ぶり大根", category: "主菜", genres: ["じっくり", "大人だけ"], description: "ぶりの旨みが大根にしみ込んだ冬の定番煮物。" },
  { id: 19, name: "鮭の塩焼き", category: "主菜", genres: ["ささっと", "さっぱり", "こどもといっしょ"], description: "シンプルに塩で焼いた鮭。朝食にもぴったり。" },
  { id: 20, name: "アジの南蛮漬け", category: "主菜", genres: ["さっぱり", "大人だけ"], description: "カリッと揚げたアジを南蛮酢に漬けたさっぱり料理。" },
  { id: 21, name: "カレイの煮付け", category: "主菜", genres: ["じっくり", "さっぱり"], description: "甘辛い煮汁がしみた上品な煮魚。" },
  { id: 22, name: "サンマの塩焼き", category: "主菜", genres: ["ささっと", "さっぱり"], description: "秋の味覚の代表格。大根おろしと一緒に。" },
  { id: 23, name: "タラのホイル焼き", category: "主菜", genres: ["ささっと", "さっぱり"], description: "ホイルで蒸し焼きにした、ふっくらタラのバター味噌風味。" },
  { id: 24, name: "エビチリ", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "プリプリのエビをピリ辛チリソースで炒めた中華の定番。" },
  { id: 25, name: "イワシの蒲焼き", category: "主菜", genres: ["ささっと", "さっぱり"], description: "甘辛ダレで焼いた香ばしいイワシ。ご飯がすすむ。" },
  { id: 26, name: "鮭のちゃんちゃん焼き", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "味噌バターで野菜と鮭を豪快に焼いた北海道の郷土料理。" },
  { id: 27, name: "マグロの漬け丼", category: "主菜", genres: ["ささっと", "さっぱり"], isRiceDish: true, description: "漬けダレに浸したマグロをご飯にのせた贅沢丼。" },
  { id: 28, name: "サバの竜田揚げ", category: "主菜", genres: ["がっつり"], description: "カリッと揚げたサバの香ばしさがたまらない。" },
  { id: 29, name: "白身魚のあんかけ", category: "主菜", genres: ["じっくり", "さっぱり"], description: "揚げた白身魚に野菜あんをかけた上品な一品。" },
  { id: 30, name: "ブリの照り焼き", category: "主菜", genres: ["ささっと", "がっつり"], description: "脂ののったブリに甘辛いタレを絡めた定番魚料理。" },

  // =====================
  // 主菜 ― 追加（きょうの料理）
  // =====================
  { id: 67, name: "ラザニア", category: "主菜", genres: ["じっくり", "がっつり"], description: "ジューシーな肉の風味を出したミートソースとホワイトソースの重ね焼き。" },
  { id: 68, name: "ひき肉とマッシュポテトのグラタン", category: "主菜", genres: ["じっくり", "こどもといっしょ"], description: "三層に重ねたリッチなグラタン。濃厚でボリュームたっぷり。" },
  { id: 69, name: "ひき肉とたっぷり野菜のカレー", category: "主菜", genres: ["がっつり", "こどもといっしょ"], isRiceDish: true, description: "野菜の水分とトマトジュースで煮込むあっさりカレー。" },
  { id: 70, name: "豚こまのハヤシライス", category: "主菜", genres: ["がっつり", "こどもといっしょ"], isRiceDish: true, description: "豚こまでトローリこっくりしたハヤシライス。" },
  { id: 71, name: "ドライカレー", category: "主菜", genres: ["ささっと", "がっつり"], isRiceDish: true, description: "煮込まずにササッと炒めるスパイシーカレー。" },
  { id: 72, name: "牛丼", category: "主菜", genres: ["ささっと", "がっつり", "こどもといっしょ"], isRiceDish: true, description: "牛肉と玉ねぎの甘辛丼もの。" },
  { id: 73, name: "プルコギ", category: "主菜", genres: ["がっつり", "大人だけ"], description: "甘辛味の韓国風焼肉炒め。" },
  { id: 74, name: "パリパリ焼きギョーザ", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "パリパリに焼いた定番餃子。" },
  { id: 75, name: "カリカリじゃがいもと鶏のソテー", category: "主菜", genres: ["ささっと", "さっぱり"], description: "3つの素材と塩こしょうだけのシンプルソテー。" },
  { id: 76, name: "煮込みハンバーグ", category: "主菜", genres: ["じっくり", "こどもといっしょ", "がっつり"], description: "じっくり煮込んだハンバーグと本格ソース。" },
  { id: 77, name: "ポークソテー", category: "主菜", genres: ["ささっと", "がっつり"], description: "厚切りロースの粒マスタードソース。" },
  { id: 78, name: "里芋と牛バラ肉の煮物", category: "主菜", genres: ["じっくり", "大人だけ"], description: "甘辛く煮た里芋と牛バラ肉の煮物。" },
  { id: 79, name: "白菜と豚バラ肉の煮物", category: "主菜", genres: ["じっくり", "さっぱり"], description: "冬の白菜をたっぷり味わう煮物。" },
  { id: 80, name: "豚肉とれんこんの炒め煮", category: "主菜", genres: ["ささっと", "さっぱり"], description: "れんこんの食感がたまらない一品。" },
  { id: 81, name: "鶏肉となすの南蛮漬け", category: "主菜", genres: ["さっぱり", "大人だけ"], description: "むね肉のから揚げを南蛮酢でさっぱりと。" },
  { id: 83, name: "和風レバにら", category: "主菜", genres: ["がっつり", "大人だけ"], description: "鮮度のよい鶏レバーのしょうゆ味炒め。" },
  { id: 86, name: "鶏ささ身のカリカリ梅パン粉焼き", category: "主菜", genres: ["さっぱり", "大人だけ"], description: "カリカリ梅がアクセントのパン粉焼き。" },
  { id: 88, name: "チキンのレモンバターソテー", category: "主菜", genres: ["さっぱり", "ささっと"], description: "レモンとバターの爽やかなむね肉ソテー。" },
  { id: 89, name: "鶏むね肉のしょうが焼き", category: "主菜", genres: ["ささっと", "さっぱり"], description: "マヨネーズ効果でふっくらジューシー。" },
  { id: 90, name: "れんこんと鶏むねのチャイナデリ風", category: "主菜", genres: ["がっつり", "こどもといっしょ"], description: "中国風の甘酸っぱいあんのお惣菜風おかず。" },
  { id: 91, name: "かじきのピカタ", category: "主菜", genres: ["ささっと", "さっぱり"], description: "衣でしっとり柔らかに仕上げたかじき。" },
  { id: 92, name: "じゃがいものチーズ焼き", category: "主菜", genres: ["ささっと", "こどもといっしょ"], description: "フライパンで簡単グラタン風。" },
  { id: 98, name: "ソーセージのスペイン風オムレツ", category: "主菜", genres: ["ささっと", "こどもといっしょ"], description: "ソーセージとじゃがいもの厚焼きオムレツ。" },
  { id: 99, name: "ぶりの照り焼き", category: "主菜", genres: ["ささっと", "こどもといっしょ"], description: "甘辛たれの定番ぶり照り。" },
  { id: 100, name: "鶏の照り焼き 黒酢風味", category: "主菜", genres: ["がっつり", "大人だけ"], description: "黒酢のコクが効いた大人の照り焼き。" },

  // =====================
  // 副菜
  // =====================
  { id: 31, name: "ほうれん草のおひたし", category: "副菜", genres: ["さっぱり", "ささっと"], description: "シンプルで栄養たっぷりの定番副菜。" },
  { id: 32, name: "きんぴらごぼう", category: "副菜", genres: ["ささっと", "じっくり"], description: "シャキシャキ食感の甘辛炒め。" },
  { id: 33, name: "かぼちゃの煮物", category: "副菜", genres: ["じっくり", "こどもといっしょ"], description: "ほっくり甘いかぼちゃの煮物。" },
  { id: 34, name: "冷奴", category: "副菜", genres: ["さっぱり", "ささっと"], description: "暑い日にぴったりの手軽な一品。" },
  { id: 35, name: "ポテトサラダ", category: "副菜", genres: ["こどもといっしょ", "さっぱり"], description: "クリーミーで子どもにも人気のサラダ。" },
  { id: 36, name: "切り干し大根の煮物", category: "副菜", genres: ["じっくり", "こどもといっしょ"], description: "素朴な味わいの常備菜。" },
  { id: 37, name: "卵焼き", category: "副菜", genres: ["ささっと", "こどもといっしょ"], description: "ふんわり甘い家庭の味。" },
  { id: 38, name: "なすの煮浸し", category: "副菜", genres: ["さっぱり", "じっくり"], description: "とろりとした食感のなすにだしが染みた一品。" },
  { id: 39, name: "酢の物", category: "副菜", genres: ["さっぱり", "ささっと"], description: "さっぱりとした箸休めにぴったり。" },
  { id: 40, name: "白和え", category: "副菜", genres: ["さっぱり", "じっくり"], description: "豆腐の優しい味わいで野菜をまとめた和の小鉢。" },
  { id: 41, name: "ひじきの煮物", category: "副菜", genres: ["じっくり", "こどもといっしょ"], description: "鉄分たっぷりの栄養満点常備菜。" },
  { id: 42, name: "たたきキュウリ", category: "副菜", genres: ["ささっと", "さっぱり", "大人だけ"], description: "中華風おつまみ。" },
  { id: 43, name: "小松菜のナムル", category: "副菜", genres: ["ささっと", "さっぱり"], description: "シャキシャキ小松菜を韓国風に。" },
  { id: 44, name: "里芋の煮っころがし", category: "副菜", genres: ["じっくり", "こどもといっしょ"], description: "ねっとり里芋の甘辛煮。" },
  { id: 45, name: "もやしのナムル", category: "副菜", genres: ["ささっと", "さっぱり"], description: "お財布に優しい簡単副菜。" },
  { id: 46, name: "大根サラダ", category: "副菜", genres: ["さっぱり", "ささっと"], description: "シャキシャキ大根のさっぱりサラダ。" },
  { id: 47, name: "春菊の胡麻和え", category: "副菜", genres: ["さっぱり", "大人だけ"], description: "香り豊かな春菊のすりごま和え。" },
  { id: 48, name: "インゲンの胡麻和え", category: "副菜", genres: ["ささっと", "さっぱり"], description: "彩りきれいな緑のおかず。" },
  { id: 49, name: "おからの炒り煮", category: "副菜", genres: ["じっくり"], description: "ヘルシーで栄養満点の昔ながらのおかず。" },
  { id: 50, name: "ブロッコリーのおかか和え", category: "副菜", genres: ["ささっと", "さっぱり"], description: "茹でブロッコリーの簡単副菜。" },
  { id: 66, name: "小松菜と厚揚げのナムル", category: "副菜", genres: ["ささっと", "さっぱり"], description: "厚揚げで食べごたえのあるナムル。" },
  { id: 82, name: "ふきと油揚げの炒め煮", category: "副菜", genres: ["さっぱり", "大人だけ"], description: "ほろ苦くシャキシャキしたふきのおかず。" },
  { id: 84, name: "ささ身とみょうがの梅あえ", category: "副菜", genres: ["さっぱり", "大人だけ"], description: "みょうがと梅干しのさっぱり和え物。" },
  { id: 85, name: "もやしのバンバンジー", category: "副菜", genres: ["さっぱり", "ささっと"], description: "濃厚ごまだれの中華サラダ。" },
  { id: 87, name: "ささ身の春雨サラダ", category: "副菜", genres: ["さっぱり", "ささっと"], description: "ピーナツバタードレッシングの中華サラダ。" },
  { id: 94, name: "塩鶏じゃが", category: "副菜", genres: ["じっくり", "こどもといっしょ"], description: "パンにも合う塩味の鶏じゃが。" },
  { id: 96, name: "コロッケ", category: "副菜", genres: ["こどもといっしょ", "がっつり"], description: "サクッとホクホクの手づくりコロッケ。" },
  { id: 101, name: "なすと青じそのナムル", category: "副菜", genres: ["ささっと", "さっぱり"], description: "加熱なすの簡単ナムル。" },
  { id: 102, name: "本格ラタトゥイユ", category: "副菜", genres: ["じっくり", "大人だけ"], description: "野菜をしっかり炒めて煮込んだ本格派。" },
  { id: 103, name: "えびとアボカドの春巻", category: "副菜", genres: ["ささっと", "こどもといっしょ"], description: "生で包むお手軽春巻き。" },

  // =====================
  // 汁物
  // =====================
  { id: 51, name: "豆腐とわかめの味噌汁", category: "汁物", genres: ["ささっと", "さっぱり", "こどもといっしょ"], description: "毎日の食卓に欠かせない定番味噌汁。" },
  { id: 52, name: "豚汁", category: "汁物", genres: ["がっつり", "じっくり", "こどもといっしょ"], description: "具だくさんで食べごたえのある味噌汁。" },
  { id: 53, name: "かきたま汁", category: "汁物", genres: ["ささっと", "さっぱり"], description: "ふわふわの卵が美しい上品なお吸い物。" },
  { id: 54, name: "なめこの味噌汁", category: "汁物", genres: ["ささっと", "さっぱり"], description: "なめこのとろみが特徴の味噌汁。" },
  { id: 55, name: "あさりの味噌汁", category: "汁物", genres: ["さっぱり", "大人だけ"], description: "あさりの旨みが溶け出した贅沢な味噌汁。" },
  { id: 56, name: "けんちん汁", category: "汁物", genres: ["じっくり", "がっつり"], description: "根菜たっぷりの具だくさん汁物。" },
  { id: 57, name: "キャベツの味噌汁", category: "汁物", genres: ["ささっと", "さっぱり", "こどもといっしょ"], description: "キャベツの甘みがやさしい味噌汁。" },
  { id: 58, name: "じゃがいもの味噌汁", category: "汁物", genres: ["ささっと", "こどもといっしょ"], description: "ほくほくじゃがいもの味噌汁。" },
  { id: 59, name: "しじみの味噌汁", category: "汁物", genres: ["さっぱり", "大人だけ"], description: "しじみのエキスが体に染み渡る味噌汁。" },
  { id: 60, name: "ほうれん草と卵のスープ", category: "汁物", genres: ["ささっと", "さっぱり", "こどもといっしょ"], description: "彩りきれいな中華風スープ。" },
  { id: 61, name: "大根の味噌汁", category: "汁物", genres: ["ささっと", "さっぱり"], description: "大根の甘みが出たほっとする味噌汁。" },
  { id: 62, name: "もやしの味噌汁", category: "汁物", genres: ["ささっと", "さっぱり"], description: "シャキシャキもやしの手軽な味噌汁。" },
  { id: 63, name: "きのこ汁", category: "汁物", genres: ["さっぱり", "じっくり", "大人だけ"], description: "数種のきのこの旨みが合わさった汁物。" },
  { id: 64, name: "わかめスープ", category: "汁物", genres: ["ささっと", "さっぱり"], description: "韓国風のさっぱりスープ。" },
  { id: 65, name: "さつまいもの味噌汁", category: "汁物", genres: ["じっくり", "こどもといっしょ"], description: "さつまいもの自然な甘さの味噌汁。" },
];
