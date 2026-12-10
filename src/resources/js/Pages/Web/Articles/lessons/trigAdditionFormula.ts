import type { Lesson } from '@/Components/MathLesson'

export const trigAdditionFormula: Lesson = {
    title: '三角関数の加法定理の使い方｜sin75°を求め、2倍角の公式へつなげる',
    description: '加法定理sin(α＋β)、cos(α＋β)、tan(α＋β)の形を整理し、sin75°やcos15°を30°・45°の値から求めます。符号が入れ替わるcosの式の確かめ方、α＝βとおいて2倍角の公式を作る流れも例題で解説します。',
    category: '加法定理', minutes: 8,
    takeaway: '加法定理は、知っている角（30°、45°、60°など）の三角関数から、それ以外の角の値を作る道具です。sinは「sin cos ＋ cos sin」、cosは「cos cos − sin sin」で、cosのほうは符号が逆になります。',
    sections: [
        { id: 'formula', title: '加法定理の4つの式', paragraphs: [
            'sin(α＋β)＝sinα cosβ＋cosα sinβ、cos(α＋β)＝cosα cosβ−sinα sinβ です。βを−βに置き換えると、sin(α−β)＝sinα cosβ−cosα sinβ、cos(α−β)＝cosα cosβ＋sinα sinβ が得られます。',
            'cosの式は、和のときにマイナス、差のときにプラスと逆になるのが特徴です。不安なときはα＝β＝45°を入れてみます。cos90°＝0なので、(√2/2)(√2/2)−(√2/2)(√2/2)＝0となるマイナスの式が正しいとわかります。',
        ], formula: ['sin(α ± β) ＝ sinα cosβ ± cosα sinβ', 'cos(α ± β) ＝ cosα cosβ ∓ sinα sinβ'] },
        { id: 'sin75', title: 'sin75°を、45°＋30°として求める', paragraphs: [
            'sin75°＝sin(45°＋30°)＝sin45°cos30°＋cos45°sin30°＝(√2/2)(√3/2)＋(√2/2)(1/2)＝(√6＋√2)/4 です。',
            'cos15°も、cos(45°−30°)＝cos45°cos30°＋sin45°sin30°＝(√6＋√2)/4 となります。75°と15°は足して90°なので、sin75°＝cos15°となるのも納得できます。',
        ], formula: ['sin75° ＝ (√6 ＋ √2)/4 ≒ 0.966', 'cos15° ＝ (√6 ＋ √2)/4'] },
        { id: 'tan', title: 'tanの加法定理は、sinとcosの割り算から', paragraphs: [
            'tan(α＋β)＝(tanα＋tanβ)/(1−tanα tanβ) です。sin(α＋β)/cos(α＋β)の分子と分母を、cosα cosβで割ると導けます。',
            'tan75°＝(tan45°＋tan30°)/(1−tan45°tan30°)＝(1＋1/√3)/(1−1/√3)。分子と分母に√3をかけて(√3＋1)/(√3−1)、有理化して (√3＋1)²/2＝(4＋2√3)/2＝2＋√3 です。',
        ], formula: ['tan(α ＋ β) ＝ (tanα ＋ tanβ)/(1 − tanα tanβ)', 'tan75° ＝ 2 ＋ √3'] },
        { id: 'double', title: 'α＝βとおくと、2倍角の公式になる', paragraphs: [
            'sin(α＋α)＝2sinα cosα、cos(α＋α)＝cos²α−sin²α です。sin²α＋cos²α＝1を使うと、cos2α＝2cos²α−1＝1−2sin²α とも書けます。',
            '2倍角の公式を別に丸暗記しなくても、加法定理から1行で作れます。sin2αやcos2αを含む方程式では、どの形に直すと1種類の三角関数にそろうかを考えて選びます。',
        ], formula: ['sin2α ＝ 2sinα cosα', 'cos2α ＝ cos²α − sin²α ＝ 2cos²α − 1 ＝ 1 − 2sin²α'] },
    ],
    exercises: [
        { question: 'cos75°を求めよう。', answer: 'cos(45°＋30°)＝cos45°cos30°−sin45°sin30°＝(√6−√2)/4。' },
        { question: 'sin105°を求めよう。', answer: 'sin(60°＋45°)＝(√3/2)(√2/2)＋(1/2)(√2/2)＝(√6＋√2)/4。' },
        { question: 'sinα＝3/5（0°＜α＜90°）のとき、sin2αとcos2αは？', answer: 'cosα＝4/5。sin2α＝2×(3/5)×(4/5)＝24/25、cos2α＝1−2×(3/5)²＝1−18/25＝7/25。' },
    ],
    related: [
        { href: '/articles/unit-circle', title: '単位円で見るsin・cosの値' },
        { href: '/articles/radian', title: '弧度法（ラジアン）と角の換算' },
        { href: '/articles/sine-cosine-law', title: '正弦定理と余弦定理の使い分け' },
    ],
    practice: '加法定理を使う前に、求めたい角を「30°、45°、60°などの和か差」に分ける方法を書き出してください。答えが出たら、単位円や電卓で値がおよそ合っているか（sin75°≒0.97など）を確かめましょう。',
}
