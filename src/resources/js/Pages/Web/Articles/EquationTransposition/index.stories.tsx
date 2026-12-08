import type { Meta, StoryObj } from '@storybook/react'
import { EquationTransposition } from '.'

const meta = {
    title: 'pages/web/articles/EquationTransposition',
    component: EquationTransposition,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof EquationTransposition>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
