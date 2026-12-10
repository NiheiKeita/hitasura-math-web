import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { percentageRatio } from '../lessons/percentageRatio'

export const PercentageRatio = React.memo(function PercentageRatio() {
    return <MathLesson lesson={percentageRatio} />
})

export default PercentageRatio
