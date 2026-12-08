import type { Meta, StoryObj } from '@storybook/react'
import { PythagoreanTheorem } from '.'

const meta = {
    title: 'pages/web/articles/PythagoreanTheorem',
    component: PythagoreanTheorem,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PythagoreanTheorem>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
