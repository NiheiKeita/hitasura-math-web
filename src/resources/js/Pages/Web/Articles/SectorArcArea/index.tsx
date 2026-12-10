import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { sectorArcArea } from '../lessons/sectorArcArea'

export const SectorArcArea = React.memo(function SectorArcArea() {
    return <MathLesson lesson={sectorArcArea} />
})

export default SectorArcArea
