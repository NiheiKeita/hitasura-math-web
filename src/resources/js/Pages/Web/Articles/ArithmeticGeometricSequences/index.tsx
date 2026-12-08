import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { arithmeticGeometricSequences } from '../lessons/arithmeticGeometricSequences'

export const ArithmeticGeometricSequences = React.memo(function ArithmeticGeometricSequences() {
    return <MathLesson lesson={arithmeticGeometricSequences} />
})

export default ArithmeticGeometricSequences
