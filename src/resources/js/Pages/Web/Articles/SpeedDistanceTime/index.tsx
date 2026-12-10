import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { speedDistanceTime } from '../lessons/speedDistanceTime'

export const SpeedDistanceTime = React.memo(function SpeedDistanceTime() {
    return <MathLesson lesson={speedDistanceTime} />
})

export default SpeedDistanceTime
