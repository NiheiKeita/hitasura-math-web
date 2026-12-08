import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { trigonometricRatios } from '../lessons/trigonometricRatios'

export const TrigonometricRatios = React.memo(function TrigonometricRatios() {
    return <MathLesson lesson={trigonometricRatios} />
})

export default TrigonometricRatios
