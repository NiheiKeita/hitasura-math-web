import type { Meta, StoryObj } from '@storybook/react'
import { LessonBody } from '.'
import { fractionDivision } from '@/Pages/Web/Articles/lessons/fractionDivision'
import { factorizationArea } from '@/Pages/Web/Articles/lessons/factorizationArea'
import { derivativeMeaning } from '@/Pages/Web/Articles/lessons/derivativeMeaning'
import { integralSignedArea } from '@/Pages/Web/Articles/lessons/integralSignedArea'
import { fractionBasics } from '@/Pages/Web/Articles/lessons/fractionBasics'
import { expansionMeaning } from '@/Pages/Web/Articles/lessons/expansionMeaning'

const meta = {
    title: 'components/MathLesson',
    component: LessonBody,
    decorators: [(Story) => <div className="mx-auto max-w-4xl p-5"><Story /></div>],
} satisfies Meta<typeof LessonBody>

export default meta
type Story = StoryObj<typeof meta>
export const FractionDivision: Story = { args: { lesson: fractionDivision } }
export const FactorizationArea: Story = { args: { lesson: factorizationArea } }
export const DerivativeMeaning: Story = { args: { lesson: derivativeMeaning } }
export const IntegralSignedArea: Story = { args: { lesson: integralSignedArea } }
export const FractionBasics: Story = { args: { lesson: fractionBasics } }
export const ExpansionMeaning: Story = { args: { lesson: expansionMeaning } }
