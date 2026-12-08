import type { Meta, StoryObj } from '@storybook/react'
import { FractionDivision } from '.'

const meta = {
    title: 'pages/web/articles/FractionDivision',
    component: FractionDivision,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FractionDivision>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
