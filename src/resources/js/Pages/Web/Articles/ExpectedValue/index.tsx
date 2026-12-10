import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { expectedValue } from '../lessons/expectedValue'

export const ExpectedValue = React.memo(function ExpectedValue() {
    return <MathLesson lesson={expectedValue} />
})

export default ExpectedValue
