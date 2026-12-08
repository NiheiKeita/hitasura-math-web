import type { Meta, StoryObj } from '@storybook/react'
import { ProportionInverse } from '.'

const meta = {
    title: 'pages/web/articles/ProportionInverse',
    component: ProportionInverse,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ProportionInverse>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
