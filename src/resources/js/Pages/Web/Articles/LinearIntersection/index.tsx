import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { linearIntersection } from '../lessons/linearIntersection'

export const LinearIntersection = React.memo(function LinearIntersection() {
    return <MathLesson lesson={linearIntersection} />
})

export default LinearIntersection
