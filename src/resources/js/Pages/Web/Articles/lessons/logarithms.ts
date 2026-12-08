import type { Lesson } from '@/Components/MathLesson'

export const logarithms: Lesson = {
    title: 'logは何を表している？ 対数を「何乗？」から理解する',
    description: 'log₂8＝3を指数へ翻訳するところから、対数の計算へ。真数条件、積が和になる理由、底の変換、対数方程式で余分な解を除く方法を説明します。',
    category: '対数', minutes: 8,
    takeaway: 'log_a bは「aを何乗するとbになるか」という数です。底a＞0、a≠1、真数b＞0という条件を、計算を始める前に確認します。',
    sections: [
        { id: 'translation', title: 'log₂8＝3は、2³＝8と同じ内容', paragraphs: [
            '2を何乗したら8になるか。答えは3なのでlog₂8＝3です。対数は、底2や真数8の別名ではなく「指数3」を答える記号です。',
            '同様にlog₃9＝2、log₂(1/4)＝−2、log₅1＝0。真数が分数でも、0より大きければ対数を考えられます。負になることがあるのは対数の値で、真数を負にしてよいという意味ではありません。',
        ], diagram: { src: '/images/articles/logarithm.svg', alt: '指数の式2³＝8の、底2・指数3・結果8を、対数の式log₂8＝3と対応づける。', caption: '指数では「結果は何か」、対数では「何乗したか」を尋ねています。' }, formula: ['log_a b = c ⇔ a^c = b'] },
        { id: 'product', title: '積が和になるのは、指数を足すから', paragraphs: [
            '2³×2²＝2⁵なので、8×4＝32を「何乗？」で見ると3＋2＝5です。これがlog₂(8×4)＝log₂8＋log₂4となる理由です。',
            '一般に、正のM、Nに対してlog_a(MN)＝log_a M＋log_a N。割り算は指数の引き算、累乗は指数の掛け算へ対応します。',
        ], formula: ['log_a(MN) = log_a M＋log_a N', 'log_a(M/N) = log_a M−log_a N'], after: '真数の足し算を分ける法則はありません。log₂(8＋4)＝log₂12であり、log₂8＋log₂4＝5とは違う値です。' },
        { id: 'domain', title: '真数条件は、元の式にある全部のlogで調べる', paragraphs: [
            'log₂(x−1)＋log₂(x−3)＝3なら、まずx−1＞0かつx−3＞0よりx＞3です。まとめるとlog₂{(x−1)(x−3)}＝3、積は8とわかります。',
            '(x−1)(x−3)＝8を解くとx²−4x−5＝0よりx＝5、−1。ただし−1は真数条件x＞3を満たしません。答えはx＝5だけです。',
        ], formula: ['真数条件：x＞3', '(x−1)(x−3) = 2³ = 8', '(x−5)(x＋1) = 0 → 条件より x = 5'], after: '積だけが正でも、元の各真数が負なら対数は定義されません。式をまとめる前に条件を書いておく理由がここにあります。' },
        { id: 'base-change', title: '底が違うときは、同じ底へそろえられる', paragraphs: [
            '底の変換公式はlog_a b＝(log_c b)/(log_c a)です。aとcは0より大きく1以外、bは正という条件で使います。例えばlog₄8＝log₂8/log₂4＝3/2。4^(3/2)＝8なので確認できます。',
            '底をそろえる目的は、指数の知識や計算しやすい値に戻すことです。公式の分母に真数bではなく、元の底aが来ることを確かめましょう。',
        ] },
    ],
    exercises: [
        { question: 'log₃(1/9)はいくつ？', answer: '3^(−2)＝1/9なので−2です。真数1/9は正です。' },
        { question: 'log₂8＋log₂4を、1つの対数にまとめよう。', answer: 'log₂(8×4)＝log₂32＝5。和ではなく積を真数にします。' },
        { question: 'log₃(x−2)＝2を解こう。', answer: '真数条件はx＞2。x−2＝3²＝9よりx＝11。条件も満たします。' },
    ],
    related: [{ href: '/articles/exponent-laws', title: '対数の公式の土台、指数法則' }, { href: '/articles/factorization-area', title: '対数方程式に出てくる因数分解' }],
    practice: 'logの値で迷うときは、必ず「底の何乗＝真数」の式へ戻しましょう。方程式では、最初に真数条件を書き、最後に候補の解をその条件へ戻して確認します。',
}
