import React, { useState } from 'react'
import { learningPaths, type Grade, type StudyArticle } from '@/lib/articleCatalog'

type Props = { articles: ReadonlyArray<StudyArticle> }
const grades: ReadonlyArray<Grade | 'すべて'> = ['すべて', '小学', '中1', '中2', '中3', '高校', '学習ガイド']
const shortcuts = [
    { title: '移項すると符号が変わる理由', slug: 'equation-transposition' },
    { title: '文章題で式が立てられない', slug: 'equation-word-problems' },
    { title: '平方完成のやり方と目的', slug: 'completing-square' },
    { title: '順列Pと組合せCの使い分け', slug: 'permutations-combinations' },
    { title: 'ルートの答えは±が必要？', slug: 'square-roots' },
    { title: 'sin・cos・tanの辺がわからない', slug: 'trigonometric-ratios' },
] as const
const normalize = (value: string) => value.normalize('NFKC').toLowerCase()

export const ArticleDiscovery = React.memo<Props>(function ArticleDiscovery({ articles }) {
    const [query, setQuery] = useState('')
    const [grade, setGrade] = useState<Grade | 'すべて'>('すべて')
    const [topic, setTopic] = useState('すべて')
    const topics = [...new Set(articles.map((article) => article.topic))]
    const words = normalize(query).trim().split(/\s+/).filter(Boolean)
    const filtered = articles.filter((article) => {
        const text = normalize([article.title, article.description, article.subtitle, article.grade, article.topic, ...article.keywords].join(' '))
        return (grade === 'すべて' || article.grade === grade)
            && (topic === 'すべて' || article.topic === topic)
            && words.every((word) => text.includes(word))
    })
    const reset = () => { setQuery(''); setGrade('すべて'); setTopic('すべて') }

    return (
        <div lang="ja" className="space-y-10">
            <section aria-labelledby="troubles-heading">
                <h2 id="troubles-heading" className="text-xl font-bold text-slate-900">こんなところで、止まっていませんか？</h2>
                <ul className="mt-4 grid gap-x-8 md:grid-cols-2">
                    {shortcuts.map((item) => <li key={item.slug} className="border-b border-slate-200 py-3"><a className="font-semibold text-blue-900 underline decoration-teal-300 underline-offset-4 hover:decoration-blue-900" href={`/articles/${item.slug}`}>{item.title}</a></li>)}
                </ul>
            </section>
            <section aria-labelledby="find-article-heading" className="border-y-2 border-blue-900 bg-slate-50 px-4 py-6 md:px-6">
                <h2 id="find-article-heading" className="text-2xl font-bold text-slate-900">いま困っていることから探す</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-[2fr_1fr]">
                    <div>
                        <label htmlFor="article-query" className="mb-2 block text-sm font-bold text-slate-700">単元・困りごと・記号</label>
                        <input id="article-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="例：移項 符号、ルート、sin、最大値" className="w-full rounded-lg border-slate-400 bg-white px-4 py-3 text-base text-slate-900 focus:border-teal-700 focus:ring-teal-700" />
                    </div>
                    <div>
                        <label htmlFor="article-topic" className="mb-2 block text-sm font-bold text-slate-700">単元で絞る</label>
                        <select id="article-topic" value={topic} onChange={(event) => setTopic(event.target.value)} className="w-full rounded-lg border-slate-400 bg-white py-3 pl-4 pr-10 text-slate-900 focus:border-teal-700 focus:ring-teal-700">
                            <option value="すべて">すべての単元</option>
                            {topics.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </div>
                </div>
                <fieldset className="mt-5">
                    <legend className="mb-2 text-sm font-bold text-slate-700">学びたい範囲</legend>
                    <div className="flex flex-wrap gap-2">
                        {grades.map((item) => <button key={item} type="button" aria-pressed={grade === item} onClick={() => setGrade(item)} className={`min-h-11 rounded-lg border px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${grade === item ? 'border-blue-900 bg-blue-900 text-white' : 'border-slate-400 bg-white text-slate-700 hover:border-blue-900'}`}>{item}</button>)}
                    </div>
                </fieldset>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">学年は学び直す範囲の目安です。学校で習う順番に合わせず、必要な基礎へ戻って読めます。</p>
            </section>
            <details className="rounded-xl border border-teal-200 bg-teal-50 p-5">
                <summary className="cursor-pointer text-lg font-bold text-teal-900">どこから戻ればいい？ 学び直す順番を見る</summary>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {learningPaths.map((path) => (
                        <section key={path.title}>
                            <h3 className="font-bold text-slate-900">{path.title}</h3>
                            <ol className="mt-3 list-inside list-decimal space-y-2 text-sm">
                                {path.steps.map((step) => <li key={step.slug}><a href={`/articles/${step.slug}`} className="text-blue-900 underline underline-offset-4">{step.title}</a></li>)}
                            </ol>
                        </section>
                    ))}
                </div>
            </details>
            <div>
                <p role="status" aria-live="polite" aria-atomic="true" className="text-sm font-semibold text-slate-700">{filtered.length}件の記事{grade !== 'すべて' ? ` / ${grade}` : ''}{topic !== 'すべて' ? ` / ${topic}` : ''}</p>
                {filtered.length === 0 ? (
                    <div className="mt-6 rounded-xl bg-slate-50 p-6">
                        <h2 className="text-xl font-bold text-slate-900">条件に合う記事がありません</h2>
                        <p className="mt-3 leading-relaxed">「ルート」「方程式」のように短い言葉で探すか、学年・単元の絞り込みを外してみてください。</p>
                        <button type="button" onClick={reset} className="mt-4 min-h-11 rounded-lg bg-blue-900 px-5 py-2 text-white">検索条件をすべて解除する</button>
                    </div>
                ) : (
                    <div className="mt-6 space-y-10">
                        {topics.map((group) => {
                            const items = filtered.filter((article) => article.topic === group)
                            if (items.length === 0) return null
                            return (
                                <section key={group} aria-label={`${group}の記事`}>
                                    <h2 className="border-b-2 border-teal-600 pb-3 text-2xl font-bold text-slate-900">{group}</h2>
                                    <ul className="grid gap-x-10 md:grid-cols-2">
                                        {items.map((article) => (
                                            <li key={article.href} className="border-b border-slate-200">
                                                <a href={article.href} className="group block rounded-sm py-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                                                    <div className="flex items-center gap-3 text-xs font-semibold text-slate-600"><span className="rounded bg-blue-50 px-2 py-1 text-blue-900">{article.grade}</span><span>読む目安 {article.readTime}分</span></div>
                                                    <h3 className="mt-3 text-lg font-bold leading-relaxed text-blue-950 group-hover:underline">{article.title}</h3>
                                                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.description}</p>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
})
