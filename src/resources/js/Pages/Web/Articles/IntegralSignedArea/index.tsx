import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { integralSignedArea } from '../lessons/integralSignedArea'

export const IntegralSignedArea = React.memo(function IntegralSignedArea() {
    return <MathLesson lesson={integralSignedArea} />
})

export default IntegralSignedArea
