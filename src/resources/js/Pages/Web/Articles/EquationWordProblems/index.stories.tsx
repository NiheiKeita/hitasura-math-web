import type { Meta, StoryObj } from '@storybook/react'
import { EquationWordProblems } from '.'

const meta = {
    title: 'pages/web/articles/EquationWordProblems',
    component: EquationWordProblems,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof EquationWordProblems>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
