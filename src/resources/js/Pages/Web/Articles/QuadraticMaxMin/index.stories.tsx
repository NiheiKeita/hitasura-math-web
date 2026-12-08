import type { Meta, StoryObj } from '@storybook/react'
import { QuadraticMaxMin } from '.'

const meta = {
    title: 'pages/web/articles/QuadraticMaxMin',
    component: QuadraticMaxMin,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof QuadraticMaxMin>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
