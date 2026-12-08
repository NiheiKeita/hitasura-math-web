import type { Meta, StoryObj } from '@storybook/react'
import { SimilarityRatio } from '.'

const meta = {
    title: 'pages/web/articles/SimilarityRatio',
    component: SimilarityRatio,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SimilarityRatio>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
