import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { algebraicExpressionRules } from '../lessons/algebraicExpressionRules'

export const AlgebraicExpressionRules = React.memo(function AlgebraicExpressionRules() {
    return <MathLesson lesson={algebraicExpressionRules} />
})

export default AlgebraicExpressionRules
