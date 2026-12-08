import type { Meta, StoryObj } from '@storybook/react'
import { LinearFunctionSlope } from '.'

const meta = {
    title: 'pages/web/articles/LinearFunctionSlope',
    component: LinearFunctionSlope,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof LinearFunctionSlope>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
