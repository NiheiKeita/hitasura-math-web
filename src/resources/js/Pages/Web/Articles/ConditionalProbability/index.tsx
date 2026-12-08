import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { conditionalProbability } from '../lessons/conditionalProbability'

export const ConditionalProbability = React.memo(function ConditionalProbability() {
    return <MathLesson lesson={conditionalProbability} />
})

export default ConditionalProbability
