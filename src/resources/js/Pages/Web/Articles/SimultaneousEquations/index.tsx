import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { simultaneousEquations } from '../lessons/simultaneousEquations'

export const SimultaneousEquations = React.memo(function SimultaneousEquations() {
    return <MathLesson lesson={simultaneousEquations} />
})

export default SimultaneousEquations
