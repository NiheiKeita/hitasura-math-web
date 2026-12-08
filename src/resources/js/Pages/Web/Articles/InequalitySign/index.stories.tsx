import type { Meta, StoryObj } from '@storybook/react'
import { InequalitySign } from '.'

const meta = {
    title: 'pages/web/articles/InequalitySign',
    component: InequalitySign,
    parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof InequalitySign>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
