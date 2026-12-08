import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { pythagoreanTheorem } from '../lessons/pythagoreanTheorem'

export const PythagoreanTheorem = React.memo(function PythagoreanTheorem() {
    return <MathLesson lesson={pythagoreanTheorem} />
})

export default PythagoreanTheorem
