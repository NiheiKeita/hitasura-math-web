import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { varianceStandardDeviation } from '../lessons/varianceStandardDeviation'

export const VarianceStandardDeviation = React.memo(function VarianceStandardDeviation() {
    return <MathLesson lesson={varianceStandardDeviation} />
})

export default VarianceStandardDeviation
