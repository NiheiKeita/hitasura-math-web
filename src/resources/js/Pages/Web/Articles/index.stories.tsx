import type { Meta, StoryObj } from '@storybook/react'
import { Articles } from '.'

const meta = {
    title: 'pages/web/articles/Index',
    component: Articles,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Articles>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
