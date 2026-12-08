import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { unitCircle } from '../lessons/unitCircle'

export const UnitCircle = React.memo(function UnitCircle() {
    return <MathLesson lesson={unitCircle} />
})

export default UnitCircle
