import type { Lesson } from '@/Components/MathLesson'

export const vectorInternalDivision: Lesson = {
    title: 'ベクトルの内分点で係数が逆になるのはなぜ？ 矢印と座標で理解',
    description: 'AP：PB＝2：1の点を、AからBへ進む割合で求めます。位置ベクトルと移動ベクトルの違い、内分点の公式、係数の対応、座標での検算を解説します。',
    category: 'ベクトル', minutes: 7,
    takeaway: 'AP：PB＝m：nなら、AからBまでのm/(m＋n)だけ進んだ点がPです。公式を忘れたら「出発点＋移動の何割か」で作り直せます。',
    sections: [
        { id: 'arrows', title: '点の位置と、点から点への移動を分ける', paragraphs: [
            '原点OからAへの位置ベクトルをa、Bへの位置ベクトルをbとします。AからBへ移動するベクトルはb−a。Aへ行ってからABへ進むとBに着くので、a＋AB＝bとなるためです。',
            'ABとBAは向きが逆なのでBA＝−ABです。Aの座標(1,2)、Bの座標(7,5)なら、移動ABは(6,3)。点の座標と移動の成分を混同しないようにします。',
        ], formula: ['AB = b−a', 'BA = a−b = −AB'] },
        { id: 'fraction', title: '2：1に内分するなら、Aから全体の2/3進む', paragraphs: [
            'AP：PB＝2：1なら、AB全体を3つに分け、Aから2つ分進めばPです。したがってOP＝OA＋(2/3)AB。ABをb−aに直すと、a＋(2/3)(b−a)＝(1/3)a＋(2/3)bになります。',
        ], diagram: { src: '/images/articles/vector-internal-division.svg', alt: '線分ABを3等分し、Aから2つ進んだ場所がP。AP：PB＝2：1で、PはBに近い。', caption: 'PがBに近いので、Bの位置ベクトルbに大きい係数2/3がつきます。' }, formula: ['OP = a＋2/3(b−a)', '= (a＋2b)/3'] },
        { id: 'general', title: '公式の係数が逆に見える理由', paragraphs: [
            '同じ計算をAP：PB＝m：nで行うと、OP＝a＋{m/(m＋n)}(b−a)＝(na＋mb)/(m＋n)です。Aの係数にはn、Bの係数にはmがつきます。m、nは正とします。',
            '「逆にかける」とだけ覚えるより、Aからm/(m＋n)進むと考えるほうが、比の向きを確かめられます。係数の和が1になり、両方が正なら点は線分の内側になります。',
        ], formula: ['AP：PB = m：n → OP = (na＋mb)/(m＋n)'] },
        { id: 'coordinates', title: '座標でも、各成分に同じ式を使う', paragraphs: [
            'A(1,2)、B(7,5)を2：1に内分するなら、P＝{A＋2B}/3＝((1＋14)/3,(2＋10)/3)＝(5,4)です。',
            '確認するとAPの移動は(4,2)、PBの移動は(2,1)で、AP＝2PBになっています。AとBを逆に読んでP(3,3)にすると、比が1：2になってしまいます。外分は線分の外の点なので、この内分の公式へそのまま正の比を入れて扱わないでください。',
        ] },
    ],
    exercises: [
        { question: 'A(0,0)、B(6,3)の中点Mは？', answer: '1：1の内分なのでM＝(A＋B)/2＝(3,3/2)です。' },
        { question: 'A(1,2)、B(7,5)をAP：PB＝1：2に内分するPは？', answer: 'P＝(2A＋B)/3＝((2＋7)/3,(4＋5)/3)＝(3,3)。AからABの1/3だけ進んだ点です。' },
        { question: 'AP：PB＝3：1のとき、OPをa、bで表そう。', answer: '(a＋3b)/4。PはB寄りなのでbの係数が3/4と大きくなります。' },
    ],
    related: [{ href: '/articles/similarity-ratio', title: '対応する長さと比を整理する' }, { href: '/articles/linear-function-slope', title: '2点の座標の差を読む' }],
    practice: '公式に入れる前に、A・P・Bの順に点を描き、Pがどちらに近いかを予想します。求めた座標からAPとPBの移動を計算し、比が一致するかまで確かめましょう。',
}
