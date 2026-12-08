import type { Meta, StoryObj } from '@storybook/react'
import { ExponentLaws } from '.'

const meta = {
    title: 'pages/web/articles/ExponentLaws',
    component: ExponentLaws,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ExponentLaws>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
