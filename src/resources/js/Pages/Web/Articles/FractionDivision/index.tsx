import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { fractionDivision } from '../lessons/fractionDivision'

export const FractionDivision = React.memo(function FractionDivision() {
    return <MathLesson lesson={fractionDivision} />
})

export default FractionDivision
