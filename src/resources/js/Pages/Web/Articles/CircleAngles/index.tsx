import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { circleAngles } from '../lessons/circleAngles'

export const CircleAngles = React.memo(function CircleAngles() {
    return <MathLesson lesson={circleAngles} />
})

export default CircleAngles
