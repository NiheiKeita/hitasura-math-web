import React from 'react'
import { Head } from '@inertiajs/react'
import SiteHeader from '@/Components/SiteHeader'
import WebFooter from '@/Components/WebFooter'
import { learningPaths } from '@/lib/articleCatalog'
import { APP_STORE_URL, GOOGLE_PLAY_URL } from '@/lib/storeUrls'

export const NotFound = React.memo(function NotFound() {
    return (
        <div className="min-h-screen bg-white text-slate-700">
            <Head title="ページが見つかりません" />
            <SiteHeader appStoreUrl={APP_STORE_URL} googlePlayUrl={GOOGLE_PLAY_URL} />
            <main className="mx-auto max-w-3xl space-y-8 px-5 py-16 md:px-10">
                <div className="space-y-3">
                    <p className="text-sm font-bold text-teal-800">404</p>
                    <h1 className="text-3xl font-extrabold text-slate-900">ページが見つかりませんでした</h1>
                    <p>URL が変わったか、記事が移動した可能性があります。つまずいているところから、記事を探し直してみてください。</p>
                </div>
                <a href="/articles" className="inline-block rounded-full bg-blue-900 px-6 py-3 font-bold text-white hover:bg-blue-800">
                    数学の記事一覧へ
                </a>
                <section className="space-y-4">
                    <h2 className="text-xl font-bold text-slate-900">よく読まれている入口</h2>
                    <ul className="grid gap-3 md:grid-cols-2">
                        {learningPaths.map((path) => (
                            <li key={path.title}>
                                <a href={`/articles/${path.steps[0].slug}`} className="block rounded-2xl border border-slate-200 p-4 hover:border-blue-900/40">
                                    <span className="font-bold text-slate-900">{path.title}</span>
                                    <span className="mt-1 block text-sm">{path.steps[0].title}から読む →</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
            <WebFooter appStoreUrl={APP_STORE_URL} googlePlayUrl={GOOGLE_PLAY_URL} />
        </div>
    )
})

export default NotFound
