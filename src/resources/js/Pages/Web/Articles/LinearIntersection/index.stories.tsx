import type { Meta, StoryObj } from '@storybook/react'
import { LinearIntersection } from '.'

const meta = {
    title: 'pages/web/articles/LinearIntersection',
    component: LinearIntersection,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LinearIntersection>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
