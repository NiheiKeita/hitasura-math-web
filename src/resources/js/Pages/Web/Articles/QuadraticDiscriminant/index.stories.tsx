import type { Meta, StoryObj } from '@storybook/react'
import { QuadraticDiscriminant } from '.'

const meta = {
    title: 'pages/web/articles/QuadraticDiscriminant',
    component: QuadraticDiscriminant,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof QuadraticDiscriminant>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
