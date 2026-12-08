import type { Meta, StoryObj } from '@storybook/react'
import { PermutationsCombinations } from '.'

const meta = {
    title: 'pages/web/articles/PermutationsCombinations',
    component: PermutationsCombinations,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof PermutationsCombinations>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
