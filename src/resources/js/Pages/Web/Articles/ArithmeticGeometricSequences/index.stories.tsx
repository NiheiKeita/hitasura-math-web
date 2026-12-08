import type { Meta, StoryObj } from '@storybook/react'
import { ArithmeticGeometricSequences } from '.'

const meta = {
    title: 'pages/web/articles/ArithmeticGeometricSequences',
    component: ArithmeticGeometricSequences,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ArithmeticGeometricSequences>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
