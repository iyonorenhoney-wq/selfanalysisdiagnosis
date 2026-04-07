// --- 動物診断ロジック（簡易版個性心理学） ---
const animals = [
    { id: 1, name: "ライオン", emoji: "🦁", desc: "完璧主義でリーダー気質。目標に向かって一直線に進む行動力があります。特別扱いされるのが好きで、結果にこだわります。" },
    { id: 2, name: "チーター", emoji: "🐆", desc: "とにかくスピード重視！好奇心旺盛で、新しいことに挑戦するのが大好きです。飽きっぽいところもありますが、瞬発力はピカイチ。" },
    { id: 3, name: "ペガサス", emoji: "🦄", desc: "ひらめきと直感の天才。束縛を嫌い、自由な発想でクリエイティブな才能を発揮します。気分屋な一面も。" },
    { id: 4, name: "ゾウ", emoji: "🐘", desc: "コツコツ努力の達人。一度決めたことは最後までやり遂げる非常に強い忍耐力があります。怒ると実は一番怖いタイプ。" },
    { id: 5, name: "サル", emoji: "🐒", desc: "楽しくなければ意味がない！おだてに弱く、エンターテイナー気質。フットワークが軽く器用になんでもこなします。" },
    { id: 6, name: "オオカミ", emoji: "🐺", desc: "個性的でマイペース。「自分流」を大切にし、一人の時間も苦になりません。独自のこだわりを持った職人肌です。" },
    { id: 7, name: "コアラ", emoji: "🐨", desc: "のんびり平和主義。効率よく物事を進める計算高い一面も。休み時間を確保するためなら頑張れるタイプです。" },
    { id: 8, name: "トラ", emoji: "🐯", desc: "バランス感覚に優れた親分肌。全体の状況を見て的確に判断し、面倒見が良いため周りから頼りにされます。" },
    { id: 9, name: "黒ヒョウ", emoji: "🐆", desc: "新しいモノ好きで、常にスマートでいたいオシャレさん。時代の先を読む力があり、トレンドに敏感です。" },
    { id: 10, name: "ひつじ", emoji: "🐑", desc: "情報収集が得意で、みんなと仲良く和を重んじます。人脈作りが上手で、人から相談されることも多いです。" },
    { id: 11, name: "たぬき", emoji: "🦝", desc: "愛嬌たっぷりで誰からも好かれるキャラクター。人の良いところを吸収して成長する大器晩成型です。" },
    { id: 12, name: "こじか", emoji: "🦌", desc: "愛情と安心感を第一に求めるタイプ。裏表がなくピュアで、親しい人との深い関わりを大切にします。" }
];

function calculateAnimal(y, m, d) {
    // 1970年1月1日（甲午＝31番）を基準にした60干支の計算（本当の個性心理学のベースロジック）
    const targetDate = Date.UTC(y, m - 1, d);
    const epochDate = Date.UTC(1970, 0, 1);
    const diffDays = Math.floor((targetDate - epochDate) / 86400000);
    
    let koby_num = (diffDays + 31) % 60;
    if (koby_num <= 0) koby_num += 60;

    const mapping = {
        1:"チーター", 2:"たぬき", 3:"サル", 4:"コアラ", 5:"黒ヒョウ", 6:"トラ",
        7:"チーター", 8:"たぬき", 9:"サル", 10:"コアラ", 11:"こじか", 12:"ゾウ",
        13:"オオカミ", 14:"ひつじ", 15:"サル", 16:"コアラ", 17:"こじか", 18:"ゾウ",
        19:"オオカミ", 20:"ひつじ", 21:"ペガサス", 22:"ペガサス", 23:"ひつじ", 24:"オオカミ",
        25:"オオカミ", 26:"ひつじ", 27:"ペガサス", 28:"ペガサス", 29:"ひつじ", 30:"オオカミ",
        31:"ゾウ", 32:"こじか", 33:"コアラ", 34:"サル", 35:"ひつじ", 36:"オオカミ",
        37:"ゾウ", 38:"こじか", 39:"コアラ", 40:"コアラ", 41:"たぬき", 42:"チーター",
        43:"サル", 44:"コアラ", 45:"黒ヒョウ", 46:"トラ", 47:"こじか", 48:"ゾウ",
        49:"オオカミ", 50:"ひつじ", 51:"ライオン", 52:"ライオン", 53:"ペガサス", 54:"チーター",
        55:"たぬき", 56:"サル", 57:"コアラ", 58:"黒ヒョウ", 59:"トラ", 60:"こじか"
    };
    
    const animalName = mapping[koby_num] || "サル";
    return animals.find(a => a.name === animalName) || animals[4];
}

// --- 35問の深掘り質問 ---
// 評価軸: THREADS(文章力/思考), AFF(分析/コツコツ), YOUTUBE(動画/企画), INSTA(写真/トレンド), DESIGN(Web制作/クリエイティブ), ASSISTANT(事務/サポート)
const questions = [
    // [顔出し・働き方について]
    { text: "SNSなどで、自分の顔を出して発信することに抵抗はありますか？", options: [
        { text: "全く抵抗ない！むしろ出したい", scores: { YOUTUBE: 5, INSTA: 5 } },
        { text: "できれば出したくないが、必要ならOK", scores: { YOUTUBE: 2, INSTA: 2, THREADS: 1 } },
        { text: "絶対に顔出しはしたくない（匿名希望）", scores: { AFF: 5, DESIGN: 5, ASSISTANT: 5, THREADS: 5 } }
    ]},
    { text: "働く時間の希望はどれに近いですか？", options: [
        { text: "完全自由！好きな時間に好きなだけやりたい", scores: { AFF: 3, THREADS: 3, YOUTUBE: 3, INSTA: 3 } },
        { text: "1日決まった時間を確保して、リズムを作りたい", scores: { DESIGN: 3, ASSISTANT: 3 } },
        { text: "超スキマ時間（5分・10分の積み重ね）でやりたい", scores: { THREADS: 4, INSTA: 2 } }
    ]},
    // [稼ぐ目的・目標]
    { text: "副業での「最終的な目標月収」はどれくらいですか？", options: [
        { text: "お小遣い程度（月3〜5万円）", scores: { ASSISTANT: 2, THREADS: 2 } },
        { text: "家計の大きな足しに（月10〜20万円）", scores: { DESIGN: 2, INSTA: 2, AFF: 1 } },
        { text: "ゆくゆくは独立・起業したい！（月50万円以上）", scores: { YOUTUBE: 3, AFF: 3, THREADS: 1 } }
    ]},
    { text: "モチベーションの源泉（なぜ稼ぎたいか）に一番近いのは？", options: [
        { text: "子どもの教育費や家族のため", scores: { ASSISTANT: 2, AFF: 2, DESIGN: 1 } },
        { text: "自分の趣味や美容、自由なお金のため", scores: { INSTA: 3, YOUTUBE: 2 } },
        { text: "会社に依存しない、自立した働き方がしたいから", scores: { THREADS: 3, AFF: 3 } }
    ]},
    // [性格と作業スタイル]
    { text: "あなたの性格を一番表している言葉は？", options: [
        { text: "論理的・冷静・分析タイプ", scores: { AFF: 3, THREADS: 2 } },
        { text: "直感的・センス・感覚タイプ", scores: { INSTA: 3, DESIGN: 2 } },
        { text: "共感・サポート・お世話好きタイプ", scores: { ASSISTANT: 4 } },
        { text: "目立ちたがり・エンタメタイプ", scores: { YOUTUBE: 4 } }
    ]},
    { text: "仕事（作業）に対するモチベーションの上がり方は？", options: [
        { text: "誰かに喜ばれたり、感謝されたとき", scores: { ASSISTANT: 4, INSTA: 1 } },
        { text: "数字（アクセス数・収益）が伸びたとき", scores: { AFF: 4, THREADS: 3, YOUTUBE: 2 } },
        { text: "美しいもの・良い作品が完成したとき", scores: { DESIGN: 4, INSTA: 2 } }
    ]},
    { text: "細かい数字のデータやグラフを見るのは...", options: [
        { text: "結構好き、原因を分析するのが楽しい", scores: { AFF: 4, YOUTUBE: 1 } },
        { text: "普通、必要であれば見る", scores: { THREADS: 2, DESIGN: 1 } },
        { text: "できれば見たくない。頭が痛くなる", scores: { INSTA: 1, ASSISTANT: 1 } }
    ]},
    { text: "文章を書く（ブログ、日記、意見をまとめる）のは...", options: [
        { text: "大好き！息をするように書ける", scores: { THREADS: 5, AFF: 3 } },
        { text: "まあ普通。SNSの投稿くらいなら苦にならない", scores: { INSTA: 2, ASSISTANT: 1 } },
        { text: "苦手。文字を見るのも打つのは嫌だ", scores: { YOUTUBE: 5, DESIGN: 3, THREADS: -10, AFF: -10 } }
    ]},
    { text: "スマホで写真を撮る時のこだわりは？", options: [
        { text: "構図や光を気にして、綺麗に撮れるまでこだわる", scores: { INSTA: 5, DESIGN: 2 } },
        { text: "とりあえず全体が写っていればOK", scores: { AFF: 1, THREADS: 1, ASSISTANT: 1 } },
        { text: "写真より動画ばかり撮っている", scores: { YOUTUBE: 4 } }
    ]},
    { text: "新しくて面白いアイデアをゼロから出すのは得意？", options: [
        { text: "得意！次々とアイデアが浮かぶ", scores: { YOUTUBE: 4, THREADS: 3 } },
        { text: "ゼロからは苦手だけど、お手本があればアレンジできる", scores: { DESIGN: 3, INSTA: 3 } },
        { text: "苦手。決められた手順をきっちりこなす方が好き", scores: { ASSISTANT: 4, AFF: 2 } }
    ]},
    { text: "人に会ったり話したりする（オンライン含む）のは？", options: [
        { text: "大好き。たくさんの人と交流したい", scores: { INSTA: 3, YOUTUBE: 3 } },
        { text: "特定の人と１対１でじっくりなら好き", scores: { ASSISTANT: 3, DESIGN: 2 } },
        { text: "疲れるので、誰とも話さずひたすらPCに向かいたい", scores: { AFF: 5, THREADS: 4 } }
    ]},
    { text: "自分の「知識」や「ノウハウ」を人に教えるのは好きですか？", options: [
        { text: "好きだし、図解や文章で教えるのが得意", scores: { THREADS: 4, DESIGN: 2 } },
        { text: "動画や身振り手振りで伝えるのが得意", scores: { YOUTUBE: 4 } },
        { text: "自分が裏方に回って人をサポートするほうが好き", scores: { ASSISTANT: 4 } }
    ]},
    { text: "結果が出るまでに半年〜1年かかる作業を続けられる？", options: [
        { text: "未来の大きな成果のためなら何ヶ月でも耐えられる", scores: { AFF: 5, YOUTUBE: 3 } },
        { text: "ある程度、小さな成果が途中で見えないと厳しい", scores: { THREADS: 3, INSTA: 3 } },
        { text: "作業した分は、すぐに確実に報酬でお金が欲しい", scores: { ASSISTANT: 5, DESIGN: 3 } }
    ]},
    { text: "流行（トレンド）に対するアンテナはどうですか？", options: [
        { text: "常に最新情報を追っている。乗るのも早い！", scores: { INSTA: 4, THREADS: 3 } },
        { text: "一応知っているが、自分のペースを乱したくない", scores: { AFF: 2, YOUTUBE: 1 } },
        { text: "あまり興味がない。長く使えるスキルが欲しい", scores: { DESIGN: 4, ASSISTANT: 3 } }
    ]},
    { text: "パソコンの操作スキルはどのくらい？", options: [
        { text: "得意。新しいツールも自分で調べてすぐ使える", scores: { DESIGN: 4, AFF: 3 } },
        { text: "普通。タイピングや基本的な検索は問題ない", scores: { ASSISTANT: 3, THREADS: 2 } },
        { text: "苦手。できればスマホ一台で完結させたい", scores: { INSTA: 5, THREADS: 3 } }
    ]},
    { text: "日常で発見や出来事があった時、どう発信する？", options: [
        { text: "「なぜこうなったか」など自分の考察を長文で書く", scores: { THREADS: 5 } },
        { text: "エモい写真や綺麗な動画と一緒にサッと共有する", scores: { INSTA: 4, YOUTUBE: 2 } },
        { text: "特に発信せず、自分の中だけで留めるか家族に話す", scores: { ASSISTANT: 3, AFF: 2 } }
    ]},
    { text: "分からないことにぶつかったらどうしますか？", options: [
        { text: "納得いくまでググったり本を読んで自力で解決する", scores: { AFF: 4, DESIGN: 3 } },
        { text: "SNSで詳しい人に聞いたり、誰かに相談する", scores: { INSTA: 3, THREADS: 2 } },
        { text: "マニュアルや手順書を探す", scores: { ASSISTANT: 4 } }
    ]},
    { text: "人の心を動かすキャッチコピーや見出しを考えるのは？", options: [
        { text: "楽しいし、クリックされる言葉を選ぶのが好き", scores: { AFF: 4, THREADS: 4 } },
        { text: "言葉よりも、デザインや映像で視覚的に魅せたい", scores: { DESIGN: 4, INSTA: 2 } },
        { text: "苦手。事実を正確に事実として伝えたい", scores: { ASSISTANT: 4 } }
    ]},
    { text: "完璧主義ですか？それとも60点で出せるタイプ？", options: [
        { text: "徹底的にこだわる。完璧じゃないと世に出したくない", scores: { DESIGN: 4, AFF: 2 } },
        { text: "まずは60点でサクサク出して、後から修正する", scores: { THREADS: 4, YOUTUBE: 2 } },
        { text: "ミスなく100点を出さないと不安になる", scores: { ASSISTANT: 4 } }
    ]},
    { text: "テレビやYouTubeを見ている時、目が行くのは？", options: [
        { text: "テロップの出し方、効果音、編集のテンポ", scores: { YOUTUBE: 5 } },
        { text: "演者の言葉選びや、企画の構成・話の展開", scores: { THREADS: 3, AFF: 2 } },
        { text: "紹介されている商品や、画面全体のオシャレさ", scores: { INSTA: 4, DESIGN: 2 } }
    ]},
    { text: "休みの日の理想の過ごし方は？", options: [
        { text: "話題のおしゃれなカフェなどに出かけて写真を撮る", scores: { INSTA: 5 } },
        { text: "家から一歩も出ず、ネットや読書に没頭する", scores: { AFF: 4, THREADS: 3 } },
        { text: "家族や友人の行きたいところに同行し、サポートする", scores: { ASSISTANT: 5 } }
    ]},
    { text: "自分のお気に入りの商品を人に勧めるなら？", options: [
        { text: "その商品のメリット・デメリットを論理的に解説する", scores: { AFF: 5, THREADS: 3 } },
        { text: "使っている時の楽しい体験を、感情を込めて熱く語る", scores: { INSTA: 4, YOUTUBE: 3 } },
        { text: "聞かれたら答える程度で、自分からはあまり勧めない", scores: { ASSISTANT: 3, DESIGN: 2 } }
    ]},
    { text: "もし10万円をもらったらどう使う？", options: [
        { text: "副業を効率化するPCやツールなどの自己投資に全振り", scores: { DESIGN: 3, AFF: 3 } },
        { text: "美容や服など、見た目を磨くことに使う", scores: { INSTA: 4, YOUTUBE: 1 } },
        { text: "将来のためにとりあえず貯金する", scores: { ASSISTANT: 4 } }
    ]},
    { text: "作業中のトラブル！データが消えた時のリアクションは？", options: [
        { text: "一瞬落ち込むが、「これもネタになる！」と立ち直る", scores: { THREADS: 5, YOUTUBE: 3 } },
        { text: "ブチギレつつも、二度と同じミスをしない仕組みを作る", scores: { AFF: 4, DESIGN: 2 } },
        { text: "誰か助けて……とパニックになる", scores: { INSTA: 2, ASSISTANT: 2 } }
    ]},
    { text: "あなたが一番「私らしい」と感じる瞬間は？", options: [
        { text: "自分の言葉で誰かが影響を受けてくれた時", scores: { THREADS: 5, YOUTUBE: 2 } },
        { text: "もくもくと作業して、数字やお金という結果が出た時", scores: { AFF: 5, DESIGN: 2 } },
        { text: "美しい世界観を作り上げ、いいねがたくさんついた時", scores: { INSTA: 5 } },
        { text: "誰かの陰で助けになり、「ありがとう」と言われた時", scores: { ASSISTANT: 5 } }
    ]},
    // --- 【追加の深掘り質問(10問)】 ---
    { text: "チームやコミュニティにいる時、あなたの理想の立回りは？", options: [
        { text: "先頭に立って引っ張るリーダー", scores: { YOUTUBE: 4, AFF: 2 } },
        { text: "リーダーの右腕として裏から支えるサポーター", scores: { ASSISTANT: 5, DESIGN: 3 } },
        { text: "一匹狼で自分の持ち場だけを完璧にこなす", scores: { AFF: 4, THREADS: 3 } }
    ]},
    { text: "「お金を稼ぐこと」に対するあなたの本音（ブロック）は？", options: [
        { text: "価値提供の対価だから、稼ぐのは当然素晴らしいこと！", scores: { YOUTUBE: 4, AFF: 4, THREADS: 3 } },
        { text: "お金は欲しいけど、ガツガツ営業するのは気が引ける", scores: { DESIGN: 3, INSTA: 3 } },
        { text: "人からお金をもらうことにまだ抵抗や恐怖がある", scores: { ASSISTANT: 5, DESIGN: 2 } }
    ]},
    { text: "過去の仕事やバイトで、一番不満だったことは？", options: [
        { text: "人間関係のストレス（上司や同僚と合わない）", scores: { AFF: 5, THREADS: 4, DESIGN: 3 } },
        { text: "どれだけ頑張っても給料が増えないこと", scores: { YOUTUBE: 4, AFF: 4, THREADS: 3 } },
        { text: "毎日同じ作業ばかりでつまらなかったこと", scores: { INSTA: 4, YOUTUBE: 3, THREADS: 3 } }
    ]},
    { text: "新しいことを学ぶとき、一番頭に入る方法は？", options: [
        { text: "本やテキストをじっくり読んで論理的に理解する", scores: { THREADS: 5, AFF: 5 } },
        { text: "YouTubeなどの動画で視覚的・聴覚的に学ぶ", scores: { YOUTUBE: 4, DESIGN: 3 } },
        { text: "とりあえず手を動かして、実践しながら覚える", scores: { INSTA: 5, DESIGN: 4, ASSISTANT: 2 } }
    ]},
    { text: "将来、理想とする働き方のイメージは？", options: [
        { text: "会社を作り、大きな事業やプラットフォームを育てる", scores: { YOUTUBE: 5, AFF: 4 } },
        { text: "フリーランスとして、PC一台で自由に世界中を旅する", scores: { THREADS: 5, DESIGN: 5, AFF: 4 } },
        { text: "自宅で安定した収入を得て、家族との時間を最優先する", scores: { ASSISTANT: 5, INSTA: 3 } }
    ]},
    { text: "他人が成功しているのを見たとき、あなたはどう思うことが多い？", options: [
        { text: "「悔しい！」「自分にもできるはず！」と燃える", scores: { YOUTUBE: 5, AFF: 4, INSTA: 3 } },
        { text: "構造を分析し「どうやってうまくいった？」と考える", scores: { AFF: 5, THREADS: 5 } },
        { text: "素直に「すごいね！よかったね！」と応援できる", scores: { ASSISTANT: 5, INSTA: 3 } }
    ]},
    { text: "自分の「最大の強み」をひとつだけ選ぶなら？", options: [
        { text: "相手の気持ちに寄り添える「共感力」", scores: { ASSISTANT: 5, INSTA: 4 } },
        { text: "感情に流されず正しい判断ができる「論理力」", scores: { AFF: 5, THREADS: 5 } },
        { text: "全く新しいものを生み出す「創造力・センス」", scores: { DESIGN: 5, YOUTUBE: 5 } }
    ]},
    { text: "もし大きな挫折や失敗をした時、あなたの立ち直り方は？", options: [
        { text: "失敗の原因をExcelなどに書き出し、徹底的に分析する", scores: { AFF: 5, DESIGN: 3 } },
        { text: "美味しいものを食べて一晩寝たらケロッと忘れる", scores: { INSTA: 4, YOUTUBE: 3 } },
        { text: "友人や家族に思い切り愚痴を聞いてもらってスッキリする", scores: { ASSISTANT: 4, INSTA: 3 } }
    ]},
    { text: "稼げると言われても「これだけは絶対にやりたくない」事は？", options: [
        { text: "大勢の人の前でスピーチや顔出しで目立つことをする", scores: { AFF: 5, DESIGN: 5, ASSISTANT: 5, YOUTUBE: -10 } },
        { text: "エクセルとにらめっこする単調なデータ入力", scores: { YOUTUBE: 5, THREADS: 3, INSTA: 4, ASSISTANT: -10, AFF: -5 } },
        { text: "見知らぬ人へDMを送ったり、自分から営業をかけること", scores: { ASSISTANT: 4, DESIGN: 3, INSTA: -5 } }
    ]},
    { text: "最後に、あなたが人生（働き方）で一番大切にしたい価値観は？", options: [
        { text: "誰にも縛られない「自由」と「お金」", scores: { AFF: 5, YOUTUBE: 5 } },
        { text: "誰かの役に立っているという「貢献感」や「感謝」", scores: { ASSISTANT: 5, DESIGN: 2 } },
        { text: "ありのままの自分を表現し、共感を集める「自己実現」", scores: { INSTA: 5, YOUTUBE: 4 } }
    ]},
    // --- 【後天的な性格・仕事スタンスの深掘り】 ---
    { text: "新しいタスクや目標ができた時、あなたはどう進めますか？", options: [
        { text: "とりあえず走り出しながら考える（スピード重視）", scores: { YOUTUBE: 4, INSTA: 4 } },
        { text: "まずは綿密に計画や手順を立ててから動く（計画重視）", scores: { AFF: 5, DESIGN: 3, ASSISTANT: 4 } },
        { text: "誰か詳しい人にやり方を聞いてから動く（効率重視）", scores: { INSTA: 3, ASSISTANT: 3 } }
    ]},
    { text: "仕事は決められたマニュアル通りにやるのが好きですか？", options: [
        { text: "はい！ルールや手順が決まっている方が安心する", scores: { ASSISTANT: 5, AFF: 2 } },
        { text: "いいえ！自己流にアレンジして工夫したい", scores: { DESIGN: 5, YOUTUBE: 4, INSTA: 3 } },
        { text: "基本は守るが、非効率なら自分で仕組みを作り直す", scores: { AFF: 5, DESIGN: 3 } }
    ]},
    { text: "過去の大きな失敗を経験して、あなたは今どうなりましたか？", options: [
        { text: "より慎重になり、リスクを極力避けるようになった", scores: { ASSISTANT: 4, AFF: 3 } },
        { text: "失敗も経験！と、以前と変わらず楽観的に挑戦できる", scores: { YOUTUBE: 5, INSTA: 4 } },
        { text: "失敗の原因を徹底分析してロジカルに対策できるようになった", scores: { AFF: 5, DESIGN: 4 } }
    ]}
];

// 結果の定義
const jobResults = {
    THREADS: {
        job: "Threads × note",
        desc: "文章力と考察力を武器に、考えを発信して収益化するお仕事。",
        reason: "あなたは顔出しせずに、言葉で人を動かす力があります。日々の気づきやノウハウをテキスト（Threads）で発信し、詳細を長文（note）で販売するスタイルが最も適しています。考えをまとめるのが好きなあなたにとって天職です。",
        income: "初期は月数千円〜数万円ですが、ファンがつけばnoteの販売等で月30〜50万円以上の青天井も狙えます。稼ぐ理由に「自立」や「自由」を挙げたあなたにピッタリです。"
    },
    AFF: {
        job: "ブログ・アフィリエイト",
        desc: "分析力と継続力を活かして、ネット上の資産を作るお仕事。",
        reason: "あなたはデータを分析し、コツコツと仕組みを作る圧倒的な継続力を持っています。顔出し不要で、自分のペースで深掘りできるブログやアフィリエイトがベストマッチ。検索意図を読み取り、最適な記事を構築できる論理派です。",
        income: "半年〜1年は無収入に近い忍耐期がありますが、一度波に乗れば月10万円〜100万円以上が自動で入る資産になります。"
    },
    YOUTUBE: {
        job: "YouTube・動画クリエイター",
        desc: "エンタメ性と企画力で、視聴者を魅了するお仕事。",
        reason: "あなたには卓越した表現力と、０から面白いことを生み出す企画力があります。トレンドを掴む直感や、動画というリッチなコンテンツで自分の世界を表現する力が高いです。動画編集の裏方として活躍する道もあります。",
        income: "広告収益化のハードルはありますが、達成すれば月5〜20万円。案件や自社商品販売に繋げれば月100万円以上も可能な夢のあるプラットフォームです。"
    },
    INSTA: {
        job: "Instagram（インフルエンサー）",
        desc: "世界観を作り、視覚でファンを惹きつけるお仕事。",
        reason: "あなたは写真の構図やデザインへの感度が高く、スマホ一つで直感的に表現するのが得意です。また、人とのコミュニケーションを楽しみながらトレンドを追う力があるため、インスタでの発信やPR案件獲得に向いています。",
        income: "フォロワー数千人で月に数万円のPR案件やアフィリエイトが可能です。美容や趣味など、自分が好きなことをお金に繋げられます。"
    },
    DESIGN: {
        job: "Webデザイン・制作",
        desc: "確かなスキルを身につけ、美しいものを創るお仕事。",
        reason: "あなたは美しいものを創り出す感性と、PCスキルをコツコツ磨ける職人肌の気質を持っています。不確実な発信活動よりも「スキルという確実な手に職」をつけてお金を稼ぐスタイルが安心できるはずです。",
        income: "スキル習得に時間はかかりますが、バナー制作で1件数千円、LP制作で1件5〜10万円など、やればやった分だけ確実に稼ぐことができます。"
    },
    ASSISTANT: {
        job: "オンライン秘書・事務代行",
        desc: "誰かの役に立つ喜びを！在宅で企業をサポートするお仕事。",
        reason: "あなたはホスピタリティが高く、きっちりとしたルーティンワークを正確にこなす能力があります。自分でゼロからビジネスを作るより、すでにあるビジネスを裏から支えることで最も輝き、安定して活躍できます。",
        income: "時給制（1000円〜1500円など）または月額固定（月3〜10万円）で、初月から確実な収入を得られるのが最大のメリットです。"
    }
};

// State
let currentQuestionIndex = 0;
let scores = { AFF: 0, YOUTUBE: 0, INSTA: 0, DESIGN: 0, ASSISTANT: 0 };
let userAnimal = null;

// History for Back Button
// each element: { scoresAdded: { THREADS: 3, ... } }
let scoreHistory = [];

// Current selected options indices
let currentSelections = [];

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    question: document.getElementById('question-screen'),
    loading: document.getElementById('loading-screen'),
    result: document.getElementById('result-screen')
};

const ui = {
    startBtn: document.getElementById('start-btn'),
    restartBtn: document.getElementById('restart-btn'),
    questionCounter: document.getElementById('question-counter'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    progressFill: document.getElementById('progress-fill'),
    
    // Navigation
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),

    // Inputs
    year: document.getElementById('b-year'),
    month: document.getElementById('b-month'),
    day: document.getElementById('b-day'),
    errorMsg: document.getElementById('date-error'),
    manualAnimal: document.getElementById('manual-animal'),

    // Results
    animalIcon: document.getElementById('result-animal-icon'),
    animalName: document.getElementById('result-animal-name'),
    animalDesc: document.getElementById('result-animal-desc'),
    resultSynergy: document.getElementById('result-synergy-text'),
    resultJob: document.getElementById('result-job'),
    resultJobDesc: document.getElementById('result-job-desc'),
    resultJobSub: document.getElementById('result-job-sub'),
    resultJobSubDesc: document.getElementById('result-job-sub-desc'),
    resultRoadmap: document.getElementById('result-roadmap')
};

function showScreen(screenId) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    screens[screenId].classList.remove('hidden');
    setTimeout(() => screens[screenId].classList.add('active'), 10);
}

function startDiagnosis() {
    const manualValue = ui.manualAnimal.value;
    const y = parseInt(ui.year.value);
    const m = parseInt(ui.month.value);
    const d = parseInt(ui.day.value);

    // バリデーション（手動選択がない場合は生年月日必須）
    if (!manualValue) {
        if (!y || !m || !d || y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) {
            ui.errorMsg.textContent = "生年月日を入力するか、タイプを選択してください。";
            return;
        }
        ui.errorMsg.textContent = "";
        userAnimal = calculateAnimal(y, m, d);
    } else {
        ui.errorMsg.textContent = "";
        userAnimal = animals.find(a => a.name === manualValue);
    }

    // Reset States
    currentQuestionIndex = 0;
    scores = { AFF: 0, YOUTUBE: 0, INSTA: 0, DESIGN: 0, ASSISTANT: 0 };
    scoreHistory = [];
    currentSelections = [];
    
    renderQuestion();
    showScreen('question');
}

function renderQuestion() {
    const question = questions[currentQuestionIndex];
    currentSelections = [];
    
    ui.questionCounter.textContent = `Q${currentQuestionIndex + 1} / ${questions.length}`;
    ui.questionText.textContent = question.text;
    
    const progress = (currentQuestionIndex / questions.length) * 100;
    ui.progressFill.style.width = `${progress}%`;
    
    // 戻るボタンの表示制御
    ui.prevBtn.style.visibility = currentQuestionIndex > 0 ? "visible" : "hidden";
    updateNextButtonState();

    ui.optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn fade-in';
        btn.style.animationDelay = `${index * 0.05}s`;
        btn.textContent = option.text;
        
        btn.onclick = () => {
            const selectedIdx = currentSelections.indexOf(index);
            if (selectedIdx > -1) {
                // Deselect
                currentSelections.splice(selectedIdx, 1);
                btn.classList.remove('selected');
            } else {
                // Select
                currentSelections.push(index);
                btn.classList.add('selected');
            }
            updateNextButtonState();
        };
        ui.optionsContainer.appendChild(btn);
    });
}

function updateNextButtonState() {
    ui.nextBtn.disabled = currentSelections.length === 0;
}

function handleNext() {
    if (currentSelections.length === 0) return;

    // 現在の質問で選ばれたスコアを合算
    const question = questions[currentQuestionIndex];
    let stepScores = { AFF: 0, YOUTUBE: 0, INSTA: 0, DESIGN: 0, ASSISTANT: 0 };
    
    currentSelections.forEach(idx => {
        const earned = question.options[idx].scores;
        Object.keys(earned).forEach(key => {
            if(stepScores[key] !== undefined) stepScores[key] += earned[key];
        });
    });

    // スコアの記録と加算
    scoreHistory.push(stepScores);
    Object.keys(stepScores).forEach(key => {
        scores[key] += stepScores[key];
    });

    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        renderQuestion();
    } else {
        ui.progressFill.style.width = '100%';
        calculateResult();
    }
}

function handlePrev() {
    if (currentQuestionIndex === 0) return;

    // 前回分のスコアを引く
    const lastScores = scoreHistory.pop();
    Object.keys(lastScores).forEach(key => {
        scores[key] -= lastScores[key];
    });

    currentQuestionIndex--;
    renderQuestion();
}

function calculateResult() {
    showScreen('loading');
    
    setTimeout(() => {
        // スコア順にソート (AFF, YOUTUBE, INSTA, DESIGN, ASSISTANTの中から1位と2位を抽出)
        let sortedJobs = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
        
        let primaryKey = sortedJobs[0];
        let secondaryKey = sortedJobs[1];
        
        displayResult(jobResults[primaryKey], jobResults[secondaryKey], userAnimal, primaryKey);
    }, 2500);
}

function generateSynergyMessage(animal, primaryJob) {
    const animalTraits = {
        "ライオン": "完璧主義でリーダー気質のライオンさん。その「やるからには妥協しない」高い基準は、信頼が全ての副業において何よりの武器になります。",
        "チーター": "スピード感抜群のチーターさん。持ち前の「まずはやってみる」という軽やかな瞬発力があれば、情報の流れが速い今の時代で抜きん出ることができます。",
        "ペガサス": "直感豊かな天才肌のペガサスさん。自由な発想を活かして、あなたにしか作れない独自の世界観を形にすることで、唯一無二のファンを作れるはずです。",
        "ゾウ": "努力家で忍耐強いゾウさん。一度決めたらやり遂げる「圧倒的な継続力」があれば、多くの人が挫折する副業の壁も必ず乗り越えられます。",
        "サル": "楽しむ天才のサルさん。あなたが楽しみながら取り組む姿は、周囲を惹きつける大きな魅力になります。「好き」を仕事に変える才能はピカイチです。",
        "オオカミ": "独自の世界観を持つ個性派のオオカミさん。自分流を追求できる「こだわり」を活かせば、特定の分野で熱狂的なファンを作ることができます。",
        "コアラ": "効率重視の平和主義なコアラさん。無駄を省き「いかに楽に成果を出すか」を考える計算高さは、限られた時間のママ副業において最強の生存戦略になります。",
        "トラ": "頼れる親分肌のトラさん。全体を見る力と面倒見の良さを活かして、将来的にチームを率いたり、講師として人を導くポジションで大成するはずです。",
        "黒ヒョウ": "トレンドに敏感なオシャレさんの黒ヒョウさん。時代の先を読むスマートな感性を活かせば、常に「今、求められているもの」を的確に発信し続けられます。",
        "ひつじ": "人脈作りの達人なひつじさん。和を重んじ、人の相談に乗るのが上手なあなたは、コミュニティ内での活動やサポート業務で圧倒的な信頼を得られます。",
        "たぬき": "愛されキャラのたぬきさん。人の良いところを吸収して投影する素直さがあれば、どんなスキルも最短距離で自分のものにできるはずです。",
        "こじか": "安心感を大切にするピュアな心を持つこじかさん。一人ひとりと深く向き合う丁寧な関わりは、熱いファンを一人ずつ増やしていくビジネスに最適です。"
    };

    const trait = animalTraits[animal.name] || "素晴らしい個性を持つあなたなら、";
    
    return `${trait}\n\nそして、${primaryJob.job}という働き方は、そんなあなたの才能を最も効率よく「収益」に変えてくれるルートです。\n\nママは本当に時間がなくて大変ですよね。私も同じように悩み、子供との時間を確保するために試行錯誤してきました。だからこそ、あなたには無駄な遠回りをしてほしくないんです。\n\n「私にできるかな？」と不安にならなくて大丈夫。私がアドバイスしますし、同じように私と一緒に頑張っていきましょう！まずはこの一歩から。`;
}

function displayResult(primaryJob, secondaryJob, animal, primaryKey) {
    ui.animalIcon.textContent = animal.emoji;
    ui.animalName.textContent = animal.name;
    ui.animalDesc.textContent = animal.desc;

    // シナジーメッセージの生成
    ui.resultSynergy.textContent = generateSynergyMessage(animal, primaryJob);

    // 1位の適性を表示
    ui.resultJob.textContent = primaryJob.job;
    // 解説と収入目安を組み合わせて表示
    ui.resultJobDesc.textContent = primaryJob.reason + " " + primaryJob.income;
    
    // 2位の適性を表示
    ui.resultJobSub.textContent = secondaryJob.job;
    ui.resultJobSubDesc.textContent = secondaryJob.desc;

    // ロードマップの更新
    const roadmaps = {
        THREADS: ["発信する「ジャンル」を1つ決める", "誰に届けるか「コンセプト」を設計", "Threadsで1つ目の投稿をしてみる"],
        AFF: ["得意な「ジャンル」を1つ決める", "紹介する商品の「コンセプト」を設計", "1記事目のタイトルを考えてみる"],
        YOUTUBE: ["発信する「ジャンル」を1つ決める", "チャンネルの「コンセプト」を設計", "1本目の企画をスマホで撮影する"],
        INSTA: ["発信する「ジャンル」を1つ決める", "アカウントの「コンセプト」を設計", "1枚目の投稿画像をデザインしてみる"],
        DESIGN: ["挑戦する「分野」を1つ決める", "自分の「強み」をコンセプトに設計", "サンプルのポートフォリオを1つ作る"],
        ASSISTANT: ["自分にできる「得意」を整理する", "提供する「サービス内容」を設計", "募集案件を1つだけ探して応募する"]
    };
    
    const steps = roadmaps[primaryKey] || ["オプちゃに参加する", "自己紹介をしてみる", "毎日10分だけ作業する"];
    ui.resultRoadmap.innerHTML = steps.map((step, i) => `<li>${step}</li>`).join('');
    
    showScreen('result');
}

// Event Listeners
ui.startBtn.addEventListener('click', startDiagnosis);
ui.nextBtn.addEventListener('click', handleNext);
ui.prevBtn.addEventListener('click', handlePrev);
ui.restartBtn.addEventListener('click', () => {
    ui.year.value = '';
    ui.month.value = '';
    ui.day.value = '';
    showScreen('start');
});
