import type { Meta, StoryObj } from '@storybook/react'
import { ProbabilityBasics } from '.'

const meta = {
    title: 'pages/web/articles/ProbabilityBasics',
    component: ProbabilityBasics,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProbabilityBasics>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
