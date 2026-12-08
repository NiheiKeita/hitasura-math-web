import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { linearFunctionSlope } from '../lessons/linearFunctionSlope'

export const LinearFunctionSlope = React.memo(function LinearFunctionSlope() {
    return <MathLesson lesson={linearFunctionSlope} />
})

export default LinearFunctionSlope
