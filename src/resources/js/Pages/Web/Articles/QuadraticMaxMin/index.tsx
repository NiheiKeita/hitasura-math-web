import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { quadraticMaxMin } from '../lessons/quadraticMaxMin'

export const QuadraticMaxMin = React.memo(function QuadraticMaxMin() {
    return <MathLesson lesson={quadraticMaxMin} />
})

export default QuadraticMaxMin
