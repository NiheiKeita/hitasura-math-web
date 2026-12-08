import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { equationWordProblems } from '../lessons/equationWordProblems'

export const EquationWordProblems = React.memo(function EquationWordProblems() {
    return <MathLesson lesson={equationWordProblems} />
})

export default EquationWordProblems
