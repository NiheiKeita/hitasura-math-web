import registry from '../../data/articles.json'

export type Grade = '小学' | '中1' | '中2' | '中3' | '高校' | '学習ガイド'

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
        { title: '解の公式', slug: 'quadratic-formula' },
        { title: '最大・最小', slug: 'quadratic-max-min' },
        { title: '判別式', slug: 'quadratic-discriminant' },
    ] },
    { title: '確率で何を数えるか迷う', steps: [
        { title: '同じ起こりやすさ', slug: 'probability-basics' },
        { title: '順列と組合せ', slug: 'permutations-combinations' },
        { title: '条件付き確率', slug: 'conditional-probability' },
        { title: '期待値', slug: 'expected-value' },
    ] },
    { title: '割合・速さの文章題が苦手', steps: [
        { title: '割合と百分率', slug: 'percentage-ratio' },
        { title: '速さ・時間・道のり', slug: 'speed-distance-time' },
        { title: '文字式の表し方', slug: 'algebraic-expression-rules' },
        { title: '文章から式へ', slug: 'equation-word-problems' },
    ] },
    { title: 'データの読み取りに自信がない', steps: [
        { title: '平均値・中央値・最頻値', slug: 'mean-median-mode' },
        { title: '四分位数と箱ひげ図', slug: 'box-plot-quartiles' },
        { title: '分散と標準偏差', slug: 'variance-standard-deviation' },
    ] },
    { title: '三角関数を先へ進めたい', steps: [
        { title: '正弦定理と余弦定理', slug: 'sine-cosine-law' },
        { title: '弧度法（ラジアン）', slug: 'radian' },
        { title: '加法定理', slug: 'trig-addition-formula' },
    ] },
    { title: '指数・対数・数列をつなげたい', steps: [
        { title: '指数法則', slug: 'exponent-laws' },
        { title: '対数の意味', slug: 'logarithms' },
        { title: '等差・等比数列', slug: 'arithmetic-geometric-sequences' },
    ] },
] as const

export type RegistryArticle = {
    slug: string
    title: string
    headline: string
    subtitle: string
    description: string
    badge: string
    readTime: string | number
    keywords: ReadonlyArray<string>
    grade: Grade
    topic: string
    listing: 'catalog' | 'i18n'
    published: string
    updated: string
}

/** すべての記事のメタデータ。サーバー側（ルーティング・sitemap・meta タグ）も同じ JSON を読む。 */
export const articleRegistry = registry as ReadonlyArray<RegistryArticle>

export const studyArticles: ReadonlyArray<StudyArticle> = articleRegistry
    .filter((article) => article.listing === 'catalog')
    .map(({ title, subtitle, description, slug, badge, readTime, keywords, grade, topic }) => ({
        title, subtitle, description, href: `/articles/${slug}`, badge, readTime, keywords, grade, topic,
    }))
