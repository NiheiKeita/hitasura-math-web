import type { Meta, StoryObj } from '@storybook/react'
import { SquareRoots } from '.'

const meta = {
    title: 'pages/web/articles/SquareRoots',
    component: SquareRoots,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SquareRoots>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
