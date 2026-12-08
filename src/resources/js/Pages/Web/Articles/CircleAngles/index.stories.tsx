import type { Meta, StoryObj } from '@storybook/react'
import { CircleAngles } from '.'

const meta = {
    title: 'pages/web/articles/CircleAngles',
    component: CircleAngles,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof CircleAngles>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
