import type { Meta, StoryObj } from '@storybook/react'
import { TrigonometricRatios } from '.'

const meta = {
    title: 'pages/web/articles/TrigonometricRatios',
    component: TrigonometricRatios,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TrigonometricRatios>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
