import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { factorizationArea } from '../lessons/factorizationArea'

export const FactorizationArea = React.memo(function FactorizationArea() {
    return <MathLesson lesson={factorizationArea} />
})

export default FactorizationArea
