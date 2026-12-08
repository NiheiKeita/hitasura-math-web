import type { Preview } from "@storybook/react"
import { createElement } from 'react'
import { App } from '@inertiajs/react'
import "../resources/css/app.css"
import { initialize, mswLoader } from 'msw-storybook-addon'

initialize()

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    loaders: [mswLoader],
    decorators: [
        (Story, context) => createElement(App, {
            key: context.id,
            initialComponent: Story,
            resolveComponent: async () => Story,
            initialPage: {
                component: context.id,
                props: { errors: {} },
                url: window.location.pathname + window.location.search,
                version: null,
                clearHistory: false,
                encryptHistory: false,
            },
        }),
    ],
}

global.route = (name, params, absolute) => {
    return `/${name}`
}

export default preview
