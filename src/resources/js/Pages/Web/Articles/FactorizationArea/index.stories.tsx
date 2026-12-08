import type { Meta, StoryObj } from '@storybook/react'
import { FactorizationArea } from '.'

const meta = {
    title: 'pages/web/articles/FactorizationArea',
    component: FactorizationArea,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof FactorizationArea>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
