import type { Meta, StoryObj } from '@storybook/react'
import { UnitCircle } from '.'

const meta = {
    title: 'pages/web/articles/UnitCircle',
    component: UnitCircle,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof UnitCircle>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
