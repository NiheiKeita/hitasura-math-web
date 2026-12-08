import React from 'react'
import { MathLesson } from '@/Components/MathLesson'
import { proportionInverse } from '../lessons/proportionInverse'

export const ProportionInverse = React.memo(function ProportionInverse() {
    return <MathLesson lesson={proportionInverse} />
})

export default ProportionInverse
