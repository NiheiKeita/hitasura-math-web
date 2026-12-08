import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { completingSquare } from '../lessons/completingSquare'

export const CompletingSquare = React.memo(function CompletingSquare() {
    return <MathLesson lesson={completingSquare} />
})

export default CompletingSquare
