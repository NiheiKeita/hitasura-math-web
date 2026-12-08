import type { Meta, StoryObj } from '@storybook/react'
import { ConditionalProbability } from '.'

const meta = {
    title: 'pages/web/articles/ConditionalProbability',
    component: ConditionalProbability,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ConditionalProbability>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
