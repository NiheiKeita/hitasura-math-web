import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { inequalitySign } from '../lessons/inequalitySign'

export const InequalitySign = React.memo(function InequalitySign() {
    return <MathLesson lesson={inequalitySign} />
})

export default InequalitySign
