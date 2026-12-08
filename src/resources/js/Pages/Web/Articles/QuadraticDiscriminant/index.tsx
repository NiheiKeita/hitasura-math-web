import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { quadraticDiscriminant } from '../lessons/quadraticDiscriminant'

export const QuadraticDiscriminant = React.memo(function QuadraticDiscriminant() {
    return <MathLesson lesson={quadraticDiscriminant} />
})

export default QuadraticDiscriminant
