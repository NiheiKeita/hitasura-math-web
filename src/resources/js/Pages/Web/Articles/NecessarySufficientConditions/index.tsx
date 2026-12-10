import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { necessarySufficientConditions } from '../lessons/necessarySufficientConditions'

export const NecessarySufficientConditions = React.memo(function NecessarySufficientConditions() {
    return <MathLesson lesson={necessarySufficientConditions} />
})

export default NecessarySufficientConditions
