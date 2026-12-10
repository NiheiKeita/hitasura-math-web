import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { boxPlotQuartiles } from '../lessons/boxPlotQuartiles'

export const BoxPlotQuartiles = React.memo(function BoxPlotQuartiles() {
    return <MathLesson lesson={boxPlotQuartiles} />
})

export default BoxPlotQuartiles
