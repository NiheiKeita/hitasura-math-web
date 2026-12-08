import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { probabilityBasics } from '../lessons/probabilityBasics'

export const ProbabilityBasics = React.memo(function ProbabilityBasics() {
    return <MathLesson lesson={probabilityBasics} />
})

export default ProbabilityBasics
