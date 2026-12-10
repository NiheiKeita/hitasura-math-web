import './bootstrap'
import '../css/app.css'

import { createRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import { initLocale } from '@/i18n'

const appName = import.meta.env.VITE_APP_NAME || 'ひたすら数学'

createInertiaApp({
    // サーバー側 Seo::documentTitle() と同じ規則。
    title: (title) => (title.includes(appName) ? title : `${title}｜${appName}`),
    resolve: (name) => resolvePageComponent(`./Pages/${name}/index.tsx`, import.meta.glob('./Pages/**/index.tsx')),
    setup({ el, App, props }) {
        initLocale()
        const root = createRoot(el)

        root.render(<App {...props} />)
    },
    progress: {
        color: '#4B5563',
    },
})
