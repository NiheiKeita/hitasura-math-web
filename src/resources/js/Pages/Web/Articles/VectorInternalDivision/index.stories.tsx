import type { Meta, StoryObj } from '@storybook/react'
import { VectorInternalDivision } from '.'

const meta = {
    title: 'pages/web/articles/VectorInternalDivision',
    component: VectorInternalDivision,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof VectorInternalDivision>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
