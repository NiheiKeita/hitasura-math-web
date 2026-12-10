import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { quadraticFormula } from '../lessons/quadraticFormula'

export const QuadraticFormula = React.memo(function QuadraticFormula() {
    return <MathLesson lesson={quadraticFormula} />
})

export default QuadraticFormula
