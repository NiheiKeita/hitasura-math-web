import type { Meta, StoryObj } from '@storybook/react'
import { CompletingSquare } from '.'

const meta = {
    title: 'pages/web/articles/CompletingSquare',
    component: CompletingSquare,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CompletingSquare>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
