import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { equationTransposition } from '../lessons/equationTransposition'

export const EquationTransposition = React.memo(function EquationTransposition() {
    return <MathLesson lesson={equationTransposition} />
})

export default EquationTransposition
