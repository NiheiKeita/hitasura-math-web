import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { negativeMultiplication } from '../lessons/negativeMultiplication'

export const NegativeMultiplication = React.memo(function NegativeMultiplication() {
    return <MathLesson lesson={negativeMultiplication} />
})

export default NegativeMultiplication
