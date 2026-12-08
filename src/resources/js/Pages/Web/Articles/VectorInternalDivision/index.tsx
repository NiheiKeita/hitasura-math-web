import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { vectorInternalDivision } from '../lessons/vectorInternalDivision'

export const VectorInternalDivision = React.memo(function VectorInternalDivision() {
    return <MathLesson lesson={vectorInternalDivision} />
})

export default VectorInternalDivision
