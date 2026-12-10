import type { Lesson } from '@/Components/MathLesson'

export const sineCosineLaw: Lesson = {
    title: '正弦定理と余弦定理の使い分け｜わかっている辺と角の組み合わせで選ぶ',
    description: '正弦定理a/sinA＝2Rと余弦定理a²＝b²＋c²−2bc cosAを、わかっている辺と角の組み合わせから使い分けます。外接円の半径、3辺から角を求める問題、三平方の定理とのつながり、三角形の面積の公式まで例題で解説します。',
    category: '正弦定理・余弦定理', minutes: 9,
    takeaway: '向かい合う「辺と角」のペアが1組わかっていれば正弦定理、2辺とその間の角、または3辺がわかっていれば余弦定理。何がわかっているかを図に書き込んでから選びます。',
    sections: [
        { id: 'sine', title: '正弦定理：辺と向かいの角のsinの比は、どれも同じ', paragraphs: [
            '△ABCで、角Aの向かいの辺をa、角Bの向かいの辺をb、角Cの向かいの辺をcとすると、a/sinA＝b/sinB＝c/sinC＝2Rが成り立ちます。Rは外接円の半径です。',
            'A＝30°、a＝5なら、2R＝5÷sin30°＝5÷(1/2)＝10なので R＝5。さらにB＝45°なら、b＝2R×sinB＝10×(√2/2)＝5√2と求められます。',
        ], diagram: { src: '/images/articles/sine-cosine-law.svg', alt: '外接円に内接する三角形ABC。各頂点の向かい側に辺a、b、cを示した図。', caption: '角Aの向かい側にあるのが辺a。向かい合うペアを確かめてから公式に入れます。' },
        formula: ['a/sinA ＝ b/sinB ＝ c/sinC ＝ 2R', 'b ＝ 10 × sin45° ＝ 5√2'] },
        { id: 'cosine', title: '余弦定理：2辺とその間の角から、残りの辺を出す', paragraphs: [
            'b＝3、c＝5、A＝60°なら、a²＝b²＋c²−2bc cosA＝9＋25−2×3×5×(1/2)＝19 なので、a＝√19 です。',
            'A＝90°ならcos90°＝0なので、a²＝b²＋c²という三平方の定理になります。余弦定理は、三平方の定理を直角でない三角形にも使えるように広げた式だと読めます。',
        ], formula: ['a² ＝ b² ＋ c² − 2bc cosA', 'a² ＝ 9 ＋ 25 − 15 ＝ 19'] },
        { id: 'angle', title: '3辺がわかれば、余弦定理を変形して角を出す', paragraphs: [
            'a＝7、b＝5、c＝3のとき、cosA＝(b²＋c²−a²)/2bc＝(25＋9−49)/30＝−15/30＝−1/2。0°＜A＜180°なので A＝120°です。',
            'cosAが負なら鈍角、0なら直角、正なら鋭角です。いちばん長い辺の向かいの角を調べると、三角形の形がわかります。',
        ], formula: ['cosA ＝ (b² ＋ c² − a²)/2bc ＝ −1/2', 'A ＝ 120°'] },
        { id: 'area', title: '2辺とその間の角から、面積も出せる', paragraphs: [
            '△ABCの面積は S＝(1/2)bc sinA です。b＝3、c＝5、A＝60°なら、S＝(1/2)×3×5×(√3/2)＝15√3/4 です。',
            '辺ABを底辺とみると、高さは b sinA です。中学で学んだ「底辺×高さ÷2」と同じ式だとわかります。余弦定理で辺を、面積の公式で面積を、と組み合わせて使う問題がよく出ます。',
        ], formula: ['S ＝ (1/2) bc sinA ＝ 15√3/4'] },
    ],
    exercises: [
        { question: 'a＝6、A＝45°の三角形の外接円の半径Rは？', answer: '2R＝6÷(√2/2)＝12/√2＝6√2 なので、R＝3√2。' },
        { question: 'b＝4、c＝6、A＝120°のとき、aは？', answer: 'a²＝16＋36−2×4×6×(−1/2)＝52＋24＝76。a＝√76＝2√19。' },
        { question: '3辺が5、7、8の三角形で、長さ7の辺の向かいの角は？', answer: 'cos＝(5²＋8²−7²)/(2×5×8)＝40/80＝1/2なので、60°。' },
    ],
    related: [
        { href: '/articles/trigonometric-ratios', title: 'sin・cos・tanの基本' },
        { href: '/articles/unit-circle', title: '90°を超える角のsin・cos' },
        { href: '/articles/pythagorean-theorem', title: '余弦定理のもとになる三平方の定理' },
    ],
    practice: '問題を読んだら三角形をかき、わかっている辺と角に印をつけてください。「向かい合うペアがある→正弦定理」「2辺と間の角、または3辺→余弦定理」と確認してから選ぶと、公式の取り違えが減ります。',
}
