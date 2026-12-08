import React from 'react'
import ArticleLayout from '@/Components/ArticleLayout'
import ArticleCta from '@/Components/ArticleCta'

export type Lesson = {
    title: string
    description: string
    category: string
    minutes: number
    takeaway: string
    sections: {
        id: string
        title: string
        paragraphs: string[]
        formula?: string[]
        after?: string
        diagram?: { src: string; alt: string; caption: string }
    }[]
    exercises: { question: string; answer: string }[]
    related: { href: string; title: string }[]
    practice: string
}

type Props = { lesson: Lesson }

export const LessonBody = React.memo<Props>(function LessonBody({ lesson }) {
    return (
        <div lang="ja" className="space-y-10 leading-loose text-slate-700">
            <aside className="rounded-2xl border-l-4 border-teal-600 bg-teal-50 p-5">
                <p className="text-sm font-bold text-teal-800">まず押さえること</p>
                <p className="mt-2">{lesson.takeaway}</p>
            </aside>
            <nav aria-label="この記事の目次" className="rounded-2xl bg-slate-50 p-5">
                <p className="font-bold text-slate-900">この記事でわかること</p>
                <ol className="mt-3 list-inside list-decimal space-y-2">
                    {lesson.sections.map((section) => (
                        <li key={section.id}>
                            <a className="text-blue-900 underline underline-offset-4" href={`#${section.id}`}>{section.title}</a>
                        </li>
                    ))}
                    <li><a className="text-blue-900 underline underline-offset-4" href="#practice">自分で解いて確かめる</a></li>
                </ol>
            </nav>
            {lesson.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                    <h2 className="text-2xl font-bold leading-snug text-slate-900">{section.title}</h2>
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.diagram ? (
                        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 md:p-6">
                            <img src={section.diagram.src} alt={section.diagram.alt} width={720} height={440} loading="lazy" className="h-auto w-full" />
                            <figcaption className="mt-3 text-sm leading-relaxed text-slate-600">{section.diagram.caption}</figcaption>
                            <a href={section.diagram.src} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-blue-900 underline underline-offset-4">図を大きく見る（別タブ）</a>
                        </figure>
                    ) : null}
                    {section.formula ? (
                        <div className="space-y-2 rounded-xl bg-slate-50 p-5 text-lg font-semibold leading-relaxed text-blue-950">
                            {section.formula.map((line) => <p key={line} className="break-words">{line}</p>)}
                        </div>
                    ) : null}
                    {section.after ? <p>{section.after}</p> : null}
                </section>
            ))}
            <section id="practice" className="scroll-mt-24 space-y-5">
                <h2 className="text-2xl font-bold text-slate-900">自分で解いて確かめる</h2>
                <p>答えを開く前に、途中の式と「なぜその操作をしたか」を紙に書いてみてください。</p>
                {lesson.exercises.map((exercise, index) => (
                    <div key={exercise.question} className="rounded-2xl border border-slate-200 p-5">
                        <h3 className="font-bold text-slate-900">問{index + 1}：{exercise.question}</h3>
                        <details className="mt-3">
                            <summary className="cursor-pointer text-blue-900 underline underline-offset-4">答えと考え方を見る</summary>
                            <p className="mt-3 whitespace-pre-line">{exercise.answer}</p>
                        </details>
                    </div>
                ))}
            </section>
            <section className="space-y-4 rounded-2xl bg-teal-50 p-6">
                <h2 className="text-xl font-bold text-slate-900">次は、数字を変えて解いてみる</h2>
                <p>{lesson.practice}</p>
                <p>途中で迷ったら、速さよりも理由の確認を優先しましょう。この記事の図に戻り、自分の式が何を表しているかを確かめてから、もう一問。</p>
            </section>
            <ArticleCta eyebrow="ひたすら数学で練習" title="わかったところを、自分で解けるところまで。" description="ひたすら数学では、因数分解や分数の約分・通分、微分・積分などを練習できます。ストアで内容を確認して、自分が復習したい単元に使ってみてください。" />
            <nav aria-label="関連する記事" className="space-y-3 border-t border-slate-200 pt-6">
                <h2 className="text-xl font-bold text-slate-900">つながりから理解する</h2>
                <ul className="space-y-3">
                    {lesson.related.map((link) => <li key={link.href}><a href={link.href} className="text-blue-900 underline underline-offset-4">{link.title} →</a></li>)}
                </ul>
            </nav>
        </div>
    )
})

export const MathLesson = React.memo<Props>(function MathLesson({ lesson }) {
    return (
        <ArticleLayout breadcrumbLabel={lesson.title} eyebrow="図からわかる数学" title={lesson.title} subtitle={`${lesson.category} · 読む目安 ${lesson.minutes}分 · 解説つき練習問題あり`} description={lesson.description} tags={[lesson.category, '図解', '練習問題']}>
            <LessonBody lesson={lesson} />
        </ArticleLayout>
    )
})
