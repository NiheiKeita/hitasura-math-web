import type { Meta, StoryObj } from '@storybook/react'
import { SimultaneousEquations } from '.'

const meta = {
    title: 'pages/web/articles/SimultaneousEquations',
    component: SimultaneousEquations,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SimultaneousEquations>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
