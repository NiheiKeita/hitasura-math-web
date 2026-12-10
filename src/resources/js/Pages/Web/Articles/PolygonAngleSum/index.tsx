import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { polygonAngleSum } from '../lessons/polygonAngleSum'

export const PolygonAngleSum = React.memo(function PolygonAngleSum() {
    return <MathLesson lesson={polygonAngleSum} />
})

export default PolygonAngleSum
