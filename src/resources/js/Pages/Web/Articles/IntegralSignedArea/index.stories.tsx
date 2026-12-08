import type { Meta, StoryObj } from '@storybook/react'
import { IntegralSignedArea } from '.'

const meta = {
    title: 'pages/web/articles/IntegralSignedArea',
    component: IntegralSignedArea,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof IntegralSignedArea>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
