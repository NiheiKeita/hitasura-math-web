export type Grade = '中1' | '中2' | '中3' | '高校' | '学習ガイド'

export type Article = {
    title: string
    subtitle: string
    description: string
    href: string
    badge: string
    readTime: string | number
    keywords: ReadonlyArray<string>
}

export type StudyArticle = Article & { grade: Grade; topic: string }

const existingTopics: Record<string, { grade: Grade; topic: string }> = {
    'fraction-division': { grade: '中1', topic: '計算の基礎' },
    'fraction-reduction-vs-common-denominator': { grade: '中1', topic: '計算の基礎' },
    'gcd-basics': { grade: '中1', topic: '計算の基礎' },
    'lcm-basics': { grade: '中1', topic: '計算の基礎' },
    'gcd-vs-lcm': { grade: '中1', topic: '計算の基礎' },
    'prime-factorization-study': { grade: '中1', topic: '計算の基礎' },
    'factorization-area': { grade: '中3', topic: '式の計算' },
    'factorization-study': { grade: '中3', topic: '式の計算' },
    'factorization-vs-expansion': { grade: '中3', topic: '式の計算' },
    'factorization-vs-prime-factorization': { grade: '中3', topic: '式の計算' },
    'derivative-meaning': { grade: '高校', topic: '微分・積分' },
    'integral-signed-area': { grade: '高校', topic: '微分・積分' },
    'differential-study': { grade: '高校', topic: '微分・積分' },
    'integration-study': { grade: '高校', topic: '微分・積分' },
    'differential-vs-integration': { grade: '高校', topic: '微分・積分' },
}

export const classifyExistingArticles = (articles: ReadonlyArray<Article>): StudyArticle[] =>
    articles.map((article) => ({
        ...article,
        ...(existingTopics[article.href.split('/').pop() ?? ''] ?? { grade: '学習ガイド', topic: '学習ガイド' }),
    }))

export const learningPaths = [
    { title: '方程式の途中で手が止まる', steps: [
        { title: '符号の計算', slug: 'negative-multiplication' },
        { title: '移項の理由', slug: 'equation-transposition' },
        { title: '文章から式へ', slug: 'equation-word-problems' },
        { title: '連立方程式', slug: 'simultaneous-equations' },
    ] },
    { title: 'グラフと式がつながらない', steps: [
        { title: '比例と反比例', slug: 'proportion-inverse' },
        { title: '傾きと切片', slug: 'linear-function-slope' },
        { title: '2直線の交点', slug: 'linear-intersection' },
    ] },
    { title: '図形で長さを求めたい', steps: [
        { title: '平方根', slug: 'square-roots' },
        { title: '三平方の定理', slug: 'pythagorean-theorem' },
        { title: '三角比', slug: 'trigonometric-ratios' },
        { title: '単位円', slug: 'unit-circle' },
    ] },
    { title: '二次関数を最初から確認したい', steps: [
        { title: '展開と因数分解', slug: 'factorization-vs-expansion' },
        { title: '平方完成', slug: 'completing-square' },
        { title: '最大・最小', slug: 'quadratic-max-min' },
        { title: '判別式', slug: 'quadratic-discriminant' },
    ] },
    { title: '確率で何を数えるか迷う', steps: [
        { title: '同じ起こりやすさ', slug: 'probability-basics' },
        { title: '順列と組合せ', slug: 'permutations-combinations' },
        { title: '条件付き確率', slug: 'conditional-probability' },
    ] },
    { title: '指数・対数・数列をつなげたい', steps: [
        { title: '指数法則', slug: 'exponent-laws' },
        { title: '対数の意味', slug: 'logarithms' },
        { title: '等差・等比数列', slug: 'arithmetic-geometric-sequences' },
    ] },
] as const

export const studyArticles: ReadonlyArray<StudyArticle> = [
    {
        "title": "マイナス×マイナスはなぜプラス？ 符号を丸暗記する前に",
        "subtitle": "正負の数",
        "description": "負の数どうしの積が正になる理由を、数の並びと分配法則で確かめます。−3²と(−3)²の違い、引き算の括弧、計算する順番も例題で整理します。",
        "href": "/articles/negative-multiplication",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "符号",
            "正負の数",
            "マイナス",
            "累乗"
        ],
        "grade": "中1",
        "topic": "計算の基礎"
    },
    {
        "title": "移項すると符号が変わるのはなぜ？ 方程式を天びんで考える",
        "subtitle": "一次方程式",
        "description": "方程式の移項を「両辺に同じ操作をする」ことから説明します。3x＋5＝17、負の係数、分数の方程式を途中式つきで解き、代入による確認まで練習します。",
        "href": "/articles/equation-transposition",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "移項",
            "符号",
            "一次方程式",
            "分母"
        ],
        "grade": "中1",
        "topic": "方程式・不等式"
    },
    {
        "title": "連立方程式の加減法がわからない｜なぜ式ごと足したり引いたりできる？",
        "subtitle": "連立方程式",
        "description": "連立方程式を買い物の合計から考えます。消す文字の決め方、係数をそろえる手順、式全体を引くときの符号、代入法との使い分けを解説します。",
        "href": "/articles/simultaneous-equations",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "連立",
            "加減法",
            "代入法",
            "消去"
        ],
        "grade": "中2",
        "topic": "方程式・不等式"
    },
    {
        "title": "数学の文章題で式が立てられないとき｜x・単位・等しい量の見つけ方",
        "subtitle": "方程式の文章題",
        "description": "「何をxにする？」「どこを等号で結ぶ？」を、代金と速さの文章題で解説。表に書く順番、単位のそろえ方、出た答えを問題文で確かめる方法を紹介します。",
        "href": "/articles/equation-word-problems",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "文章題",
            "式が立てられない",
            "速さ",
            "単位",
            "代金"
        ],
        "grade": "中1",
        "topic": "方程式・不等式"
    },
    {
        "title": "比例と反比例の見分け方｜増える・減るだけで決めない",
        "subtitle": "比例・反比例",
        "description": "比例はy/x、反比例はxyが一定。表・式・グラフをつないで説明し、右下がりの比例や、比例ではない一次関数を見分ける練習をします。",
        "href": "/articles/proportion-inverse",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "比例",
            "反比例",
            "表",
            "グラフ"
        ],
        "grade": "中1",
        "topic": "関数"
    },
    {
        "title": "一次関数の傾きと切片がわからない｜y＝ax＋bをグラフとつなぐ",
        "subtitle": "一次関数",
        "description": "傾きはy/xではなく増加量の比。y＝2x＋1のグラフ、2点から式を求める問題、負の傾きと分数の傾きを順に解説します。",
        "href": "/articles/linear-function-slope",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "一次関数",
            "傾き",
            "切片",
            "変化の割合"
        ],
        "grade": "中2",
        "topic": "関数"
    },
    {
        "title": "一次関数の交点の求め方｜なぜ2つの式を連立するの？",
        "subtitle": "一次関数",
        "description": "グラフの交点では何が同じなのかを図解。y＝2x＋1とy＝−x＋7の交点、料金プランの比較、平行で交わらない場合を解説します。",
        "href": "/articles/linear-intersection",
        "badge": "図解と例題",
        "readTime": 6,
        "keywords": [
            "交点",
            "一次関数",
            "料金",
            "連立"
        ],
        "grade": "中2",
        "topic": "関数"
    },
    {
        "title": "平方根とルートの違い｜√9は±3？ 根号の計算で迷うところを整理",
        "subtitle": "平方根",
        "description": "9の平方根と√9の違いを、正方形の一辺と方程式で説明します。√12の簡単化、足せるルートの条件、√(a²)と絶対値、有理化を例題で確かめます。",
        "href": "/articles/square-roots",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "ルート",
            "√",
            "平方根",
            "有理化",
            "根号"
        ],
        "grade": "中3",
        "topic": "計算の基礎"
    },
    {
        "title": "三平方の定理はどの辺を2乗する？ 斜辺の見つけ方から図解",
        "subtitle": "三平方の定理",
        "description": "a²＋b²＝c²のcはどこかを、正方形の面積で確認します。短い辺を求める引き算、座標上の距離、直角三角形かどうかの判定も練習します。",
        "href": "/articles/pythagorean-theorem",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "三平方",
            "ピタゴラス",
            "斜辺",
            "長さ",
            "距離"
        ],
        "grade": "中3",
        "topic": "図形"
    },
    {
        "title": "相似比と面積比・体積比が違うのはなぜ？ 2乗・3乗を図で確認",
        "subtitle": "相似",
        "description": "辺が2倍なら面積4倍、体積8倍になる理由を図解。対応する辺の見つけ方、相似な三角形の長さ、面積比から相似比へ戻す問題を解説します。",
        "href": "/articles/similarity-ratio",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "相似",
            "面積比",
            "体積比",
            "対応"
        ],
        "grade": "中3",
        "topic": "図形"
    },
    {
        "title": "円周角と中心角の見分け方｜どの弧を見ているかで考える",
        "subtitle": "円周角",
        "description": "円周角の定理を、頂点と弧の位置から図解。中心角の半分になる理由、直径に対する90°、同じ弧に対する円周角を使う問題を解説します。",
        "href": "/articles/circle-angles",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "円周角",
            "中心角",
            "角度",
            "円",
            "直径"
        ],
        "grade": "中3",
        "topic": "図形"
    },
    {
        "title": "確率の「同様に確からしい」がわからない｜サイコロの和を数えてはいけない理由",
        "subtitle": "確率の基本",
        "description": "確率の分母に何を数えるかを、2個のサイコロの表で確認します。樹形図の重複、少なくとも1回の考え方、実験の結果と理論値の違いも解説します。",
        "href": "/articles/probability-basics",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "確率",
            "同様に確からしい",
            "サイコロ",
            "樹形図",
            "少なくとも"
        ],
        "grade": "中2",
        "topic": "確率・場合の数"
    },
    {
        "title": "平方完成は何のためにする？ 半分にして2乗する理由を面積図で解説",
        "subtitle": "二次関数",
        "description": "x²＋6x＋5を(x＋3)²−4へ直す理由を図解。足した9を引く仕組み、先頭の係数が2の式、負の係数、頂点の読み取りを練習します。",
        "href": "/articles/completing-square",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "平方完成",
            "二次関数",
            "頂点",
            "半分"
        ],
        "grade": "高校",
        "topic": "関数"
    },
    {
        "title": "二次関数の最大値・最小値｜頂点が定義域の外にあるときは？",
        "subtitle": "二次関数",
        "description": "y＝(x−2)²＋1を使い、頂点と区間の位置関係を図解。両端を比べる理由、頂点が範囲外の場合、上に凸の関数、最大値が存在しない区間を説明します。",
        "href": "/articles/quadratic-max-min",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "最大値",
            "最小値",
            "二次関数",
            "定義域",
            "軸"
        ],
        "grade": "高校",
        "topic": "関数"
    },
    {
        "title": "判別式Dは何を判別する？ D＞0・D＝0・D＜0とグラフの関係",
        "subtitle": "二次方程式",
        "description": "b²−4acが実数解の個数を決める理由を解の公式から説明。重解、x軸との交点、文字を含む式の条件、一次式になってしまう場合の注意をまとめます。",
        "href": "/articles/quadratic-discriminant",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "判別式",
            "D",
            "実数解",
            "重解",
            "二次方程式"
        ],
        "grade": "高校",
        "topic": "方程式・不等式"
    },
    {
        "title": "不等式をマイナスで割るとなぜ向きが変わる？ 数直線で理解する",
        "subtitle": "不等式",
        "description": "2＜5を−1倍すると何が起こるかを数直線で図解。一次不等式、連立不等式、分数の不等式、0を含むかどうかの読み取りを解説します。",
        "href": "/articles/inequality-sign",
        "badge": "図解と例題",
        "readTime": 6,
        "keywords": [
            "不等式",
            "不等号",
            "向き",
            "負の数",
            "範囲"
        ],
        "grade": "高校",
        "topic": "方程式・不等式"
    },
    {
        "title": "sin・cos・tanはどの辺を割る？ 三角比を角度から見分ける",
        "subtitle": "三角比",
        "description": "三角比を「向かい・隣・斜辺」で図解。角度を変えたときの辺の呼び方、30°・45°・60°の値、木の高さを求める例題、計算の確認方法を解説します。",
        "href": "/articles/trigonometric-ratios",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "三角比",
            "sin",
            "cos",
            "tan",
            "サイン",
            "コサイン",
            "タンジェント"
        ],
        "grade": "高校",
        "topic": "三角比・三角関数"
    },
    {
        "title": "単位円でsin・cosの符号を読む｜120°・210°とラジアンの考え方",
        "subtitle": "三角関数",
        "description": "三角関数を単位円上の座標として図解。cosが横、sinが縦になる理由、象限の符号、180°−θ、弧度法、sinθ＝1/2の解の見つけ方を説明します。",
        "href": "/articles/unit-circle",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "単位円",
            "三角関数",
            "ラジアン",
            "弧度法",
            "sin",
            "cos",
            "tan"
        ],
        "grade": "高校",
        "topic": "三角比・三角関数"
    },
    {
        "title": "指数法則で足すのはいつ？ 0乗・マイナス乗・分数乗の理由",
        "subtitle": "指数",
        "description": "a^m×a^nと(a^m)^nの違いを、掛け算の個数から説明します。指数0・負の指数・分数指数の意味と、底が異なる場合の注意を例題で整理します。",
        "href": "/articles/exponent-laws",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "指数法則",
            "0乗",
            "マイナス乗",
            "分数乗",
            "累乗"
        ],
        "grade": "高校",
        "topic": "指数・対数"
    },
    {
        "title": "logは何を表している？ 対数を「何乗？」から理解する",
        "subtitle": "対数",
        "description": "log₂8＝3を指数へ翻訳するところから、対数の計算へ。真数条件、積が和になる理由、底の変換、対数方程式で余分な解を除く方法を説明します。",
        "href": "/articles/logarithms",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "log",
            "対数",
            "底の変換",
            "真数条件",
            "ログ"
        ],
        "grade": "高校",
        "topic": "指数・対数"
    },
    {
        "title": "順列Pと組合せCの見分け方｜同じ人を選んで、役割が変わる？",
        "subtitle": "場合の数",
        "description": "5人から2人の委員と、委員長・副委員長を選ぶ問題を比較。なぜr!で割るか、積の法則と和の法則、重複を許す場合や同じ文字を含む並べ方も解説します。",
        "href": "/articles/permutations-combinations",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "順列",
            "組合せ",
            "P",
            "C",
            "場合の数",
            "重複"
        ],
        "grade": "高校",
        "topic": "確率・場合の数"
    },
    {
        "title": "条件付き確率は分母をどこまで絞る？ 「AかつB」との違いを表で理解",
        "subtitle": "条件付き確率",
        "description": "30人の2つの属性を表にして、P(A|B)とP(A∩B)を区別します。くじを戻さない場合、条件の順序、独立と排反の違いを具体例で説明します。",
        "href": "/articles/conditional-probability",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "条件付き確率",
            "独立",
            "排反",
            "くじ",
            "分母"
        ],
        "grade": "高校",
        "topic": "確率・場合の数"
    },
    {
        "title": "等差数列と等比数列の公式はなぜn−1？ 一般項と和をつなぐ",
        "subtitle": "数列",
        "description": "初項から第n項までの移動がn−1回になる理由を図解。公差と公比、等差数列の和、等比数列の和の導き方、r＝1の例外を解説します。",
        "href": "/articles/arithmetic-geometric-sequences",
        "badge": "図解と例題",
        "readTime": 8,
        "keywords": [
            "数列",
            "等差",
            "等比",
            "一般項",
            "和",
            "n-1"
        ],
        "grade": "高校",
        "topic": "数列・ベクトル"
    },
    {
        "title": "ベクトルの内分点で係数が逆になるのはなぜ？ 矢印と座標で理解",
        "subtitle": "ベクトル",
        "description": "AP：PB＝2：1の点を、AからBへ進む割合で求めます。位置ベクトルと移動ベクトルの違い、内分点の公式、係数の対応、座標での検算を解説します。",
        "href": "/articles/vector-internal-division",
        "badge": "図解と例題",
        "readTime": 7,
        "keywords": [
            "ベクトル",
            "内分点",
            "位置ベクトル",
            "座標",
            "比"
        ],
        "grade": "高校",
        "topic": "数列・ベクトル"
    }
]
