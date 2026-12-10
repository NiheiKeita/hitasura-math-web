import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { quadraticFunctionAx2 } from '../lessons/quadraticFunctionAx2'

export const QuadraticFunctionAx2 = React.memo(function QuadraticFunctionAx2() {
    return <MathLesson lesson={quadraticFunctionAx2} />
})

export default QuadraticFunctionAx2
