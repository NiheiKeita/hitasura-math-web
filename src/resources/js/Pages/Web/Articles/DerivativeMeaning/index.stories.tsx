import type { Meta, StoryObj } from '@storybook/react'
import { DerivativeMeaning } from '.'

const meta = {
    title: 'pages/web/articles/DerivativeMeaning',
    component: DerivativeMeaning,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof DerivativeMeaning>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
