import type { Meta, StoryObj } from '@storybook/react'
import { Logarithms } from '.'

const meta = {
    title: 'pages/web/articles/Logarithms',
    component: Logarithms,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Logarithms>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
