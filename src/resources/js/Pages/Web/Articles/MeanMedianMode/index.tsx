import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { meanMedianMode } from '../lessons/meanMedianMode'

export const MeanMedianMode = React.memo(function MeanMedianMode() {
    return <MathLesson lesson={meanMedianMode} />
})

export default MeanMedianMode
