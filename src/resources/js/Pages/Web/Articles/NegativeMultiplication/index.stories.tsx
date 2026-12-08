import type { Meta, StoryObj } from '@storybook/react'
import { NegativeMultiplication } from '.'

const meta = {
    title: 'pages/web/articles/NegativeMultiplication',
    component: NegativeMultiplication,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof NegativeMultiplication>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
